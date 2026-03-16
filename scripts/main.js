/**
 * main.js
 * AWGE Site — Core application logic
 *
 * Architecture:
 *  - Hash-based client-side routing  (newPage / pageSwitch)
 *  - CRT screen transitions          (turnScreenOff / turnScreenOn)
 *  - localStorage cart               (getCart / addToCart / removeFromCart)
 *  - Image glitch effect             (initImageGlitch)
 *  - Preloader                       (preloader)
 */

'use strict';

// ============================================================
//  STATE
// ============================================================
var currentPage = '';
var cartOpen    = false;

// ============================================================
//  NAVIGATION — hash-based routing
// ============================================================

/**
 * Navigate to a new page path (e.g. 'home', 'shop', 'product?id=AR-FW26-T0')
 * Uses location.hash so it works with any static file server.
 */
function newPage(path) {
  if (path === currentPage) return;
  window.location.hash = path;
  // hashchange listener will trigger changePage
}

/**
 * Handle the visual transition then load the page
 */
function changePage(path, delay) {
  turnScreenOff();
  setTimeout(function() {
    pageSwitch(path);
    turnScreenOn();
  }, delay || 350);
}

/**
 * Route a path string to the correct page loader
 */
function pageSwitch(path) {
  var base = path.split('?')[0];
  currentPage = path;

  // Update awge-content background based on page
  var $content = $('#awge-content');
  $content.removeClass();
  $content.addClass('awge-content');

  switch (base) {
    case '':
    case 'landing': loadPage('pages/landing.html', landingLoad); break;
    case 'home':    loadPage('pages/home.html',    homeLoad);    break;
    case 'shop':    loadPage('pages/shop.html',    shopLoad);    break;
    case 'product': loadPage('pages/product.html', function() { productLoad(path); }); break;
    case 'videos':  loadPage('pages/videos.html',  videosLoad);  break;
    case 'directed':loadPage('pages/directed.html',directedLoad);break;
    case 'about':   loadPage('pages/about.html',   aboutLoad);   break;
    case 'contact': loadPage('pages/contact.html', contactLoad); break;
    default:        loadPage('pages/home.html',    homeLoad);    break;
  }
}

/**
 * Load an HTML partial into #awge-content
 */
function loadPage(url, callback) {
  $('#awge-content').load(url, function() {
    if (typeof callback === 'function') callback();
    initImageGlitch();
  });
}

// ============================================================
//  PAGE-SPECIFIC INIT
// ============================================================

function landingLoad() {
  // clicking anywhere on landing starts the site
  $('.landing-start-text').on('click', function() { newPage('home'); });
  $('#awge-content').addClass('landing-bg');
}

function homeLoad() {
  $('#awge-content').css('background', 'transparent');
  // Wire up navigation menu items
  $('.home-options-wrapper').on('click', function() {
    var dest = $(this).data('page');
    if (dest) newPage(dest);
  });
}

// Inline SVG placeholder for broken product images
var PLACEHOLDER_SVG = 'images/product-placeholder.svg';

function shopLoad() {
  $('#awge-content').css('background', 'white');

  var $grid = $('.shop-container-grid');
  $grid.empty();

  Object.keys(shop[1]).forEach(function(key) {
    var product = shop[1][key];
    var $item = $('<div class="shop-container-grid-item"></div>');
    $item.html(
      '<h2 class="item-price">$' + product.price + '</h2>' +
      '<img src="' + product.images[0] + '" alt="' + product.name + '" onerror="this.src=\'' + PLACEHOLDER_SVG + '\'" />' +
      '<h1 class="item-title">' + product.name + '</h1>' +
      '<button class="item-add" onclick="event.stopPropagation(); newPage(\'product?id=' + product.baseSKU + '\')">BUY</button>'
    );
    $item.on('click', function() { newPage('product?id=' + product.baseSKU); });
    $grid.append($item);
  });
}

