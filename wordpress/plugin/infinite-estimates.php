<?php
/**
 * Plugin Name: Infinite Estimates
 * Description: Receives Infinite Renovations estimate requests and sends them through Resend.
 * Version: 1.0.0
 * Requires PHP: 8.1
 * Requires at least: 6.5
 */
defined('ABSPATH') || exit;

function ire_config() {
    $key = defined('RESEND_API_KEY') ? RESEND_API_KEY : getenv('RESEND_API_KEY');
    $from = defined('ESTIMATE_FROM') ? ESTIMATE_FROM : getenv('ESTIMATE_FROM');
    return $key && is_email($from) ? [$key, $from] : null;
}

add_action('rest_api_init', function () {
    register_rest_route('infinite/v1', '/estimate', [
        'methods' => 'POST',
        'permission_callback' => '__return_true', // Public homeowner inquiry form.
        'callback' => 'ire_submit',
    ]);
});

function ire_result($status) {
    return new WP_REST_Response(['sent' => $status === 200], $status, ['Cache-Control' => 'no-store']);
}

function ire_submit(WP_REST_Request $request) {
    if ($request->get_header('sec-fetch-site') === 'cross-site') return ire_result(403);
    if (!str_starts_with(strtolower($request->get_header('content-type') ?? ''), 'multipart/form-data;')) return ire_result(415);
    if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 3100000) return ire_result(413);
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $bucket = 'ire_' . wp_hash($ip);
    $now = time();
    $recent = array_filter((array) get_transient($bucket), fn($t) => $t > $now - 60);
    if (count($recent) >= 6) return ire_result(429);
    $recent[] = $now;
    set_transient($bucket, array_values($recent), 60);

    $settings = json_decode(file_get_contents(__DIR__ . '/settings.json'), true);
    $params = $request->get_body_params();
    $fields = [];
    foreach (['name'=>120, 'phone'=>30, 'email'=>254, 'city'=>100, 'service'=>100, 'details'=>4000] as $field => $max) {
        $raw = $params[$field] ?? '';
        if (!is_string($raw)) return ire_result(400);
        $value = trim(str_replace("\r\n", "\n", $raw));
        $length = function_exists('mb_strlen') ? mb_strlen($value) : strlen($value);
        if ($length > $max || ($field !== 'details' && strpbrk($value, "\r\n") !== false)) return ire_result(400);
        $fields[$field] = $value;
    }
    if (!preg_match('/\p{L}/u', $fields['name']) ||
        !preg_match('/^[0-9()+ .-]+$/', $fields['phone']) ||
        !preg_match('/^1?\d{10}$/', preg_replace('/\D/', '', $fields['phone'])) ||
        ($fields['email'] !== '' && !is_email($fields['email'])) ||
        ($fields['service'] !== '' && !in_array($fields['service'], $settings['services'], true))) {
        return ire_result(400);
    }

    $body = [
        'to' => [$settings['recipient']],
        'subject' => 'Infinite Renovations | Free estimate request',
        'text' => implode("\n", array_map(fn($key) => ucfirst($key) . ': ' . $fields[$key], array_keys($fields))),
    ];
    if ($fields['email']) $body['reply_to'] = $fields['email'];
    $files = $request->get_file_params();
    if (array_diff_key($files, ['photo'=>true])) return ire_result(400);
    $file = $files['photo'] ?? null;
    if ($file && $file['error'] !== UPLOAD_ERR_NO_FILE) {
        if (in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true)) return ire_result(413);
        if ($file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) return ire_result(400);
        $path = $file['tmp_name'];
        if (filesize($path) > 3000000) return ire_result(413);
        $mime = wp_get_image_mime($path);
        $types = ['image/jpeg'=>'jpg', 'image/png'=>'png', 'image/webp'=>'webp'];
        if (!$mime || !isset($types[$mime]) || $mime !== $file['type'] || !wp_getimagesize($path)) return ire_result(400);
        $body['attachments'] = [[
            'filename' => 'project.' . $types[$mime], 'content' => base64_encode(file_get_contents($path)),
        ]];
    }
    $config = ire_config();
    if (!$config) return ire_result(503);
    [$key, $body['from']] = $config;
    $result = wp_remote_post('https://api.resend.com/emails', [
        'timeout' => 15, 'redirection' => 0,
        'headers' => ['Authorization'=>'Bearer ' . $key, 'Content-Type'=>'application/json'],
        'body' => wp_json_encode($body),
    ]);
    if (is_wp_error($result) || wp_remote_retrieve_response_code($result) !== 200) return ire_result(502);
    $data = json_decode(wp_remote_retrieve_body($result), true);
    return ire_result(!empty($data['id']) ? 200 : 502);
}
