document.addEventListener("DOMContentLoaded", () => {

    // --- 1. Mobile Menu Toggle Logic ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const hamburgerIcon = document.querySelector('.hamburger i');
    const links = document.querySelectorAll('.nav-links li a');

    if (hamburger && navLinks && hamburgerIcon) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');

            if (navLinks.classList.contains('nav-active')) {
                hamburgerIcon.classList.remove('fa-bars');
                hamburgerIcon.classList.add('fa-times');
            } else {
                hamburgerIcon.classList.remove('fa-times');
                hamburgerIcon.classList.add('fa-bars');
            }
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('nav-active');
                hamburgerIcon.classList.remove('fa-times');
                hamburgerIcon.classList.add('fa-bars');
            });
        });
    }


    // --- 2. Sticky Header Scroll Effect ---
    const navbar = document.getElementById('navbar');

    const handleNavbarScroll = () => {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();


    // --- 3. Dynamic Active Link & Slider Pagination Sync ---
    const sections = Array.from(document.querySelectorAll('header[id], section[id]'));
    const navItems = document.querySelectorAll('.nav-links li');
    const sliderDots = Array.from(document.querySelectorAll('.slider-pagination .dot'));
    const prevSectionBtn = document.getElementById('scroll-prev-section');
    const nextSectionBtn = document.getElementById('scroll-next-section');
    let currentSectionIndex = 0;

    const updateActiveSection = () => {
        let current = 'home';

        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
                currentSectionIndex = index;
            }
        });

        // Update Top Navbar Active Item
        navItems.forEach(li => {
            li.classList.remove('active');
            const href = li.querySelector('a')?.getAttribute('href');
            if (current && href === `#${current}`) {
                li.classList.add('active');
            }
        });

        // Update Hero Side Pagination Dots
        sliderDots.forEach((dot, index) => {
            dot.classList.toggle('active-dot', index === currentSectionIndex);
        });
    };

    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection();

    // Make side pagination dots and chevrons interactive
    sliderDots.forEach((dot, index) => {
        dot.style.cursor = 'pointer';
        dot.addEventListener('click', () => {
            const targetSelector = dot.getAttribute('data-target');
            const targetEl = targetSelector ? document.querySelector(targetSelector) : sections[index];
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    if (prevSectionBtn) {
        prevSectionBtn.style.cursor = 'pointer';
        prevSectionBtn.addEventListener('click', () => {
            const targetIndex = Math.max(0, currentSectionIndex - 1);
            sections[targetIndex]?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (nextSectionBtn) {
        nextSectionBtn.style.cursor = 'pointer';
        nextSectionBtn.addEventListener('click', () => {
            const targetIndex = Math.min(sections.length - 1, currentSectionIndex + 1);
            sections[targetIndex]?.scrollIntoView({ behavior: 'smooth' });
        });
    }


    // --- 4. Skill Bar Animation on Scroll ---
    const skillBars = document.querySelectorAll('.skill-progress');

    const animateSkills = () => {
        skillBars.forEach(bar => {
            const barPosition = bar.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (barPosition < screenPosition) {
                bar.style.opacity = '1';
            }
        });
    };

    window.addEventListener('scroll', animateSkills);
    animateSkills();


    // --- 5. Experience Carousel Logic ---
    const track = document.querySelector('.carousel-track');
    const slides = track ? Array.from(track.children) : [];
    const nextButton = document.querySelector('.next-btn');
    const prevButton = document.querySelector('.prev-btn');
    const dotsNav = document.querySelector('.carousel-nav');
    const dots = dotsNav ? Array.from(dotsNav.children) : [];

    if (track && slides.length > 0) {
        const setSlidePositions = () => {
            const slideWidth = slides[0].getBoundingClientRect().width;
            slides.forEach((slide, index) => {
                slide.style.left = slideWidth * index + 'px';
            });
            const currentSlide = track.querySelector('.current-slide') || slides[0];
            track.style.transform = 'translateX(-' + currentSlide.style.left + ')';
        };

        setSlidePositions();

        const moveToSlide = (currentSlide, targetSlide) => {
            if (!targetSlide) return;
            track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
            currentSlide.classList.remove('current-slide');
            targetSlide.classList.add('current-slide');
        };

        const updateDots = (currentDot, targetDot) => {
            if (!currentDot || !targetDot) return;
            currentDot.classList.remove('current-indicator');
            targetDot.classList.add('current-indicator');
        };

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                const currentSlide = track.querySelector('.current-slide');
                const nextSlide = currentSlide?.nextElementSibling;
                const currentDot = dotsNav?.querySelector('.current-indicator');
                const nextDot = currentDot?.nextElementSibling;

                if (nextSlide) {
                    moveToSlide(currentSlide, nextSlide);
                    updateDots(currentDot, nextDot);
                }
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                const currentSlide = track.querySelector('.current-slide');
                const prevSlide = currentSlide?.previousElementSibling;
                const currentDot = dotsNav?.querySelector('.current-indicator');
                const prevDot = currentDot?.previousElementSibling;

                if (prevSlide) {
                    moveToSlide(currentSlide, prevSlide);
                    updateDots(currentDot, prevDot);
                }
            });
        }

        if (dotsNav) {
            dotsNav.addEventListener('click', e => {
                const targetDot = e.target.closest('button');
                if (!targetDot) return;

                const currentSlide = track.querySelector('.current-slide');
                const currentDot = dotsNav.querySelector('.current-indicator');
                const targetIndex = dots.findIndex(dot => dot === targetDot);
                const targetSlide = slides[targetIndex];

                moveToSlide(currentSlide, targetSlide);
                updateDots(currentDot, targetDot);
            });
        }

        window.addEventListener('resize', setSlidePositions);
    }


    // --- 6. Projects Carousel Drag-to-Scroll ---
    const projectsTrack = document.getElementById('projects-track');
    let isDown = false;
    let hasDragged = false;
    let startX;
    let scrollLeft;

    if (projectsTrack) {
        projectsTrack.addEventListener('mousedown', (e) => {
            isDown = true;
            hasDragged = false;
            projectsTrack.style.cursor = 'grabbing';
            projectsTrack.style.scrollSnapType = 'none';
            startX = e.pageX - projectsTrack.offsetLeft;
            scrollLeft = projectsTrack.scrollLeft;
        });

        projectsTrack.addEventListener('mouseleave', () => {
            isDown = false;
            projectsTrack.style.cursor = 'grab';
            projectsTrack.style.scrollSnapType = 'x mandatory';
        });

        projectsTrack.addEventListener('mouseup', () => {
            isDown = false;
            projectsTrack.style.cursor = 'grab';
            projectsTrack.style.scrollSnapType = 'x mandatory';
        });

        projectsTrack.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - projectsTrack.offsetLeft;
            if (Math.abs(x - startX) > 5) {
                hasDragged = true;
            }
            const walk = (x - startX) * 2;
            projectsTrack.scrollLeft = scrollLeft - walk;
        });

        // Prevent accidental link navigation when dragging or clicking placeholder cards
        projectsTrack.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (hasDragged || card.classList.contains('no-link')) {
                    e.preventDefault();
                }
            });
        });
    }


    // --- 7. Testimonial Center Active Class & Dot Click Logic ---
    const testiTrack = document.getElementById('testi-track');
    const testiCards = document.querySelectorAll('.testi-card');
    const testiDots = document.querySelectorAll('.testi-dot');

    if (testiTrack && testiCards.length > 0) {
        const scrollToCard = (card, behavior = 'auto') => {
            const trackCenter = testiTrack.offsetWidth / 2;
            const cardCenter = card.offsetWidth / 2;
            testiTrack.scrollTo({
                left: card.offsetLeft - trackCenter + cardCenter,
                behavior
            });
        };

        // Center the first card initially after layout paints
        setTimeout(() => {
            scrollToCard(testiCards[0], 'auto');
            testiCards[0].classList.add('active-testi');
        }, 100);

        testiTrack.addEventListener('scroll', () => {
            let closestCard = null;
            let closestIndex = 0;
            let closestDistance = Infinity;
            const trackCenter = testiTrack.scrollLeft + (testiTrack.offsetWidth / 2);

            testiCards.forEach((card, index) => {
                const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
                const distance = Math.abs(trackCenter - cardCenter);

                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestCard = card;
                    closestIndex = index;
                }
            });

            testiDots.forEach((dot, index) => {
                dot.classList.toggle('active-dot', index === closestIndex);
            });

            testiCards.forEach(card => card.classList.remove('active-testi'));
            if (closestCard) closestCard.classList.add('active-testi');
        });

        // Clickable testimonial pagination dots
        testiDots.forEach((dot, index) => {
            dot.style.cursor = 'pointer';
            dot.addEventListener('click', () => {
                if (testiCards[index]) {
                    scrollToCard(testiCards[index], 'smooth');
                }
            });
        });
    }


    // --- 8. Random Number Counter Animation ---
    const counters = document.querySelectorAll('.random-counter');
    const statsSection = document.querySelector('.stats-container');
    let animationStarted = false;

    const animateNumbers = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 1000;
            const intervalTime = 30;
            let elapsed = 0;

            const interval = setInterval(() => {
                counter.innerText = Math.floor(Math.random() * 99) + 1;
                elapsed += intervalTime;

                if (elapsed >= duration) {
                    clearInterval(interval);
                    counter.innerText = target;
                }
            }, intervalTime);
        });
    };

    const checkStatsVisibility = () => {
        if (!statsSection || animationStarted) return;
        const sectionPos = statsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight;

        if (sectionPos < screenPos) {
            animationStarted = true;
            animateNumbers();
        }
    };

    window.addEventListener('scroll', checkStatsVisibility);
    checkStatsVisibility();


    // --- 9. Contact Form Logic ---
    const contactForm = document.getElementById('contact-form');
    const messageInput = document.getElementById('message');

    if (contactForm && messageInput) {
        messageInput.addEventListener('input', function () {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = 'SENT SUCCESSFULLY <i class="fas fa-check"></i>';
            submitBtn.style.backgroundColor = '#fff';

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = 'var(--accent-color)';
                submitBtn.disabled = false;
                contactForm.reset();
                messageInput.style.height = 'auto';
            }, 3000);
        });
    }
});