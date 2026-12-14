
/* =========================================================
   RADEN PORTFOLIO — MAIN JAVASCRIPT
   Vanilla JavaScript
========================================================= */

(() => {
    "use strict";

    /* =========================
       01. PORTFOLIO DATA
    ========================= */

    const portfolioData = [
        {
            title: "Modern Landing Page",
            category: "programming",
            type: "website",
            image: "assets/flex/Cuplikan layar 2026-08-11 212831-dymasyogaf.webp",
            url: "https://penerbitutama.com/",
            description: "Landing page modern dengan responsive layout dan interactive UI."
        },
        {
            title: "Meta Ads Fanpage",
            category: "advertising",
            type: "image",
            image: "assets/flex/Cuplikan layar 2026-08-11 213021-dymasyogaf.webp",
            description: "Fanpage advertising dengan fokus pada kontrol audiens, komentar dan monitoring halaman."
        },
        {
            title: "Cinematic Portrait",
            category: "photography",
            type: "image",
            image: "assets/flex/potographer aesthetic-dymasyogaf.webp",
            description: "Portrait photography dengan cinematic visual treatment."
        },
        {
            title: "Creative Tech Project",
            category: "achievement",
            type: "image",
            image: "assets/flex/SERTIFIKAT JAVASCRIPT ASYAM-dymasyogaf.webp",
            description: "Sertifikat kepesertaan kursus online Cisco Networking Academy JavaScript Essentials 1 pada tanggal 20 Februari 2026."
        },
        {
            title: "Campaign Dashboard",
            category: "advertising",
            type: "image",
            image: "assets/flex/Cuplikan layar 2026-08-11 213455-dymasyogaf.webp",
            description: "Visual dashboard meta untuk monitoring performa campaign dan iklan."
        },
        {
            title: "Event Documentation",
            category: "photography",
            type: "image",
            image: "assets/flex/DSC01807 (2)-dymasyogaf.webp",
            description: "Dokumentasi event organisasi dengan pendekatan sosial."
        },
        {
            title: "Creative Tech Project",
            category: "achievement",
            type: "image",
            image: "assets/flex/SERTIFIKAT SOLOLEARN ASYAM (1).webp",
            description: "Sertifikat pelatihan online Web Development di SoloLearn pada tanggal 07 Maret 2026."
        },
        {
            title: "Creative Tech Project",
            category: "achievement",
            type: "image",
            image: "assets/flex/piag_Informatika - OPSI 2026 (1).webp",
            description: "Piagam penghargaan olimpiade online informatika dalam event OPSI yang diselenggarakan oleh FOSNAS dan BHM pada tahun 2026."
        },
        {
            title: "Typography Portrait",
            category: "photography",
            type: "image",
            image: "assets/flex/TYPOGRAFI 6 (1)-dymasyogaf.webp",
            description: "Portrait typografi dengan cinematic playable visual treatment."
        },
        {
            title: "Modern Website",
            category: "programming",
            type: "website",
            image: "assets/flex/Cuplikan layar 2026-09-03 134643-dymasyogaf.webp",
            url: "https://money-flow-rho-eight.vercel.app/",
            description: "Website money tracker yang berguna buat semua kalangan."
        }
    ];

    /* =========================
       02. ELEMENT REFERENCES
    ========================= */

    const portfolioGrid = document.getElementById("portfolioGrid");
    const filterButtons = document.querySelectorAll(".filter-btn");

    const navbar = document.getElementById("navbar");
    const menuButton = document.getElementById("menuButton");
    const mobileMenu = document.getElementById("mobileMenu");

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    const yearElement = document.getElementById("year");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* =========================
       03. HELPERS
    ========================= */

    const isDesktopPointer = () => {
        return window.matchMedia(
            "(hover: hover) and (pointer: fine) and (min-width: 1024px)"
        ).matches;
    };

    function closeMobileMenu() {
        if (!mobileMenu || !menuButton) return;

        mobileMenu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Buka menu");
    }

    function openMobileMenu() {
        if (!mobileMenu || !menuButton) return;

        mobileMenu.classList.add("open");
        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "Tutup menu");
    }

    function toggleMobileMenu() {
        if (!mobileMenu) return;

        const isOpen = mobileMenu.classList.contains("open");

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    /* =========================
       04. MOBILE MENU
    ========================= */

    if (menuButton && mobileMenu) {
        menuButton.setAttribute("aria-expanded", "false");

        menuButton.addEventListener("click", event => {
            event.stopPropagation();
            toggleMobileMenu();
        });

        mobileMenu.addEventListener("click", event => {
            const link = event.target.closest(".mobile-link");

            if (link) {
                closeMobileMenu();
            }
        });

        document.addEventListener("click", event => {
            const clickedInsideMenu = mobileMenu.contains(event.target);
            const clickedButton = menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedButton) {
                closeMobileMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth >= 768) {
                closeMobileMenu();
            }
        });
    }

    /* =========================
       05. NAVBAR ACTIVE STATE
    ========================= */

    const desktopLinks = document.querySelectorAll(
        "#navbar .nav-link"
    );

    const mobileLinks = document.querySelectorAll(
        "#mobileMenu .mobile-link"
    );

    function setActiveNavigation(hash) {
        [...desktopLinks, ...mobileLinks].forEach(link => {
            const active = link.getAttribute("href") === hash;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    [...desktopLinks, ...mobileLinks].forEach(link => {
        link.addEventListener("click", () => {
            setActiveNavigation(link.getAttribute("href"));
        });
    });

    const navigationSections = document.querySelectorAll(
        "#about, #skills, #experience, #services, #portfolio, #contact"
    );

    if ("IntersectionObserver" in window) {
        const navigationObserver = new IntersectionObserver(
            entries => {
                const visible = entries
                    .filter(entry => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visible.length) {
                    setActiveNavigation(`#${visible[0].target.id}`);
                }
            },
            {
                threshold: [0.2, 0.4, 0.6],
                rootMargin: "-15% 0px -55% 0px"
            }
        );

        navigationSections.forEach(section => {
            navigationObserver.observe(section);
        });
    }

    /* =========================
       06. NAVBAR SCROLL EFFECT
    ========================= */

    function updateNavbar() {
        if (!navbar) return;

        navbar.classList.toggle(
            "shadow-2xl",
            window.scrollY > 30
        );
    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();

    /* =========================
       07. SCROLL REVEAL
    ========================= */

    let revealObserver = null;

    function revealImmediately(element) {
        element.classList.add("active");
        element.classList.remove("reveal-pending");
    }

    function prepareRevealElements() {
        document.querySelectorAll(".reveal").forEach(element => {
            if (element.classList.contains("active")) return;

            const rect = element.getBoundingClientRect();

            if (rect.top < window.innerHeight * 0.9) {
                revealImmediately(element);
            } else {
                element.classList.add("reveal-pending");
            }
        });
    }

    function observeRevealElements() {
        const elements = document.querySelectorAll(
            ".reveal:not(.active)"
        );

        if (prefersReducedMotion.matches) {
            elements.forEach(revealImmediately);
            return;
        }

        if (!("IntersectionObserver" in window)) {
            elements.forEach(revealImmediately);
            return;
        }

        if (!revealObserver) {
            revealObserver = new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (!entry.isIntersecting) return;

                        revealImmediately(entry.target);
                        revealObserver.unobserve(entry.target);
                    });
                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );
        }

        prepareRevealElements();

        document.querySelectorAll(
            ".reveal.reveal-pending:not(.active)"
        ).forEach(element => {
            revealObserver.observe(element);
        });
    }

    observeRevealElements();

    /* =========================
       08. PORTFOLIO LIGHTBOX
    ========================= */

    let portfolioLightbox = null;
    let previousBodyOverflow = "";

    function createPortfolioLightbox() {
        if (portfolioLightbox) return;

        portfolioLightbox = document.createElement("div");
        portfolioLightbox.className = "portfolio-lightbox";

        portfolioLightbox.innerHTML = `
            <button
                type="button"
                class="lightbox-close"
                aria-label="Tutup preview"
            >×</button>

            <div class="lightbox-panel" role="dialog" aria-modal="true" aria-label="Preview portofolio">
                <img
                    class="lightbox-image"
                    src=""
                    alt=""
                >

                <div class="lightbox-caption">
                    <h3 class="font-bold text-lg"></h3>
                    <p class="text-sm mt-1"></p>

                    <p class="lightbox-hint mt-3">
                        Klik di luar gambar atau tekan ESC untuk menutup
                    </p>
                </div>
            </div>
        `;

        document.body.appendChild(portfolioLightbox);

        portfolioLightbox.querySelector(".lightbox-close")
            .addEventListener("click", closePortfolioLightbox);

        portfolioLightbox.addEventListener("click", event => {
            if (event.target === portfolioLightbox) {
                closePortfolioLightbox();
            }
        });
    }

    function openPortfolioLightbox(item) {
        createPortfolioLightbox();

        const image = portfolioLightbox.querySelector(".lightbox-image");
        const title = portfolioLightbox.querySelector(".lightbox-caption h3");
        const description = portfolioLightbox.querySelector(".lightbox-caption p");

        image.src = item.image;
        image.alt = item.title;

        title.textContent = item.title;
        description.textContent = item.description;

        previousBodyOverflow = document.body.style.overflow;

        portfolioLightbox.classList.add("open");
        document.body.style.overflow = "hidden";

        portfolioLightbox.querySelector(".lightbox-close").focus();
    }

    function closePortfolioLightbox() {
        if (!portfolioLightbox) return;

        portfolioLightbox.classList.remove("open");
        document.body.style.overflow = previousBodyOverflow;
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closePortfolioLightbox();
            closeMobileMenu();
        }
    });

    /* =========================
       09. PORTFOLIO ACTION
    ========================= */

    function handlePortfolioItem(item) {
        if (item.type === "website" && item.url) {
            window.open(
                item.url,
                "_blank",
                "noopener,noreferrer"
            );

            return;
        }

        openPortfolioLightbox(item);
    }

    /* =========================
       10. PORTFOLIO RENDER
    ========================= */

    function renderPortfolio(filter = "all") {
        if (!portfolioGrid) return;

        portfolioGrid.innerHTML = "";

        const filteredData = filter === "all"
            ? portfolioData
            : portfolioData.filter(item => item.category === filter);

        filteredData.forEach((item, index) => {
            const card = document.createElement("article");

            card.className =
                "portfolio-card group rounded-3xl reveal";

            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "button");

            const actionIcon = item.type === "website" ? "↗" : "⌕";

            const actionLabel = item.type === "website"
                ? "Buka website"
                : "Preview gambar";

            card.setAttribute(
                "aria-label",
                `${actionLabel}: ${item.title}`
            );

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.title;
            image.loading = "lazy";
            image.className = "portfolio-image w-full h-full object-cover";

            const imageWrapper = document.createElement("div");
            imageWrapper.className =
                "relative aspect-[4/3] overflow-hidden rounded-3xl";

            const overlay = document.createElement("div");
            overlay.className =
                "absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90";

            const content = document.createElement("div");
            content.className = "absolute inset-x-0 bottom-0 p-5";

            const topRow = document.createElement("div");
            topRow.className =
                "flex items-center justify-between gap-3";

            const textContent = document.createElement("div");

            const category = document.createElement("span");
            category.className =
                "text-[10px] uppercase tracking-widest text-[#00f5a0]";
            category.textContent = item.category;

            const title = document.createElement("h3");
            title.className = "font-bold mt-1";
            title.textContent = item.title;

            const description = document.createElement("p");
            description.className =
                "text-xs text-gray-400 mt-3 line-clamp-2";
            description.textContent = item.description;

            const actionButton = document.createElement("button");
            actionButton.type = "button";
            actionButton.className =
                "portfolio-action w-9 h-9 shrink-0 rounded-full bg-white/10 backdrop-blur flex items-center justify-center transition";
            actionButton.textContent = actionIcon;
            actionButton.setAttribute("aria-label", actionLabel);
            actionButton.title = actionLabel;

            textContent.append(category, title);
            topRow.append(textContent, actionButton);
            content.append(topRow, description);

            imageWrapper.append(image, overlay, content);
            card.appendChild(imageWrapper);

            portfolioGrid.appendChild(card);

            card.addEventListener("click", () => {
                handlePortfolioItem(item);
            });

            actionButton.addEventListener("click", event => {
                event.stopPropagation();
                handlePortfolioItem(item);
            });

            card.addEventListener("keydown", event => {
                if (event.target !== card) return;

                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    handlePortfolioItem(item);
                }
            });

            if (prefersReducedMotion.matches) {
                card.classList.add("active");
            } else {
                card.style.transitionDelay = `${index * 60}ms`;
            }
        });

        observeRevealElements();
    }

    renderPortfolio();

    /* =========================
       11. PORTFOLIO FILTER
    ========================= */

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter || "all";

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");
            renderPortfolio(filter);
        });
    });

    /* =========================
       12. CONTACT FORM
    ========================= */

    if (contactForm) {
        contactForm.addEventListener("submit", async event => {
            event.preventDefault();

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            if (!submitButton) return;

            const originalText = submitButton.textContent;

            submitButton.disabled = true;
            submitButton.textContent = "Mengirim...";

            if (formMessage) {
                formMessage.classList.remove("hidden");
                formMessage.textContent = "Mengirim pesan...";
            }

            try {
                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        Accept: "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error("Gagal mengirim pesan");
                }

                contactForm.reset();

                if (formMessage) {
                    formMessage.textContent =
                        "Pesan berhasil dikirim! ✓";
                }

                submitButton.textContent = "Terkirim ✓";

                window.setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }, 3000);

            } catch (error) {
                if (formMessage) {
                    formMessage.textContent =
                        "Gagal mengirim pesan. Coba lagi.";
                }

                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        });
    }

    /* =========================
       13. CURRENT YEAR
    ========================= */

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /* =========================
       14. LIVE META ADS CHART
    ========================= */

    const chartBars = [
        ...document.querySelectorAll(".chart-bar")
    ];

    if (chartBars.length) {
        let chartHeights = [30, 45, 35, 60, 70, 85, 100];

        chartBars.forEach((bar, index) => {
            bar.style.height = `${chartHeights[index] ?? 50}%`;
        });

        function randomBetween(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }

        function animateChart() {
            chartHeights = chartHeights.map(height => {
                return Math.max(
                    25,
                    Math.min(100, height + randomBetween(-10, 12))
                );
            });

            const highest = Math.max(...chartHeights);

            chartBars.forEach((bar, index) => {
                bar.style.height = `${chartHeights[index]}%`;
                bar.classList.toggle(
                    "active",
                    chartHeights[index] === highest
                );
            });
        }

        if (!prefersReducedMotion.matches) {
            window.setInterval(animateChart, 1800);
        }
    }

    
    
