<?php
defined('ABSPATH') || exit;
$ir_route = ir_route();
$ir_pages = ir_pages();
$ir_native = $ir_route === null || $ir_route === 'privacy-policy' || !isset($ir_pages[$ir_route]) ||
    (is_singular() && post_password_required());
$ir_page = $ir_pages[$ir_native ? 'privacy-policy' : $ir_route];
$ir_assets = get_template_directory_uri() . '/static';
$ir_endpoint = rest_url('infinite/v1/estimate');
$ir_fragment = str_replace(['__IR_ASSETS__','__IR_REST__'], [esc_url($ir_assets),esc_url($ir_endpoint)],
    file_get_contents(__DIR__ . '/' . $ir_page['view']));
ob_start();
if ($ir_native) {
    echo '<div class="px-3 sm:px-7"><article class="mx-auto my-8 max-w-4xl rounded-panel border border-brand bg-paper p-6 shadow-panel sm:p-12">';
    while (have_posts()) {
        the_post();
        echo '<h1>' . esc_html(get_the_title()) . '</h1>';
        echo '<div class="text-base leading-relaxed wrap-anywhere [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-8 [&_h2]:text-xl [&_p]:mt-3">';
        the_content();
        echo '</div>';
    }
    the_posts_navigation();
    echo '</article></div>';
} elseif (is_page() && trim(get_post_field('post_content', get_queried_object_id()))) {
    the_post();
    the_content();
}
$ir_content = ob_get_clean();
if ($ir_native) {
    $ir_fragment = preg_replace_callback('~<main id="main">.*?</main>~s',
        fn() => '<main id="main" data-native="">' . $ir_content . '</main>', $ir_fragment, 1);
} elseif (isset($ir_page['intro'])) {
    $ir_intro = $ir_content !== '' ? '<div data-service-intro="">' . $ir_content . '</div>' :
        '<p id="service-intro">' . $ir_page['intro'] . '</p>';
    $ir_thumbnail = get_the_post_thumbnail(get_queried_object_id(), 'large', ['class' => 'absolute inset-0 size-full object-cover']);
    $ir_image = $ir_thumbnail ? '<div class="contents" data-service-image="">' . $ir_thumbnail . '</div>' :
        str_replace('__IR_ASSETS__', esc_url($ir_assets), $ir_page['image']);
    $ir_fragment = strtr($ir_fragment, ['__IR_INTRO__' => $ir_intro, '__IR_IMAGE__' => $ir_image]);
} elseif ($ir_content !== '') {
    $ir_fragment = str_replace('</main>', '<div id="wp-page-content" class="panel text-left">' . $ir_content . '</div></main>', $ir_fragment);
}
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<div id="root" data-assets="<?php echo esc_url($ir_assets); ?>" data-estimate="<?php echo esc_url($ir_endpoint); ?>"><?php echo $ir_fragment; ?></div>
<?php wp_footer(); ?>
</body>
</html>
