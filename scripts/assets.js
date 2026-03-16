/**
 * assets.js
 * AWGE Site — Third-party library stubs and utilities
 * (TouchSwipe, Autosize, Three.js OBJ/MTL loaders are
 *  loaded via CDN — this file handles any site-specific
 *  asset helpers)
 */

// Preload an array of image/gif URLs
function preloadImages(urls, callback) {
  var loaded = 0;
  var total = urls.length;
  if (total === 0) { if (callback) callback(); return; }
  urls.forEach(function(url) {
    var img = new Image();
    img.onload = img.onerror = function() {
      loaded++;
      if (loaded === total && callback) callback();
    };
    img.src = url;
  });
}

// Image glitch effect — splits image into rows with sine-wave offset
(function($) {
  $.fn.noisy = function(options) {
    var settings = $.extend({ delay: 0 }, options);
    return this.each(function() {
      var $el = $(this);
      $el.on('mouseenter', function() {
        var rows = 30;
        var canvas = document.createElement('canvas');
        var img = this.tagName === 'IMG' ? this : this.querySelector('img');
        if (!img) return;
        canvas.width  = img.naturalWidth  || img.width  || 200;
        canvas.height = img.naturalHeight || img.height || 200;
        var ctx = canvas.getContext('2d');
        try { ctx.drawImage(img, 0, 0, canvas.width, canvas.height); } catch(e) { return; }
        var rowH = Math.ceil(canvas.height / rows);
        for (var i = 0; i < rows; i++) {
          var offset = Math.sin(i * 0.5) * 4;
          ctx.drawImage(canvas, 0, i * rowH, canvas.width, rowH,
                                offset, i * rowH, canvas.width, rowH);
        }
        img.style.backgroundImage = 'url(' + canvas.toDataURL() + ')';
      });
    });
  };
})(jQuery);
