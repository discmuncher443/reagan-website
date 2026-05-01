document.addEventListener('DOMContentLoaded', () => {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.desktop-nav');

    // Mobile menu toggle for the About page
    mobileBtn.addEventListener('click', () => {
        if (nav.style.display === 'block') {
            // Close menu
            nav.style.display = 'none';
        } else {
            // Open menu
            nav.style.display = 'block';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.width = '100%';
            
            nav.style.backgroundColor = '#f9f8f4'; 
            nav.style.color = '#1d2631';
            
            nav.style.padding = '2rem';
            nav.style.textAlign = 'center';
            nav.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
            nav.style.zIndex = '99';
            
            const ul = nav.querySelector('ul');
            ul.style.flexDirection = 'column';
            ul.style.gap = '1.5rem';
        }
    });
});