/* =========================================================
   15. GLOBAL CARD TILT + CURSOR LIGHT + CLICK PARTICLES
========================================================= */

/* ---------- SETTINGS ---------- */

const tiltSelector = [
    ".glass-card",
    ".service-card",
    ".portfolio-card",
    ".contact-card",
    ".code-card",
    ".roas-card"
].join(",");

const desktopPointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
);

const MAX_TILT = 7;
const TILT_SCALE = 1.012;
const HOVER_LIFT = -3;

let activeCard = null;
let pointerX = 0;
let pointerY = 0;
let animationFrame = null;
let cursorLight = null;


/* ---------- CURSOR LIGHT ---------- */

function createCursorLight() {
    if (cursorLight) return;

    cursorLight = document.createElement("div");
    cursorLight.className = "cursor-soft-light";
    cursorLight.setAttribute("aria-hidden", "true");

    document.body.appendChild(cursorLight);
}


/* ---------- RESET CARD ---------- */

function resetTilt(card) {
    if (!card) return;

    card.classList.remove("is-tilting");

    card.style.transform = "";

    card.style.removeProperty("--card-glow-x");
    card.style.removeProperty("--card-glow-y");
}


/* ---------- UPDATE EFFECTS ---------- */

function updateCursorEffects() {
    animationFrame = null;

    if (
        !desktopPointer.matches ||
        prefersReducedMotion.matches
    ) return;

    /* Cursor light mengikuti mouse */

    if (cursorLight) {
        cursorLight.style.transform = `
            translate3d(${pointerX}px, ${pointerY}px, 0)
            translate(-50%, -50%)
        `;
    }

    if (!activeCard) return;

    const rect = activeCard.getBoundingClientRect();

    if (!rect.width || !rect.height) {
        resetTilt(activeCard);
        activeCard = null;
        return;
    }

    const x = pointerX - rect.left;
    const y = pointerY - rect.top;

    const percentX = Math.max(
        -1,
        Math.min(1, (x / rect.width - 0.5) * 2)
    );

    const percentY = Math.max(
        -1,
        Math.min(1, (y / rect.height - 0.5) * 2)
    );

    const rotateY = percentX * MAX_TILT;
    const rotateX = percentY * -MAX_TILT;

    activeCard.classList.add("is-tilting");

    activeCard.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(${HOVER_LIFT}px)
        scale3d(${TILT_SCALE}, ${TILT_SCALE}, ${TILT_SCALE})
    `;

    activeCard.style.setProperty(
        "--card-glow-x",
        `${(x / rect.width) * 100}%`
    );

    activeCard.style.setProperty(
        "--card-glow-y",
        `${(y / rect.height) * 100}%`
    );
}


/* ---------- MOUSE MOVEMENT ---------- */

function handlePointerMove(event) {
    if (
        event.pointerType !== "mouse" ||
        !desktopPointer.matches ||
        prefersReducedMotion.matches
    ) return;

    pointerX = event.clientX;
    pointerY = event.clientY;

    if (cursorLight) {
        cursorLight.classList.add("active");
    }

    const target = event.target instanceof Element
        ? event.target
        : null;

    const targetCard = target?.closest(tiltSelector) || null;

    if (targetCard !== activeCard) {
        resetTilt(activeCard);
        activeCard = targetCard;
    }

    if (!animationFrame) {
        animationFrame = requestAnimationFrame(
            updateCursorEffects
        );
    }
}


/* ---------- LEAVE CARD / WINDOW ---------- */

function handlePointerOut(event) {
    if (!(event.target instanceof Element)) return;

    const card = event.target.closest(tiltSelector);

    if (!card) return;

    if (
        event.relatedTarget &&
        card.contains(event.relatedTarget)
    ) return;

    resetTilt(card);

    if (activeCard === card) {
        activeCard = null;
    }
}

function resetAllEffects() {
    resetTilt(activeCard);
    activeCard = null;

    if (cursorLight) {
        cursorLight.classList.remove("active");
    }
}


/* =========================================================
   16. SOFT CLICK PARTICLE BURST
========================================================= */

function createClickBurst(x, y) {
    if (prefersReducedMotion.matches) return;

    const burst = document.createElement("div");

    burst.setAttribute("aria-hidden", "true");

    burst.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 1px;
        height: 1px;
        pointer-events: none;
        z-index: 100000;
    `;

    document.body.appendChild(burst);

    const colors = [
        "#00f5a0",
        "#60a5fa",
        "#8b5cf6",
        "#a5f3fc"
    ];

    /* Lingkaran cahaya di titik klik */

    const ring = document.createElement("span");

    ring.style.cssText = `
        position: absolute;
        left: 0;
        top: 0;
        width: 16px;
        height: 16px;
        border: 1px solid rgba(0,245,160,.75);
        border-radius: 50%;
        box-shadow: 0 0 12px rgba(0,245,160,.3);
        transform: translate(-50%, -50%);
    `;

    burst.appendChild(ring);

    ring.animate(
        [
            {
                transform: "translate(-50%, -50%) scale(.2)",
                opacity: 0.9
            },
            {
                transform: "translate(-50%, -50%) scale(2.4)",
                opacity: 0
            }
        ],
        {
            duration: 520,
            easing: "cubic-bezier(.16,1,.3,1)",
            fill: "forwards"
        }
    );

    /* Partikel kecil yang menyebar */

    const particleCount = 9;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");

        const angle = (
            (Math.PI * 2) / particleCount
        ) * i + Math.random() * 0.3;

        const distance = 18 + Math.random() * 22;

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        const isStreak = i % 3 === 0;

        particle.style.cssText = `
            position: absolute;
            left: 0;
            top: 0;
            width: ${isStreak ? 2 : 3}px;
            height: ${isStreak ? 7 : 3}px;
            border-radius: 999px;
            background: ${color};
            box-shadow: 0 0 8px ${color};
        `;

        burst.appendChild(particle);

        particle.animate(
            [
                {
                    transform: `
                        translate(-50%, -50%)
                        translate(0, 0)
                        scale(.4)
                    `,
                    opacity: 0
                },
                {
                    transform: `
                        translate(-50%, -50%)
                        translate(${dx * 0.45}px, ${dy * 0.45}px)
                        scale(1)
                    `,
                    opacity: 1,
                    offset: 0.3
                },
                {
                    transform: `
                        translate(-50%, -50%)
                        translate(${dx}px, ${dy}px)
                        scale(.15)
                    `,
                    opacity: 0
                }
            ],
            {
                duration: 560 + Math.random() * 180,
                delay: i * 8,
                easing: "cubic-bezier(.16,1,.3,1)",
                fill: "forwards"
            }
        );
    }

    window.setTimeout(() => {
        burst.remove();
    }, 850);
}


