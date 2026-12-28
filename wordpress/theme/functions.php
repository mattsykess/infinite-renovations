<?php
defined('ABSPATH') || exit;

function ir_pages() {
    static $pages;
    return $pages ??= json_decode(file_get_contents(__DIR__ . '/pages.json'), true);
}

// Recognize only routes that are bundled with this theme. WordPress may not
// have a matching page record yet, but these URLs still have real content.
function ir_request_route() {
    $path = wp_parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
    $base = wp_parse_url(home_url('/'), PHP_URL_PATH) ?: '/';
    if (!is_string($path) || !str_starts_with($path, $base)) return null;
    $route = trim(substr($path, strlen($base)), '/');
    return $route !== '404' && $route !== 'privacy-policy' && isset(ir_pages()[$route]) ? $route : null;
}

function ir_route() {
    $request_route = ir_request_route();
    if ($request_route !== null) return $request_route;
    if (is_404()) return '404';
    if ((is_front_page() || is_home()) && !is_paged()) return '';
    if (is_page()) {
        $uri = trim(get_page_uri(get_queried_object_id()), '/');
        $routes = ir_pages();
        if (isset($routes[$uri])) return $uri;
        if (isset($routes[$uri . '/'])) return $uri . '/';
        $leaf = basename($uri);
        if (isset($routes[$leaf])) return $leaf;
        if (isset($routes[$leaf . '/'])) return $leaf . '/';
        return $uri;
    }
    return null;
}

// Let WordPress finish resolving the request before presenting a bundled route.
// Short-circuiting handle_404 left nested service URLs flagged as pages with no
// post, which can make WordPress and plugins dereference a missing page object.
add_action('template_redirect', function () {
    if (ir_request_route() === null || !is_404()) return;
    global $wp_query;
    $wp_query->is_404 = false;
    status_header(200);
}, 0);

add_filter('redirect_canonical', function ($redirect) {
    return ir_request_route() !== null && !get_queried_object_id() ? false : $redirect;
});

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('responsive-embeds');
});

add_action('wp_enqueue_scripts', function () {
    $assets = json_decode(file_get_contents(__DIR__ . '/assets.json'), true);
    $base = get_template_directory_uri() . '/static/';
    wp_enqueue_style('ir-design', $base . $assets['style'], [], null);
    wp_enqueue_script_module('ir-site', $base . $assets['script'], [], null);
});

add_filter('pre_get_document_title', function ($title) {
    $route = ir_route();
    if ($route === null || $route === 'privacy-policy' || $route === '404') return $title;
    return ir_pages()[$route]['title'] ?? $title;
});

foreach (['wpseo_title', 'rank_math/frontend/title'] as $title_filter) {
    add_filter($title_filter, function ($title) {
        $route = ir_route();
        return $route !== null && $route !== 'privacy-policy' && $route !== '404'
            ? (ir_pages()[$route]['title'] ?? $title) : $title;
    });
}

add_action('wp_head', function () {
    $route = ir_route();
    echo '<script src="' . esc_url(get_template_directory_uri() . '/static/scroll-restore.js') . '"></script>' . "\n";
    echo '<script>function setAboutView(){const route=' . wp_json_encode($route) . ';const hash=window.location.hash;document.documentElement.dataset.aboutView=route==="testimonials"||route==="ryan"?route:hash==="#testimonials"?"testimonials":hash==="#ryan"||hash==="#reach"?"ryan":"story"}setAboutView();window.addEventListener("hashchange",setAboutView)</script>' . "\n";
    echo '<style>html[data-about-view="story"] .about-page > :is(#testimonials,#ryan),html[data-about-view="testimonials"] .about-page > :is(.story,#ryan),html[data-about-view="ryan"] .about-page > :is(.story,#testimonials){display:none}</style>' . "\n";
    echo '<style>#cookie-law-info-bar,#cookie-law-info-again,.cky-consent-container,.cky-btn-revisit-wrapper,.cookieadmin-banner,.cookieadmin-banner-container,[id*="cookieadmin" i],[class*="cookieadmin" i]{z-index:2147483000!important}#cookie-law-info-bar,.cky-consent-container,.cookieadmin-banner,.cookieadmin-banner-container{position:fixed!important;bottom:16px!important;left:16px!important;right:auto!important;max-width:min(390px,calc(100vw - 32px))}html{scroll-padding-bottom:180px}</style>' . "\n";
    if ($route !== null && !defined('WPSEO_VERSION') && !defined('RANK_MATH_VERSION')) {
        $description = ir_pages()[$route]['description'] ?? '';
        if ($description) echo '<meta name="description" content="' . esc_attr($description) . '">' . "\n";
    }
    if (!has_site_icon()) echo '<link rel="icon" href="' . esc_url(get_template_directory_uri() . '/static/logo.png') . '">' . "\n";
});

require_once __DIR__ . '/setup.php';
