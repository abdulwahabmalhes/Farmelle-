<?php
/**
 * Plugin Name: Farmelle Core
 * Plugin URI: https://farmelle.com
 * Description: Custom core plugin for Farmelle headless e-commerce. Provides custom REST API endpoints, ACF dynamic settings, and headless support.
 * Version: 1.0.0
 * Author: Farmelle
 * Text Domain: farmelle-core
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

// Define plugin constants
define( 'FARMELLE_CORE_VERSION', '1.0.0' );
define( 'FARMELLE_CORE_DIR', plugin_dir_path( __FILE__ ) );
define( 'FARMELLE_CORE_URL', plugin_dir_url( __FILE__ ) );

// Initialize the plugin
function farmelle_core_init() {
    // Add custom post types or custom taxonomies if needed
}
add_action( 'plugins_loaded', 'farmelle_core_init' );

/**
 * Register Custom REST API Endpoints
 */
add_action( 'rest_api_init', function () {
    $namespace = 'farmelle/v1';

    // Homepage endpoint
    register_rest_route( $namespace, '/homepage', array(
        'methods' => 'GET',
        'callback' => 'farmelle_get_homepage_data',
        'permission_callback' => '__return_true'
    ) );

    // Custom Products endpoint (to merge Woo + ACF data)
    register_rest_route( $namespace, '/products', array(
        'methods' => 'GET',
        'callback' => 'farmelle_get_products',
        'permission_callback' => '__return_true'
    ) );

    // Categories endpoint
    register_rest_route( $namespace, '/categories', array(
        'methods' => 'GET',
        'callback' => 'farmelle_get_categories',
        'permission_callback' => '__return_true'
    ) );
} );

function farmelle_get_homepage_data( $request ) {
    $data = array(
        'hero_slides' => array(),
        'best_sellers' => array(),
        'promotional_banners' => array(),
        'new_arrivals' => array(),
        'limited_edition' => array()
    );

    // If ACF is active, fetch from options page
    if ( function_exists( 'get_field' ) ) {
        $data['hero_slides'] = get_field('hero_slides', 'option') ?: array();
        $data['promotional_banners'] = get_field('promotional_banners', 'option') ?: array();
    }

    // Example logic to fetch best sellers from WooCommerce
    if ( class_exists( 'WooCommerce' ) ) {
        $args = array(
            'post_type' => 'product',
            'posts_per_page' => 4,
            'meta_key' => 'total_sales',
            'orderby' => 'meta_value_num',
        );
        $best_sellers = new WP_Query( $args );
        if ( $best_sellers->have_posts() ) {
            while ( $best_sellers->have_posts() ) {
                $best_sellers->the_post();
                global $product;
                $data['best_sellers'][] = array(
                    'id' => $product->get_id(),
                    'name' => $product->get_name(),
                    'price' => $product->get_price(),
                    'image' => wp_get_attachment_url( $product->get_image_id() ),
                    'badge' => 'Bestseller'
                );
            }
            wp_reset_postdata();
        }
    }

    return new WP_REST_Response( $data, 200 );
}

function farmelle_get_products( $request ) {
    $data = array();
    if ( class_exists( 'WooCommerce' ) ) {
        $args = array(
            'post_type' => 'product',
            'posts_per_page' => 12,
        );
        $query = new WP_Query( $args );
        if ( $query->have_posts() ) {
            while ( $query->have_posts() ) {
                $query->the_post();
                global $product;
                $data[] = array(
                    'id' => $product->get_id(),
                    'name' => $product->get_name(),
                    'price' => $product->get_price(),
                    'image' => wp_get_attachment_url( $product->get_image_id() ),
                    'category' => wp_get_post_terms( $product->get_id(), 'product_cat', array('fields' => 'names') )[0] ?? '',
                );
            }
            wp_reset_postdata();
        }
    }
    return new WP_REST_Response( $data, 200 );
}

function farmelle_get_categories( $request ) {
    $data = array();
    if ( taxonomy_exists( 'product_cat' ) ) {
        $terms = get_terms( array(
            'taxonomy' => 'product_cat',
            'hide_empty' => false,
        ) );
        foreach ( $terms as $term ) {
            $data[] = array(
                'id' => $term->term_id,
                'name' => $term->name,
                'slug' => $term->slug
            );
        }
    }
    return new WP_REST_Response( $data, 200 );
}

/**
 * Register ACF Options Page for Homepage Management
 */
if ( function_exists('acf_add_options_page') ) {
    acf_add_options_page(array(
        'page_title'    => 'Farmelle Theme Settings',
        'menu_title'    => 'Farmelle Settings',
        'menu_slug'     => 'farmelle-settings',
        'capability'    => 'manage_options',
        'redirect'      => false,
        'icon_url'      => 'dashicons-store',
        'position'      => 30
    ));
}

/**
 * Register ACF Fields
 */
if ( function_exists('acf_add_local_field_group') ) {
    acf_add_local_field_group(array(
        'key' => 'group_farmelle_homepage',
        'title' => 'Homepage Settings',
        'fields' => array(
            array(
                'key' => 'field_hero_slides',
                'label' => 'Hero Slides',
                'name' => 'hero_slides',
                'type' => 'repeater',
                'layout' => 'block',
                'button_label' => 'Add Slide',
                'sub_fields' => array(
                    array(
                        'key' => 'field_hero_image',
                        'label' => 'Image URL',
                        'name' => 'image',
                        'type' => 'url',
                        'required' => 1,
                    ),
                    array(
                        'key' => 'field_hero_title',
                        'label' => 'Title',
                        'name' => 'title',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_hero_subtitle',
                        'label' => 'Subtitle',
                        'name' => 'subtitle',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_hero_link',
                        'label' => 'Link URL',
                        'name' => 'link_url',
                        'type' => 'text',
                    ),
                ),
            ),
            array(
                'key' => 'field_promotional_banners',
                'label' => 'Promotional Banners',
                'name' => 'promotional_banners',
                'type' => 'repeater',
                'layout' => 'block',
                'button_label' => 'Add Banner',
                'sub_fields' => array(
                    array(
                        'key' => 'field_banner_image',
                        'label' => 'Image URL',
                        'name' => 'image',
                        'type' => 'url',
                        'required' => 1,
                    ),
                    array(
                        'key' => 'field_banner_subtitle',
                        'label' => 'Subtitle (e.g. The Beauty Guide)',
                        'name' => 'subtitle',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_banner_title',
                        'label' => 'Title',
                        'name' => 'title',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_banner_desc',
                        'label' => 'Description',
                        'name' => 'description',
                        'type' => 'textarea',
                    ),
                    array(
                        'key' => 'field_banner_link_text',
                        'label' => 'Link Text',
                        'name' => 'link_text',
                        'type' => 'text',
                    ),
                    array(
                        'key' => 'field_banner_link_url',
                        'label' => 'Link URL',
                        'name' => 'link_url',
                        'type' => 'text',
                    ),
                ),
            ),
        ),
        'location' => array(
            array(
                array(
                    'param' => 'options_page',
                    'operator' => '==',
                    'value' => 'farmelle-settings',
                ),
            ),
        ),
        'menu_order' => 0,
        'position' => 'normal',
        'style' => 'default',
        'label_placement' => 'top',
        'instruction_placement' => 'label',
        'hide_on_screen' => '',
        'active' => true,
        'description' => '',
    ));
}
