// Add reveal on scroll animations
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.bento-card, .project-showcase, .contact-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Carousel Logic
    const carouselSlide = document.getElementById('saler-carousel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (carouselSlide && prevBtn && nextBtn) {
        let counter = 0;
        const images = carouselSlide.querySelectorAll('img');
        const size = images.length;
        
        nextBtn.addEventListener('click', () => {
            if (counter >= size - 1) counter = -1;
            counter++;
            carouselSlide.style.transform = 'translateX(' + (-100 * counter) + '%)';
        });

        prevBtn.addEventListener('click', () => {
            if (counter <= 0) counter = size;
            counter--;
            carouselSlide.style.transform = 'translateX(' + (-100 * counter) + '%)';
        });
    }

    // PieBoard Carousel Logic
    const pieCarouselSlide = document.getElementById('pieboard-carousel');
    const piePrevBtn = document.getElementById('pie-prevBtn');
    const pieNextBtn = document.getElementById('pie-nextBtn');
    
    if (pieCarouselSlide && piePrevBtn && pieNextBtn) {
        let pieCounter = 0;
        const pieImages = pieCarouselSlide.querySelectorAll('img');
        const pieSize = pieImages.length;
        
        pieNextBtn.addEventListener('click', () => {
            if (pieCounter >= pieSize - 1) pieCounter = -1;
            pieCounter++;
            pieCarouselSlide.style.transform = 'translateX(' + (-100 * pieCounter) + '%)';
        });

        piePrevBtn.addEventListener('click', () => {
            if (pieCounter <= 0) pieCounter = pieSize;
            pieCounter--;
            pieCarouselSlide.style.transform = 'translateX(' + (-100 * pieCounter) + '%)';
        });
    }

    // Custom Coming Soon Tooltip
    const comingSoonLinks = document.querySelectorAll('.coming-soon');
    comingSoonLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove existing tooltip if any
            const existing = document.querySelector('.custom-tooltip');
            if(existing) existing.remove();

            // Create new tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = 'Coming Soon';
            document.body.appendChild(tooltip);
            
            // Position tooltip
            const rect = link.getBoundingClientRect();
            const top = rect.bottom + window.scrollY + 10;
            const left = rect.left + window.scrollX + (rect.width / 2) - (tooltip.offsetWidth / 2);
            
            tooltip.style.top = `${top}px`;
            tooltip.style.left = `${left}px`;
            
            // Animate in
            requestAnimationFrame(() => {
                tooltip.classList.add('show');
            });
            
            // Remove after 1.5 seconds
            setTimeout(() => {
                tooltip.classList.remove('show');
                setTimeout(() => tooltip.remove(), 200);
            }, 1500);
        });
    });
});
