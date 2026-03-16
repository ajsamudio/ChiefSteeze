/**
 * definitions.js
 * AWGE Site — Product, Artist, and Video Data
 * All product images reference the CloudFront CDN from the live site.
 */

// ===========================================================
// SHOP PRODUCTS
// shop[1] = current active collection
// ===========================================================
var shop = {};
shop[1] = {
  0: {
    baseSKU: 'AR-FW26-T0',
    name: 'AWGE RACING TEE F/W 2026',
    price: 150,
    description: 'AWGE RACING TEE F/W 2026',
    images: [
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-t0/front.png',
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-t0/back.png'
    ],
    sizes: ['S','M','L','XL','XXL'],
    payment_options: 'all'
  },
  1: {
    baseSKU: 'AR-FW26-H0',
    name: 'AWGE RACING HOODIE F/W 2026',
    price: 250,
    description: 'AWGE RACING HOODIE F/W 2026',
    images: [
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-h0/front.png',
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-h0/back.png'
    ],
    sizes: ['S','M','L','XL','XXL'],
    payment_options: 'all'
  },
  2: {
    baseSKU: 'AR-FW26-LS2',
    name: 'AWGE RACING LONGSLEEVE F/W 2026',
    price: 180,
    description: 'AWGE RACING LONGSLEEVE F/W 2026',
    images: [
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-ls2/front.png',
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-ls2/back.png'
    ],
    sizes: ['S','M','L','XL','XXL'],
    payment_options: 'all'
  },
  3: {
    baseSKU: 'AR-FW26-LS1',
    name: 'AWGE HELMET LONGSLEEVE F/W 2026',
    price: 180,
    description: 'AWGE HELMET LONGSLEEVE F/W 2026',
    images: [
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-ls1/front.png',
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-ls1/back.png'
    ],
    sizes: ['S','M','L','XL','XXL'],
    payment_options: 'all'
  },
  4: {
    baseSKU: 'AR-FW26-T1W',
    name: 'AWGE HELMET TEE F/W 2026 (WHITE)',
    price: 150,
    description: 'AWGE HELMET TEE F/W 2026 (WHITE)',
    images: [
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-t1w/front.png',
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-t1w/back.png'
    ],
    sizes: ['S','M','L','XL','XXL'],
    payment_options: 'all'
  },
  5: {
    baseSKU: 'AR-FW26-T1B',
    name: 'AWGE HELMET TEE F/W 2026 (BLACK)',
    price: 150,
    description: 'AWGE HELMET TEE F/W 2026 (BLACK)',
    images: [
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-t1b/front.png',
      'https://dwvo2npct47gg.cloudfront.net/shop/ar-fw26-t1b/back.png'
    ],
    sizes: ['S','M','L','XL','XXL'],
    payment_options: 'all'
  }
};

// SKU → Shopify variant ID map (for real Shopify checkout)
var skuMatch = {};

// ===========================================================
// ARTISTS
// ===========================================================
var artists = {
  0: {
    id: 'asap-rocky',
    name: 'A$AP ROCKY',
    bio: 'A$AP ROCKY IS A RAPPER, RECORD PRODUCER, AND CREATIVE DIRECTOR FROM HARLEM, NEW YORK. FOUNDER OF AWGE.',
    image: 'https://dwvo2npct47gg.cloudfront.net/artists/asap-rocky/profile.jpg',
    gif: 'https://dwvo2npct47gg.cloudfront.net/artists/asap-rocky/profile.gif'
  },
  1: {
    id: 'playboi-carti',
    name: 'PLAYBOI CARTI',
    bio: 'PLAYBOI CARTI IS A RAPPER AND SINGER FROM ATLANTA, GEORGIA.',
    image: 'https://dwvo2npct47gg.cloudfront.net/artists/playboi-carti/profile.jpg',
    gif: 'https://dwvo2npct47gg.cloudfront.net/artists/playboi-carti/profile.gif'
  },
  2: {
    id: 'asap-ferg',
    name: 'A$AP FERG',
    bio: 'A$AP FERG IS A RAPPER AND FASHION DESIGNER FROM HARLEM, NEW YORK. MEMBER OF A$AP MOB.',
    image: 'https://dwvo2npct47gg.cloudfront.net/artists/asap-ferg/profile.jpg',
    gif: 'https://dwvo2npct47gg.cloudfront.net/artists/asap-ferg/profile.gif'
  },
  3: {
    id: 'slowthai',
    name: 'SLOWTHAI',
    bio: 'SLOWTHAI IS A RAPPER FROM NORTHAMPTON, ENGLAND.',
    image: 'https://dwvo2npct47gg.cloudfront.net/artists/slowthai/profile.jpg',
    gif: 'https://dwvo2npct47gg.cloudfront.net/artists/slowthai/profile.gif'
  }
};

// ===========================================================
// VIDEOS
// ===========================================================
var videos = {
  0: {
    title: 'AWGE DVD VOL. 1',
    description: 'AWGE DVD VOLUME 1',
    preview: 'https://dwvo2npct47gg.cloudfront.net/gifs/dvd1-preview.gif',
    url: 'awgedvd1'
  },
  1: {
    title: 'AWGE DVD VOL. 2',
    description: 'AWGE DVD VOLUME 2',
    preview: 'https://dwvo2npct47gg.cloudfront.net/gifs/dvd2-preview.gif',
    url: 'awgedvd2'
  },
  2: {
    title: 'AWGE DVD VOL. 3',
    description: 'AWGE DVD VOLUME 3',
    preview: 'https://dwvo2npct47gg.cloudfront.net/gifs/dvd3-preview.gif',
    url: 'awgedvd3'
  }
};

// ===========================================================
// DIRECTED — Music Videos
// ===========================================================
var directed = {
  0: {
    title: 'BABUSHKA BOY',
    artist: 'A$AP ROCKY',
    preview: 'https://dwvo2npct47gg.cloudfront.net/gifs/babushka-preview.gif',
    link: 'https://www.youtube.com/watch?v=LxBNtFvTgTk',
    description: 'DIRECTED BY AWGE'
  },
  1: {
    title: 'GUNZ N BUTTER',
    artist: 'PLAYBOI CARTI',
    preview: 'https://dwvo2npct47gg.cloudfront.net/gifs/gnb-preview.gif',
    link: 'https://www.youtube.com/watch?v=xxxxxxxxx',
    description: 'DIRECTED BY AWGE'
  },
  2: {
    title: 'NEW SLAVES',
    artist: 'A$AP FERG',
    preview: 'https://dwvo2npct47gg.cloudfront.net/gifs/newslaves-preview.gif',
    link: 'https://www.youtube.com/watch?v=xxxxxxxxx',
    description: 'DIRECTED BY AWGE'
  }
};
