// ==================== DIAGNOSTIC SCRIPT ====================
// Checks if all sections are visible and elements exist

document.addEventListener('DOMContentLoaded', function() {
    console.log('=== DIAGNOSTIC SCRIPT LOADED ===');
    
    // Check sections
    var sections = {
        'hero-section': document.getElementById('home'),
        'showcase': document.getElementById('showcase'),
        'product-page': document.getElementById('product-page'),
        'main-content': document.getElementById('main-content')
    };
    
    console.log('=== SECTIONS CHECK ===');
    for (var key in sections) {
        var section = sections[key];
        if (section) {
            console.log(key, ': FOUND -', {
                id: section.id,
                visible: window.getComputedStyle(section).display !== 'none',
                visibility: window.getComputedStyle(section).visibility === 'visible',
                opacity: window.getComputedStyle(section).opacity
            });
        } else {
            console.warn(key, ': NOT FOUND');
        }
    }
    
    // Check images
    var showcaseImage = document.querySelector('.showcase-image img');
    var galleryImages = document.querySelectorAll('.gallery-item img');
    
    console.log('=== IMAGES CHECK ===');
    console.log('Showcase image:', showcaseImage ? {
        src: showcaseImage.src,
        visible: window.getComputedStyle(showcaseImage).display !== 'none',
        complete: showcaseImage.complete
    } : 'NOT FOUND');
    
    console.log('Gallery images:', galleryImages.length + ' found');
    galleryImages.forEach(function(img, index) {
        console.log('Gallery image', (index + 1) + ':', {
            src: img.src,
            visible: window.getComputedStyle(img).display !== 'none',
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight
        });
    });
    
    // Check if page is on root path
    console.log('=== PATH CHECK ===');
    console.log('Current URL:', window.location.href);
    console.log('Is on root (index.html):', window.location.pathname === '/' || window.location.pathname === '/index.html');
    
    // Check if auth system loaded
    setTimeout(function() {
        console.log('=== AUTH SYSTEM CHECK (after delay) ===');
        console.log('Auth button:', !!document.getElementById('auth-button'));
        console.log('User menu:', !!document.getElementById('user-menu'));
        console.log('Is hidden by default:', document.getElementById('user-menu') ? 
            window.getComputedStyle(document.getElementById('user-menu')).display === 'none' : 'N/A');
    }, 1000);
    
    // Check z-index of sections
    console.log('=== Z-INDEX CHECK ===');
    for (var key in sections) {
        var section = sections[key];
        if (section) {
            console.log(key, 'z-index:', window.getComputedStyle(section).zIndex);
        }
    }
    
    console.log('=== DIAGNOSTIC COMPLETE ===');
    console.log('\n✅ If all sections show as "FOUND" and "visible": true');
    console.log('✅ Then the page should display correctly');
    console.log('\n❌ If any section shows "NOT FOUND" or "visible": false');
    console.log('❌ Then check the HTML structure');
});