function productLoad(path) {
  var params  = new URLSearchParams(path.split('?')[1] || '');
  var sku     = params.get('id') || '';
  var product = null;

  // Find product by baseSKU
  Object.keys(shop[1]).forEach(function(k) {
    if (shop[1][k].baseSKU === sku) product = shop[1][k];
  });

  if (!product) { newPage('shop'); return; }

  // Populate product page
  $('.product-item-image')
    .attr('src', product.images[0])
    .attr('alt', product.name)
    .attr('onerror', "this.src='" + PLACEHOLDER_SVG + "'");
  $('.product-item-option[data-field="name"]').text(product.name);
  $('.product-item-option[data-field="price"]').text('$' + product.price);

  // Side image thumbnails
  var $sideImages = $('.product-sideimages-wrapper');
  $sideImages.empty();
  product.images.forEach(function(imgUrl, i) {
    var $btn = $('<div class="product-sideimages-button"></div>');
    var $img = $('<div class="product-sideimages-image"></div>').css('background-image', 'url(' + imgUrl + ')');
    $btn.append($img);
    $btn.on('click', function() {
      $('.product-item-image').attr('src', imgUrl);
      $('.product-sideimages-button').css('opacity', '.6');
      $btn.css('opacity', '1');
    });
    if (i === 0) $btn.css('opacity', '1'); else $btn.css('opacity', '.6');
    $sideImages.append($btn);
  });

  // Size buttons
  var $sizeWrapper = $('.product-size-wrapper');
  $sizeWrapper.empty();
  var selectedSize = null;

  product.sizes.forEach(function(size) {
    var $opt = $('<span class="product-size-option">' + size + '</span>');
    $opt.on('click', function() {
      $('.product-size-option').removeClass('selected');
      $opt.addClass('selected');
      selectedSize = size;
    });
    $sizeWrapper.append($opt);
  });

  // Add to cart
  $('.product-buy-button').on('click', function() {
    if (!selectedSize) {
      alert('PLEASE SELECT A SIZE');
      return;
    }
    addToCart({
      sku:   product.baseSKU,
      name:  product.name,
      price: product.price,
      size:  selectedSize,
      image: product.images[0]
    });
    renderCartCount();
    alert('ADDED TO CART!');
  });

  // Add glitch effect to title
  var $name = $('.product-item-option[data-field="name"]');
  $name.addClass('product-glitch').attr('data-text', product.name);
}

function videosLoad() {
  $('#awge-content').css('background', '#000');
  var $list = $('.videos-listing-container');
  $list.empty();

  Object.keys(videos).forEach(function(key) {
    var v = videos[key];
    var $row = $(
      '<div class="videos-listing">' +
        '<div class="videos-listing-preview">' +
          '<img src="' + v.preview + '" alt="' + v.title + '">' +
        '</div>' +
        '<div class="videos-listing-info">' +
          '<h1>' + v.title + '</h1>' +
          '<h4>' + v.description + '</h4>' +
        '</div>' +
      '</div>'
    );
    $row.on('click', function() { newPage(v.url); });
    $list.append($row);
  });
}

function directedLoad() {
  $('#awge-content').css('background', '#000');
  var $list = $('.directed-listing-container');
  $list.empty();

  Object.keys(directed).forEach(function(key) {
    var v = directed[key];
    var $row = $(
      '<div class="videos-listing">' +
        '<div class="videos-listing-preview">' +
          '<img src="' + v.preview + '" alt="' + v.title + '">' +
        '</div>' +
        '<div class="videos-listing-info">' +
          '<h1>' + v.title + '</h1>' +
          '<h4>' + v.artist + '</h4>' +
          '<h4>' + v.description + '</h4>' +
        '</div>' +
      '</div>'
    );
    $row.on('click', function() { window.open(v.link, '_blank'); });
    $list.append($row);
  });
}

function aboutLoad() {
  // Artists / People nav
  $('.about-link-btn[data-section="artists"]').on('click', function() {
    newPage('about-artists');
  });
  $('.about-link-btn[data-section="people"]').on('click', function() {
    newPage('about-people');
  });
}

function contactLoad() {
  $('#contact-form').on('submit', function(e) {
    e.preventDefault();
    var email   = $('#contact-email').val();
    var subject = $('#contact-subject').val();
    var message = $('#contact-message').val();
    if (!email || !subject || !message) return;
    // In a real implementation this would POST to a backend
    $('#contact-submit-text').text('SENT!');
    setTimeout(function() { $('#contact-submit-text').text('SEND'); }, 2500);
    this.reset();
  });
}

// ============================================================
//  CRT SCREEN TRANSITIONS
// ============================================================

function turnScreenOff() {
  var $content = $('#awge-content');
  $content.css('animation', 'none');
  void $content[0].offsetWidth; // force reflow
  $content.addClass('animate-turn-off');
  setTimeout(function() { $content.css('opacity', 0); }, 350);
}

function turnScreenOn() {
  var $content = $('#awge-content');
  $content.css('opacity', '');
  $content.removeClass('animate-turn-off').addClass('animate-turn-on-quick');
  setTimeout(function() { $content.removeClass('animate-turn-on-quick'); }, 1300);
}

