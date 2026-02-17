/**
 * nav-helpers.js - Helper untuk memperbaiki tombol-tombol yang di-render oleh nav.js
 * Load file ini SETELAH nav.js
 */

(function() {
  'use strict';

  // Fungsi untuk test tombol toggle sidebar
  window.testToggleButton = function() {
    var toggleBtn = document.querySelector('.layout-menu-toggle');
    var resultDiv = document.getElementById('toggle-result');
    
    if (!toggleBtn) {
      if (resultDiv) {
        resultDiv.innerHTML = '<span class="error">✗ Toggle button not found</span>';
      }
      return;
    }

    if (resultDiv) {
      resultDiv.innerHTML = '<span class="success">✓ Toggle button found, simulating click...</span>';
    }

    // Simulate click
    toggleBtn.click();

    setTimeout(function() {
      var layoutWrapper = document.querySelector('.layout-wrapper');
      var isCollapsed = layoutWrapper && layoutWrapper.classList.contains('layout-menu-collapsed');
      
      if (resultDiv) {
        resultDiv.innerHTML += '<br><strong>Result:</strong> Sidebar is now ' + 
          (isCollapsed ? '<span class="success">COLLAPSED ✓</span>' : '<span class="warning">EXPANDED</span>');
      }
    }, 100);
  };

  // Initialize mobile menu toggle jika ada
  function initMobileMenuToggle() {
    var mobileToggles = document.querySelectorAll('.layout-page .layout-menu-toggle');
    
    mobileToggles.forEach(function(toggle) {
      toggle.addEventListener('click', function(e) {
        e.preventDefault();
        
        var layoutWrapper = document.querySelector('.layout-wrapper');
        if (layoutWrapper) {
          if (window.Helpers) {
            window.Helpers.toggleCollapsed();
          } else {
            layoutWrapper.classList.toggle('layout-menu-expanded');
          }
        }
      });
    });

    if (mobileToggles.length > 0) {
      console.log('✓ Mobile menu toggles initialized:', mobileToggles.length);
    }
  }

  // Initialize setelah window load
  window.addEventListener('load', function() {
    setTimeout(initMobileMenuToggle, 200);
  });

})();
