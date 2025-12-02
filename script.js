document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const primaryMenu = document.querySelector('#primary-menu');

    if (menuToggle && primaryMenu) {
        menuToggle.addEventListener('click', function() {
            const expanded = this.getAttribute('aria-expanded') === 'true' || false;
            this.setAttribute('aria-expanded', !expanded);
            primaryMenu.classList.toggle('toggled');
        });
    }

    // Optional: Close menu if clicking outside of it (basic version)
    document.addEventListener('click', function(event) {
        const isClickInsideNav = primaryMenu.contains(event.target);
        const isClickOnToggle = menuToggle.contains(event.target);

        if (!isClickInsideNav && !isClickOnToggle && primaryMenu.classList.contains('toggled')) {
            menuToggle.setAttribute('aria-expanded', 'false');
            primaryMenu.classList.remove('toggled');
        }
    });

    // Optional: Basic handling for showing submenus on mobile click (can be enhanced)
    const menuItemsWithChildren = document.querySelectorAll('.menu-item-has-children > a');

    menuItemsWithChildren.forEach(item => {
        item.addEventListener('click', function(event) {
            // Only prevent default on mobile if submenu should toggle, not navigate
            if (window.innerWidth <= 768) {
                 // Check if it has a submenu sibling
                const subMenu = this.nextElementSibling;
                if (subMenu && subMenu.classList.contains('sub-menu')) {
                    event.preventDefault(); // Prevent link navigation
                    // Toggle the display of the submenu
                    if (subMenu.style.display === 'block') {
                        subMenu.style.display = 'none';
                    } else {
                        // Optional: Close other open submenus first
                        document.querySelectorAll('.sub-menu').forEach(sm => sm.style.display = 'none');
                        subMenu.style.display = 'block';
                    }
                }
            }
        });
    });


});