/* ---------- CLICK LISTENER ---------- */

function handleMouseClick(event) {
    if (
        event.pointerType !== "mouse" ||
        event.button !== 0
    ) return;

    createClickBurst(
        event.clientX,
        event.clientY
    );
}


/* =========================================================
   17. INITIALIZATION
========================================================= */

function initializeInteractionEffects() {
    if (
        desktopPointer.matches &&
        !prefersReducedMotion.matches
    ) {
        createCursorLight();
    }
}

initializeInteractionEffects();

document.addEventListener(
    "pointermove",
    handlePointerMove,
    { passive: true }
);

document.addEventListener(
    "pointerout",
    handlePointerOut
);

document.addEventListener(
    "pointerdown",
    handleMouseClick,
    { passive: true }
);

document.documentElement.addEventListener(
    "pointerleave",
    resetAllEffects
);

window.addEventListener(
    "blur",
    resetAllEffects
);


/* ---------- DEVICE CHANGE ---------- */

desktopPointer.addEventListener?.("change", () => {
    resetAllEffects();
    initializeInteractionEffects();
});


/* ---------- REDUCED MOTION ---------- */

prefersReducedMotion.addEventListener?.("change", event => {
    if (event.matches) {
        resetAllEffects();

        document.querySelectorAll(".reveal").forEach(
            revealImmediately
        );
    } else {
        initializeInteractionEffects();
    }
});

})();