// ============================================================
//  IMAGE GLITCH EFFECT
// ============================================================

function initImageGlitch() {
  // Apply glitch hover to shop / product images
  if (typeof $.fn.noisy === 'function') {
    $('.shop-container-grid-item img, .product-item-image').noisy();
  }
}

// ============================================================
//  CART  (localStorage)
// ============================================================

function getCart() {
  var raw = localStorage.getItem('chiefsteeze-cart');
  return raw ? JSON.parse(raw) : [];
}

function saveCart(cart) {
  localStorage.setItem('chiefsteeze-cart', JSON.stringify(cart));
}

function addToCart(item) {
  var cart = getCart();
  // Check for existing entry (same sku + size)
  var existing = cart.find(function(c) { return c.sku === item.sku && c.size === item.size; });
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    item.qty = 1;
    cart.push(item);
  }
  saveCart(cart);
}

function removeFromCart(index) {
  var cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
  renderCartCount();
}

function renderCart() {
  var cart      = getCart();
  var $items    = $('#cart-items');
  $items.empty();

  if (cart.length === 0) {
    $items.html('<p class="cart-items-text">YOUR CART IS EMPTY...</p>');
    return;
  }

  cart.forEach(function(item, i) {
    var $row = $(
      '<div class="cart-item">' +
        '<div class="cart-item-delete-wrapper"><span class="cart-item-delete" data-index="' + i + '">X</span></div>' +
        '<div class="cart-item-name-wrapper"><p class="cart-item-name">' + item.name + '<br>SIZE: ' + item.size + '</p></div>' +
        '<div class="cart-item-quantity-wrapper"><p class="cart-item-quantity">x' + (item.qty || 1) + '</p></div>' +
        '<div class="cart-item-price-wrapper"><p class="cart-item-price">$' + (item.price * (item.qty || 1)) + '</p></div>' +
      '</div>'
    );
    $items.append($row);
  });

  // Delete handlers
  $('.cart-item-delete').on('click', function() {
    removeFromCart(parseInt($(this).data('index')));
  });

  // Total
  var total = cart.reduce(function(sum, item) { return sum + item.price * (item.qty || 1); }, 0);
  $items.append('<p class="cart-items-text">TOTAL: $' + total + '</p>');
}

function renderCartCount() {
  var cart  = getCart();
  var count = cart.reduce(function(s, i) { return s + (i.qty || 1); }, 0);
  var $cnt  = $('#cart-count');
  if (count > 0) {
    $cnt.text(count).show();
  } else {
    $cnt.hide();
  }
}

function openCart() {
  renderCart();
  $('#cart-modal').addClass('modal-opened');
  cartOpen = true;
}

function closeCart() {
  $('#cart-modal').removeClass('modal-opened');
  cartOpen = false;
}

function openCheckout() {
  var cart = getCart();
  if (cart.length === 0) return;
  // Redirect to Shopify or show message
  alert('CHECKOUT COMING SOON — VISIT CHIEFSTEEZE.COM/SHOP TO PURCHASE.');
}

// ============================================================
//  PRELOADER
// ============================================================

function preloader() {
  var $pre = $('#preloader');
  if (!$pre.length) {
    $pre = $('<div id="preloader"><p class="preloader-text">LOADING...</p></div>');
    $('body').append($pre);
  }

  // Core images to preload
  var urls = [
    'https://dwvo2npct47gg.cloudfront.net/images/border-desktop-kedit.png',
    'https://dwvo2npct47gg.cloudfront.net/images/awge-halftone-logo.png'
  ];

  preloadImages(urls, function() {
    $pre.fadeOut(600, function() { $pre.remove(); });
  });
}

// ============================================================
//  BROWSER HISTORY (back / forward)
// ============================================================

// Hash change — fires when user navigates via back/forward or newPage()
window.onhashchange = function() {
  var hash = window.location.hash.replace(/^#/, '') || 'home';
  changePage(hash, 350);
};

// ============================================================
//  INIT
// ============================================================

$(document).ready(function() {
  // Close cart when clicking outside modal
  $('#cart-modal').on('click', function(e) {
    if ($(e.target).is('#cart-modal')) closeCart();
  });

  // Notify modal close
  $('#notify-close').on('click', function() {
    $('#notifyModal').hide();
  });

  // Render cart badge
  renderCartCount();

  // Determine initial page from URL hash
  var path = window.location.hash.replace(/^#/, '') || 'home';

  // Start the preloader, then load the first page
  preloader();
  setTimeout(function() {
    pageSwitch(path);
    turnScreenOn();
  }, 800);
});
