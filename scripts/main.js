document.addEventListener('DOMContentLoaded', () => {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.desktop-nav');

    // Simple mobile menu toggle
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
            
            // Updated to match the new cream/dark blue theme
            nav.style.backgroundColor = '#f9f8f4'; 
            nav.style.color = '#1d2631';
            
            nav.style.padding = '2rem';
            nav.style.textAlign = 'center';
            nav.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)'; // Adds a subtle shadow so it pops
            
            // Adjust ul for mobile view
            const ul = nav.querySelector('ul');
            ul.style.flexDirection = 'column';
            ul.style.gap = '1.5rem';
        }
    });
});