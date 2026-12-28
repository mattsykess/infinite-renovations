<?php
defined('ABSPATH') || exit;

// Setup is opt-in. Never replace a site's pages or change its reading settings on activation.
function ir_create_pages() {
    $messages = [];
    foreach (ir_pages() as $path => $page) {
        if ($path === '404' || $path === 404) continue;
        $slug = $path === '' ? 'home' : $path;
        $exists = get_page_by_path($slug);
        if ($exists) {
            $messages[] = "Kept existing $slug (" . $exists->post_status . ").";
            continue;
        }
        $parent = str_contains($slug, '/') ? get_page_by_path(dirname($slug)) : null;
        if (str_contains($slug, '/') && !$parent) {
            $messages[] = "Create the parent page before $slug.";
            continue;
        }
        $privacy = $slug === 'privacy-policy';
        $intro = isset($page['intro']) ? "<!-- wp:paragraph -->\n<p>" . $page['intro'] . "</p>\n<!-- /wp:paragraph -->" : '';
        $id = wp_insert_post(wp_slash([
            'post_type' => 'page', 'post_title' => $page['name'],
            'post_name' => basename($slug), 'post_parent' => $parent ? $parent->ID : 0,
            'post_status' => $privacy ? 'draft' : 'publish',
            'post_content' => $privacy ? file_get_contents(__DIR__ . '/privacy.html') : $intro,
            'comment_status' => 'closed',
        ]), true);
        $messages[] = is_wp_error($id) ? $id->get_error_message() : 'Created ' . get_page_uri($id);
    }
    return $messages;
}

add_action('admin_menu', function () {
    add_theme_page('Infinite Renovations', 'Infinite Renovations', 'manage_options', 'ir-setup', 'ir_setup_screen');
});

function ir_setup_screen() {
    if (!current_user_can('manage_options')) return;
    echo '<div class="wrap"><h1>Infinite Renovations setup</h1>';
    if (isset($_POST['ir_setup'])) {
        check_admin_referer('ir_setup');
        if (!current_user_can('publish_pages')) wp_die('Page publishing permission required.');
        foreach (ir_create_pages() as $notice) echo '<p>' . esc_html($notice) . '</p>';
    }
    ?>
    <h2>1. Create missing pages</h2>
    <p>Use a staging site at the domain root. This publishes missing site pages immediately, except for the privacy policy, which is saved as a draft. Existing pages and their content are kept.</p>
    <form method="post">
        <?php wp_nonce_field('ir_setup'); submit_button('Create missing pages', 'primary', 'ir_setup'); ?>
    </form>
    <h2>2. Configure WordPress</h2>
    <p>In <a href="options-permalink.php">Permalinks</a> choose Post name for a new site. In <a href="options-reading.php">Reading</a> choose Home as the static homepage. Check existing pages for duplicate content below the designed sections.</p>
    <h2>3. Review the privacy policy</h2>
    <p>Open <a href="edit.php?post_type=page">Pages</a>. If WordPress already created a privacy page, review its contents and copy the draft below into the block editor's Code editor as needed. Use the slug privacy-policy. After approval, publish and select it in <a href="options-privacy.php">Settings → Privacy</a>.</p>
    <details><summary>Privacy policy draft blocks</summary>
        <textarea class="large-text code" rows="12" readonly><?php echo esc_textarea(file_get_contents(__DIR__ . '/privacy.html')); ?></textarea>
    </details>
    <h2>4. Test the estimate forms</h2>
    <p><?php echo !function_exists('ire_config') ? 'Activate the Infinite Estimates plugin.' :
        (ire_config() ? 'Mail settings detected. Verify delivery from both forms.' : 'Set RESEND_API_KEY and ESTIMATE_FROM on the server before testing delivery.'); ?></p>
    </div>
    <?php
}
