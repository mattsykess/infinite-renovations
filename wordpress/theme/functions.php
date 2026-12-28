<?php
defined('ABSPATH') || exit;

function ir_pages() {
    static $pages;
    return $pages ??= json_decode(file_get_contents(__DIR__ . '/pages.json'), true);
}

function ir_route() {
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
    if ($title || $route === null || $route === 'privacy-policy') return $title;
    return ir_pages()[$route]['title'] ?? $title;
});

add_action('wp_head', function () {
    $route = ir_route();
    echo '<script src="' . esc_url(get_template_directory_uri() . '/static/scroll-restore.js') . '"></script>' . "\n";
    // About uses three hash-selected views. Load this on every route so the
    // view also works when WordPress resolves an existing About page differently.
    echo '<script>function setAboutView(){const hash=window.location.hash;document.documentElement.dataset.aboutView=hash==="#testimonials"?"testimonials":hash==="#ryan"||hash==="#reach"?"ryan":"story"}setAboutView();window.addEventListener("hashchange",setAboutView)</script>' . "\n";
    echo '<style>html[data-about-view="story"] .about-page > :is(#testimonials,#ryan),html[data-about-view="testimonials"] .about-page > :is(.story,#ryan),html[data-about-view="ryan"] .about-page > :is(.story,#testimonials){display:none}</style>' . "\n";
    echo '<style>#cookie-law-info-bar,#cookie-law-info-again,.cky-consent-container,.cky-btn-revisit-wrapper,.cookieadmin-banner,.cookieadmin-banner-container,[id*="cookieadmin" i],[class*="cookieadmin" i]{z-index:2147483000!important}#cookie-law-info-bar,.cky-consent-container,.cookieadmin-banner,.cookieadmin-banner-container{position:fixed!important;bottom:16px!important;left:16px!important;right:auto!important;max-width:min(390px,calc(100vw - 32px))}html{scroll-padding-bottom:180px}</style>' . "\n";
    if ($route !== null && !defined('WPSEO_VERSION') && !defined('RANK_MATH_VERSION')) {
        $description = ir_pages()[$route]['description'] ?? '';
        if ($description) echo '<meta name="description" content="' . esc_attr($description) . '">' . "\n";
    }
    if (!has_site_icon()) echo '<link rel="icon" href="' . esc_url(get_template_directory_uri() . '/static/logo.png') . '">' . "\n";
});

require_once __DIR__ . '/setup.php';
