document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentSection = 0;

    // Function to show a specific section
    function showSection(index) {
        sections.forEach((section, i) => {
            section.classList.remove('active');
            navLinks[i].classList.remove('active');
        });

        sections[index].classList.add('active');
        navLinks[index].classList.add('active');

        // Update navigation buttons
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === sections.length - 1;

        currentSection = index;
    }

    // Navigation links click event
    navLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showSection(index);
        });
    });

    // Previous button click event
    prevBtn.addEventListener('click', () => {
        if (currentSection > 0) {
            showSection(currentSection - 1);
        }
    });

    // Next button click event
    nextBtn.addEventListener('click', () => {
        if (currentSection < sections.length - 1) {
            showSection(currentSection + 1);
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && currentSection < sections.length - 1) {
            showSection(currentSection + 1);
        } else if (e.key === 'ArrowLeft' && currentSection > 0) {
            showSection(currentSection - 1);
        }
    });

    // Initialize
    showSection(0);
});