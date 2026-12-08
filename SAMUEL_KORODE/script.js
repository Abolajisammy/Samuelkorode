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

        navItems.forEach(li => {
            li.classList.remove('active');
            const href = li.querySelector('a')?.getAttribute('href');
            if (current && href === `#${current}`) {
                li.classList.add('active');
            }
        });

        sliderDots.forEach((dot, index) => {
            dot.classList.toggle('active-dot', index === currentSectionIndex);
        });
    };

    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection();

    sliderDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const targetSelector = dot.getAttribute('data-target');
            const targetEl = targetSelector ? document.querySelector(targetSelector) : sections[index];
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    if (prevSectionBtn) {
        prevSectionBtn.addEventListener('click', () => {
            const targetIndex = Math.max(0, currentSectionIndex - 1);
            sections[targetIndex]?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (nextSectionBtn) {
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
            const screenPosition = window.innerHeight / 1.15;

            if (barPosition < screenPosition) {
                bar.style.opacity = '1';
            }
        });
    };

    window.addEventListener('scroll', animateSkills);
    animateSkills();


    // --- 5. Experience Carousel Logic (Fixed) ---
    const track = document.querySelector('.carousel-track');
    const slides = track ? Array.from(track.children) : [];
    const nextButton = document.querySelector('.next-btn');
    const prevButton = document.querySelector('.prev-btn');
    const dotsNav = document.querySelector('.carousel-nav');
    const dots = dotsNav ? Array.from(dotsNav.children) : [];
    let currentExpIndex = 0;

    if (track && slides.length > 0) {
        const goToExpSlide = (index) => {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            currentExpIndex = index;

            track.style.transform = `translateX(-${currentExpIndex * 100}%)`;

            slides.forEach((slide, i) => {
                slide.classList.toggle('current-slide', i === currentExpIndex);
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle('current-indicator', i === currentExpIndex);
            });
        };

        goToExpSlide(0);

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                goToExpSlide(currentExpIndex + 1);
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                goToExpSlide(currentExpIndex - 1);
            });
        }

        if (dotsNav) {
            dotsNav.addEventListener('click', (e) => {
                const targetDot = e.target.closest('button');
                if (!targetDot) return;
                const targetIndex = dots.findIndex(dot => dot === targetDot);
                if (targetIndex !== -1) {
                    goToExpSlide(targetIndex);
                }
            });
        }

        let touchStartX = 0;
        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 40) {
                goToExpSlide(diff > 0 ? currentExpIndex + 1 : currentExpIndex - 1);
            }
        }, { passive: true });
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

        projectsTrack.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (hasDragged || card.classList.contains('no-link')) {
                    e.preventDefault();
                }
            });
        });
    }


    // --- 7. Testimonial Center Active Class Logic ---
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

        testiDots.forEach((dot, index) => {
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