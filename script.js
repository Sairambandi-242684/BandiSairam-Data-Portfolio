document.addEventListener('DOMContentLoaded', () => {

    /* ========================================================
    * 1. Scroll Motion Observer (for all motion-element classes)
    * This triggers the slide and fade animations when elements enter the viewport.
    * ======================================================== */
    const motionElements = document.querySelectorAll('.motion-element');

    const motionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // When element enters view:
                const delay = parseFloat(entry.target.getAttribute('data-delay')) || 0;
                
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    // Stop observing after the animation has run
                    observer.unobserve(entry.target);
                }, delay * 1000);
            }
            // If you want the animation to reverse when scrolling away, uncomment the 'else' block below:
            /*
            else { 
                entry.target.classList.remove('visible'); 
            }
            */
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }); // Trigger when 10% visible

    motionElements.forEach(el => {
        motionObserver.observe(el);
    });

    /* ====================================
    * 2. Animated Counters for Metrics
    * ==================================== */
    const counters = document.querySelectorAll('.animated-number');

    const animateCount = (element) => {
        const target = parseFloat(element.getAttribute('data-target'));
        const duration = 1500; // 1.5 seconds
        const decimals = parseInt(element.getAttribute('data-decimals')) || 0;
        let start = 0;
        const step = (target / (duration / 10)); 

        const updateCount = () => {
            start += step;
            if (start < target) {
                element.textContent = start.toFixed(decimals).toLocaleString();
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = target.toFixed(decimals).toLocaleString();
            }
        };
        updateCount();
    };

    // Use Intersection Observer to trigger counters when they come into view
    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.8 }); // Trigger when 80% visible

    counters.forEach(counter => {
        countObserver.observe(counter);
    });

    /* ============================================
    * 3. Skill Bar Visualization (Animated Fill)
    * ============================================ */
    const skillBars = document.querySelectorAll('.skill-bar');

    const skillBarObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const level = entry.target.getAttribute('data-level');
                // Dynamically set the width for the CSS animation
                entry.target.style.setProperty('--skill-level', level + '%');
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% visible

    // Inject the CSS rule for the animation
    const style = document.createElement('style');
    style.innerHTML = '.skill-bar.animate::before { width: var(--skill-level); }';
    document.head.appendChild(style);

    skillBars.forEach(bar => {
        skillBarObserver.observe(bar);
    });
});