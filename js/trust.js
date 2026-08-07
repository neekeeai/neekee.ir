/*====================================
 TRUST COUNTERS
====================================*/

const counters = document.querySelectorAll(".counter");

const trustObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = Number(counter.dataset.target);

        let value = 0;

        const increment = target / 80;

        function animateCounter() {

            value += increment;

            if (value < target) {

                counter.textContent = Math.ceil(value);

                requestAnimationFrame(animateCounter);

            } else {

                counter.textContent = target;

            }

        }

        animateCounter();

        trustObserver.unobserve(counter);

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => trustObserver.observe(counter));