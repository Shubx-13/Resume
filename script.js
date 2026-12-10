// This target is set to the beginning of 24 April 2027 in Indian Standard Time.
const ipmatTarget = new Date("2027-04-24T00:00:00+05:30");

// This finds the visual timer in the footer.
const countdownElement = document.querySelector("#ipmat-countdown");

// This updates the timer once every second using the current time.
function updateCountdown() {
    const remainingTime = ipmatTarget.getTime() - new Date().getTime();

    // This replaces the timer with a completed message after the target date.
    if (remainingTime <= 0) {
        countdownElement.textContent = "IPMAT 2027 is here.";
        return;
    }

    // This converts the remaining milliseconds into clear time units.
    const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor((remainingTime / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((remainingTime / (1000 * 60)) % 60);
    const seconds = Math.floor((remainingTime / 1000) % 60);

    // This writes the live countdown in the footer.
    countdownElement.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

// This draws the first countdown immediately instead of waiting one second.
updateCountdown();

// This keeps the countdown running every second.
setInterval(updateCountdown, 1000);

// This collects the navigation links that point to a section on this page.
const navigationLinks = document.querySelectorAll(".site-nav a[href^='#']");

// This collects the sections that can activate a navigation link while scrolling.
const observedSections = document.querySelectorAll("#story, #strengths, #work, #experience, #experiments, #path, #philosophy, #contact, #manifesto");

// This updates navigation colour so visitors know where they are on the page.
function setActiveNavigation(sectionId) {
    navigationLinks.forEach((link) => {
        const isCurrentSection = link.getAttribute("href") === `#${sectionId}`;
        link.classList.toggle("is-active", isCurrentSection);
    });
}

// This watches each section and highlights its navigation link when it enters view.
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            setActiveNavigation(entry.target.id);
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
});

// This starts observing every section that appears in the navigation.
observedSections.forEach((section) => sectionObserver.observe(section));

// This checks the scroll position whenever the visitor moves through the page.
const siteHeader = document.querySelector(".site-header");
let lastCompactScrollY = Math.max(0, window.scrollY);
let compactScrollDir = 0;
let compactDirOriginY = Math.max(0, window.scrollY);
let headerRevealLockUntil = 0;

function updateNavigationPosition() {
    const isDesktop = window.innerWidth >= 1101;
    siteHeader.classList.toggle("nav-sidebar", isDesktop && window.scrollY > 260);

    if (isDesktop) {
        siteHeader.classList.remove("is-header-hidden");
        lastCompactScrollY = Math.max(0, window.scrollY);
        compactDirOriginY = lastCompactScrollY;
        compactScrollDir = 0;
        return;
    }

    const currentY = Math.max(0, window.scrollY);
    const step = currentY - lastCompactScrollY;

    if (currentY <= 40) {
        headerRevealLockUntil = 0;
        siteHeader.classList.remove("is-header-hidden");
        lastCompactScrollY = currentY;
        compactDirOriginY = currentY;
        compactScrollDir = 0;
        return;
    }

    if (step > 0) {
        if (compactScrollDir !== 1) {
            compactScrollDir = 1;
            compactDirOriginY = lastCompactScrollY;
        }
        const totalDown = currentY - compactDirOriginY;
        if (performance.now() < headerRevealLockUntil && totalDown <= 24) {
            lastCompactScrollY = currentY;
            return;
        }
        if (totalDown >= 6 && currentY > 54) {
            headerRevealLockUntil = 0;
            siteHeader.classList.add("is-header-hidden");
        }
    } else if (step < 0) {
        if (compactScrollDir !== -1) {
            compactScrollDir = -1;
            compactDirOriginY = lastCompactScrollY;
        }
        const totalUp = compactDirOriginY - currentY;
        if (totalUp >= 3) {
            siteHeader.classList.remove("is-header-hidden");
        }
    }

    lastCompactScrollY = currentY;
}

// This sets the correct navigation position on the first page load.
updateNavigationPosition();

// This keeps the navigation position in sync with scrolling.
window.addEventListener("scroll", updateNavigationPosition, { passive: true });

// This keeps mobile reveals snappy while leaving desktop reveal thresholds untouched.
const isCompactViewport = window.innerWidth <= 1100;

// This collects sections and the footer for the blur-to-clear entry effect.
const revealTargets = document.querySelectorAll("main section:not(.hero-section)");

// This adds the hidden state before a target enters the visitor's view.
revealTargets.forEach((target) => target.classList.add("reveal-on-scroll"));

// This reveals each target once it reaches the reading area of the viewport.
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
        }
    });
}, isCompactViewport ? {
    rootMargin: "0px 0px -2% 0px",
    threshold: 0.01
} : {
    rootMargin: "0px 0px -12% 0px",
    threshold: 0.12
});

// This starts watching every section selected for the reveal effect.
revealTargets.forEach((target) => revealObserver.observe(target));

// This collects cards and content groups that should also sharpen into view.
const detailRevealTargets = document.querySelectorAll(
    ".achievement-card, .strength-item, .project-content, .experience-item, .stall-flip, .experiment-list > .experiment-item, .path-item, .philosophy-layout, .manifesto-layout, .contact-section"
);

// This adds the same blurred-to-clear treatment to the smaller visual units.
detailRevealTargets.forEach((target) => target.classList.add("reveal-unit"));

// This reveals cards and smaller content groups once they reach the viewport.
const detailRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            detailRevealObserver.unobserve(entry.target);
        }
    });
}, isCompactViewport ? {
    rootMargin: "0px 0px -2% 0px",
    threshold: 0.01
} : {
    rootMargin: "0px 0px -8% 0px",
    threshold: 0.1
});

// This starts the smaller blur-to-clear reveals.
detailRevealTargets.forEach((target) => detailRevealObserver.observe(target));

function revealVisibleOnCompact() {
    if (window.innerWidth > 1100) return;
    const vh = window.innerHeight;
    document.querySelectorAll(".reveal-on-scroll:not(.is-revealed), .reveal-unit:not(.is-revealed)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.98 && rect.bottom > 0) {
            el.classList.add("is-revealed");
        }
    });
}

function revealSectionAndChildren(sectionEl) {
    if (!sectionEl) return;
    sectionEl.classList.add("is-revealed");
    sectionEl.querySelectorAll(".reveal-unit").forEach((unit) => unit.classList.add("is-revealed"));
}

// This finds the reversible Class 9 to Class 11 cotton-candy story.
const stallFlip = document.querySelector(".stall-flip");

// This stores whether the card is currently being manually explored by click.
let stallManualMode = false;
let lastMouseAutoFlipAt = 0;

// This keeps the state and accessibility label in sync on both sides of the card.
function setStallFace(showRelaunch) {
    stallFlip.classList.toggle("is-flipped", showRelaunch);
    stallFlip.setAttribute("aria-pressed", String(showRelaunch));
}

// This previews the Class 11 relaunch only on desktop mouse hover (never on <= 1100px or touch).
stallFlip.addEventListener("pointerenter", (event) => {
    if (window.innerWidth <= 1100 || event.pointerType !== "mouse" || window.matchMedia("(hover: none), (pointer: coarse)").matches) {
        return;
    }
    if (!stallManualMode) {
        lastMouseAutoFlipAt = performance.now();
        setStallFace(true);
    }
});

// This restores the Class 9 first version when a desktop mouse pointer leaves.
stallFlip.addEventListener("pointerleave", (event) => {
    if (window.innerWidth <= 1100 || event.pointerType !== "mouse" || window.matchMedia("(hover: none), (pointer: coarse)").matches) {
        return;
    }
    stallManualMode = false;
    setStallFace(false);
});

// This switches from automatic hover to manual toggling for the current visit.
function toggleStallManually() {
    if (window.innerWidth > 1100 && performance.now() - lastMouseAutoFlipAt < 650) {
        stallManualMode = true;
        setStallFace(true);
        return;
    }
    stallManualMode = true;
    setStallFace(!stallFlip.classList.contains("is-flipped"));
}

// This lets a mouse or touch visitor take manual control of the flip.
stallFlip.addEventListener("click", toggleStallManually);

// This gives keyboard visitors the same manual story control.
stallFlip.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleStallManually();
    }
});

// This stores the personal manifesto one line at a time before typing begins.
const manifestoLines = Array.from(document.querySelectorAll(".manifesto p"));
let manifestoHasStarted = false;

// This types the manifesto with its original line breaks and pacing intact.
function typeManifestoLine(lineIndex) {
    if (lineIndex >= manifestoLines.length) {
        return;
    }

    const line = manifestoLines[lineIndex];
    const fullText = line.dataset.fullText;
    let characterIndex = 0;
    line.classList.add("is-typing");

    const typingInterval = window.setInterval(() => {
        line.textContent += fullText.charAt(characterIndex);
        characterIndex += 1;

        if (characterIndex >= fullText.length) {
            window.clearInterval(typingInterval);
            line.classList.remove("is-typing");
            window.setTimeout(() => typeManifestoLine(lineIndex + 1), 350);
        }
    }, 19);
}

// This starts the manifesto typing cleanly if not already triggered.
function startManifestoTyping() {
    if (manifestoHasStarted || !manifestoLines.length) return;
    manifestoHasStarted = true;
    manifestoLines.forEach((line) => {
        line.dataset.fullText = line.textContent.trim();
        line.textContent = "";
    });
    typeManifestoLine(0);
    if (manifesto) manifestoObserver.unobserve(manifesto);
}

// This waits until the note's actual text has reached the visitor's reading area.
const manifestoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting && !manifestoHasStarted) {
            startManifestoTyping();
        }
    });
}, {
    rootMargin: "0px 0px -45% 0px",
    threshold: 0
});

// This starts watching the manifesto only when it exists on the page.
const manifesto = document.querySelector(".manifesto");
if (manifesto) {
    manifestoObserver.observe(manifesto);
}

// This keeps the Class 9 & Class 11 flip card sized cleanly to both faces on <= 1100px screens.
function syncStallFlipHeight() {
    if (!stallFlip) return;
    const inner = stallFlip.querySelector(".stall-flip-inner");
    const faces = Array.from(stallFlip.querySelectorAll(".flip-face"));
    if (!inner || !faces.length) return;

    if (window.innerWidth > 1100) {
        stallFlip.style.minHeight = "";
        inner.style.minHeight = "";
        faces.forEach((face) => { face.style.minHeight = ""; });
        return;
    }

    stallFlip.style.minHeight = "";
    inner.style.minHeight = "";
    faces.forEach((face) => {
        face.style.minHeight = "0";
        face.style.height = "auto";
        face.style.bottom = "auto";
    });

    const maxFaceHeight = Math.ceil(Math.max(...faces.map((face) => face.scrollHeight)));
    faces.forEach((face) => {
        face.style.height = "";
        face.style.bottom = "";
        face.style.minHeight = `${maxFaceHeight}px`;
    });
    stallFlip.style.minHeight = `${maxFaceHeight}px`;
    inner.style.minHeight = `${maxFaceHeight}px`;
}

syncStallFlipHeight();
window.addEventListener("load", syncStallFlipHeight);
window.addEventListener("resize", () => {
    syncStallFlipHeight();
    revealVisibleOnCompact();
}, { passive: true });
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncStallFlipHeight);
}

// This wires reliable tap-to-open and tap-to-close behavior for the IPMAT countdown tooltip on touch devices.
const countdownWrap = document.querySelector(".countdown-wrap");
if (countdownWrap) {
    countdownWrap.addEventListener("click", (event) => {
        const isTouchMode = window.matchMedia("(hover: none), (pointer: coarse)").matches || window.innerWidth <= 1100;
        if (!isTouchMode) return;
        event.stopPropagation();
        countdownWrap.classList.toggle("is-tooltip-open");
    });

    document.addEventListener("click", (event) => {
        if (!countdownWrap.contains(event.target)) {
            countdownWrap.classList.remove("is-tooltip-open");
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            countdownWrap.classList.remove("is-tooltip-open");
        }
    });
}

// This saves exact scroll position before opening a certificate and restores it silently (zero URL clutter).
const CERT_RETURN_KEY = "shubham_cert_return_v1";

document.querySelectorAll('a[href*="certificate-viewer.html"]').forEach((link) => {
    link.addEventListener("click", () => {
        const currentY = Math.round(window.scrollY);
        const ownerSection = link.closest("section[id]");
        const sectionId = ownerSection ? ownerSection.id : "";
        const payload = {
            section: sectionId,
            y: currentY,
            pendingReturn: false,
            ts: Date.now()
        };
        try {
            localStorage.setItem(CERT_RETURN_KEY, JSON.stringify(payload));
        } catch {
            /* ignore storage unavailability */
        }
    });
});

(function restoreCertificateReturnScroll() {
    let targetY = NaN;
    let fallbackSection = "";

    try {
        const saved = JSON.parse(localStorage.getItem(CERT_RETURN_KEY) || "null");
        if (saved && saved.pendingReturn && (Date.now() - Number(saved.ts || 0) < 30 * 60 * 1000)) {
            if (Number.isFinite(Number(saved.y))) targetY = Number(saved.y);
            if (saved.section) fallbackSection = saved.section;
            saved.pendingReturn = false;
            localStorage.setItem(CERT_RETURN_KEY, JSON.stringify(saved));
        }
    } catch {
        /* ignore */
    }

    if (!Number.isFinite(targetY) && typeof window.name === "string" && window.name.startsWith("RESUME_CERT_RETURN:")) {
        try {
            const parsed = JSON.parse(window.name.slice("RESUME_CERT_RETURN:".length));
            if (parsed && parsed.pendingReturn) {
                if (Number.isFinite(Number(parsed.y))) targetY = Number(parsed.y);
                if (parsed.section) fallbackSection = parsed.section;
            }
            window.name = "";
        } catch {
            /* ignore */
        }
    }

    const revealThroughScroll = (scrollTargetY) => {
        const cutoff = scrollTargetY + window.innerHeight;
        document.querySelectorAll(".reveal-on-scroll, .reveal-unit").forEach((el) => {
            const top = el.getBoundingClientRect().top + window.scrollY;
            if (top <= cutoff) {
                el.classList.add("is-revealed");
            }
        });
        if (manifesto && manifesto.getBoundingClientRect().top + window.scrollY <= cutoff) {
            startManifestoTyping();
        }
    };

    if (Number.isFinite(targetY) && targetY >= 0) {
        const prevBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";
        syncStallFlipHeight();
        window.scrollTo(0, targetY);
        revealThroughScroll(targetY);
        updateNavigationPosition();

        window.requestAnimationFrame(() => {
            window.scrollTo(0, targetY);
            revealThroughScroll(targetY);
            updateNavigationPosition();
            document.documentElement.style.scrollBehavior = prevBehavior;
        });
    } else if (fallbackSection) {
        const targetEl = document.getElementById(fallbackSection);
        if (targetEl) {
            revealSectionAndChildren(targetEl);
            targetEl.scrollIntoView({ behavior: "auto" });
        }
    }
}());

// This builds the 10-item sliding Apple Liquid Glass bottom dock for screens <= 1100px.
(function initMobileLiquidDock() {
    const DOCK_ITEMS = [
        {
            id: "top",
            label: "me",
            href: "#top",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c1.1-3.8 3.7-5.8 7-5.8s5.9 2 7 5.8"/></svg>'
        },
        {
            id: "story",
            label: "story",
            href: "#story",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
        },
        {
            id: "strengths",
            label: "skills",
            href: "#strengths",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/></svg>'
        },
        {
            id: "work",
            label: "work",
            href: "#work",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>'
        },
        {
            id: "experience",
            label: "exp",
            href: "#experience",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>'
        },
        {
            id: "experiments",
            label: "trials",
            href: "#experiments",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v5.4l-4.7 8.1A2 2 0 0 0 7 19.5h10a2 2 0 0 0 1.7-3L14 8.4V3"/></svg>'
        },
        {
            id: "path",
            label: "path",
            href: "#path",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M6 15.5V12a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V8.5"/></svg>'
        },
        {
            id: "philosophy",
            label: "mind",
            href: "#philosophy",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.18 8a4 4 0 1 1 0 8c-2.82 0-4.95-2.67-6.18-4-1.23 1.33-3.36 4-6.18 4a4 4 0 1 1 0-8c2.82 0 4.95 2.67 6.18 4 1.23-1.33 3.36-4 6.18-4z"/></svg>'
        },
        {
            id: "contact",
            label: "contact",
            href: "#contact",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
        },
        {
            id: "manifesto",
            label: "a note",
            href: "#manifesto",
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>'
        }
    ];

    const dock = document.createElement("nav");
    dock.id = "mobile-bottom-dock";
    dock.className = "mobile-bottom-dock";
    dock.setAttribute("aria-label", "Quick section navigation");

    const track = document.createElement("div");
    track.className = "mob-dock-track";

    const lens = document.createElement("div");
    lens.className = "mob-dock-lens";
    lens.setAttribute("aria-hidden", "true");
    track.appendChild(lens);

    DOCK_ITEMS.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mob-dock-item";
        btn.draggable = false;
        btn.dataset.dockTarget = item.id;
        btn.setAttribute("aria-label", `Jump to ${item.label}`);
        btn.innerHTML = `${item.icon}<span>${item.label}</span>`;
        track.appendChild(btn);
    });

    const preventNativePopup = (event) => {
        event.preventDefault();
        event.stopPropagation();
    };
    dock.addEventListener("contextmenu", preventNativePopup);
    dock.addEventListener("dragstart", preventNativePopup);
    dock.addEventListener("selectstart", preventNativePopup);

    document.addEventListener("contextmenu", (event) => {
        if (window.innerWidth > 1100) return;
        if (event.target.closest("#mobile-bottom-dock, img, .hero-photo-link, .contact-photo-link, .manifesto-photo-link, .foundation-image-link, .revision-preview")) {
            event.preventDefault();
        }
    });

    dock.appendChild(track);
    document.body.appendChild(dock);

    const tabs = Array.from(track.querySelectorAll(".mob-dock-item"));
    const sectionTargets = DOCK_ITEMS
        .filter((item) => item.id !== "top")
        .map((item) => ({ id: item.id, el: document.getElementById(item.id) }))
        .filter((item) => item.el);

    let activeId = "top";
    let manualNavLockUntil = 0;
    let isSwipingTrack = false;
    let swipeReleaseTimer = 0;
    let suppressDockClickUntil = 0;
    let glideTimer = 0;
    let dragState = null;
    let autoPanRaf = 0;
    let scrollSpyRaf = 0;

    function getDockContentWidth() {
        const lastTab = tabs[tabs.length - 1];
        return lastTab ? (lastTab.offsetLeft + lastTab.offsetWidth) : track.clientWidth;
    }

    function updateDockScrollMask() {
        dock.classList.toggle("is-scrollable", getDockContentWidth() > track.clientWidth + 4);
    }

    function setLensRect(leftPx, widthPx, opts = {}) {
        if (window.innerWidth > 1100) return;
        if (opts.instant) lens.classList.add("is-instant");
        else lens.classList.remove("is-instant");

        lens.style.width = `${Math.max(46, widthPx).toFixed(1)}px`;
        lens.style.setProperty("--lens-x", `${leftPx.toFixed(1)}px`);
        if (opts.sx != null && opts.sy != null) {
            lens.style.setProperty("--lens-sx", String(opts.sx));
            lens.style.setProperty("--lens-sy", String(opts.sy));
        } else {
            lens.style.removeProperty("--lens-sx");
            lens.style.removeProperty("--lens-sy");
        }
        if (!lens.classList.contains("is-ready")) {
            lens.classList.add("is-ready");
        }
        if (opts.instant) {
            void lens.offsetWidth;
            lens.classList.remove("is-instant");
        }
    }

    function positionLensToTab(tabEl, opts = {}) {
        if (!tabEl || window.innerWidth > 1100) return;
        const w = tabEl.offsetWidth;
        if (!w) return;
        const x = tabEl.offsetLeft;
        if (opts.pulseGlide) {
            dock.classList.add("is-gliding");
            window.clearTimeout(glideTimer);
            glideTimer = window.setTimeout(() => dock.classList.remove("is-gliding"), 240);
        }
        setLensRect(x, w, opts);
    }

    function centerTabInTrack(tabEl, instant = false) {
        if (!tabEl || isSwipingTrack || (dragState && dragState.scrubbing) || window.innerWidth > 1100) return;
        const maxScroll = Math.max(0, getDockContentWidth() - track.clientWidth);
        if (maxScroll <= 2) return;
        const desired = tabEl.offsetLeft - (track.clientWidth - tabEl.offsetWidth) / 2;
        const clamped = Math.max(0, Math.min(maxScroll, desired));
        try {
            track.scrollTo({ left: clamped, behavior: instant ? "auto" : "smooth" });
        } catch {
            track.scrollLeft = clamped;
        }
    }

    function findNearestTabByClientX(clientX) {
        let bestTab = tabs[0];
        let bestDist = Infinity;
        for (const tab of tabs) {
            const r = tab.getBoundingClientRect();
            const dist = Math.abs(clientX - (r.left + r.width / 2));
            if (dist < bestDist) {
                bestDist = dist;
                bestTab = tab;
            }
        }
        return bestTab;
    }

    function setActiveDockTab(nextId, opts = {}) {
        const nextTab = tabs.find((t) => t.dataset.dockTarget === nextId) || tabs[0];
        if (!nextTab) return;
        const prevIdx = tabs.findIndex((t) => t.dataset.dockTarget === activeId);
        const nextIdx = tabs.indexOf(nextTab);
        const changed = activeId !== nextId;
        activeId = nextId;

        tabs.forEach((t) => t.classList.toggle("is-active", t === nextTab));
        positionLensToTab(nextTab, {
            instant: Boolean(opts.instant),
            pulseGlide: !opts.instant && changed && Math.abs(nextIdx - prevIdx) >= 1
        });
        if (opts.center !== false && (changed || opts.forceCenter)) {
            centerTabInTrack(nextTab, Boolean(opts.instant));
        }
    }

    function activateDockSection(targetId) {
        if (!targetId) return;
        manualNavLockUntil = performance.now() + 850;
        isSwipingTrack = false;
        setActiveDockTab(targetId, { instant: false, forceCenter: true });

        if (targetId === "top") {
            headerRevealLockUntil = performance.now() + 500;
            siteHeader.classList.remove("is-header-hidden");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        const sectionEl = document.getElementById(targetId);
        if (!sectionEl) return;
        revealSectionAndChildren(sectionEl);
        if (targetId === "manifesto") {
            startManifestoTyping();
        }
        const topOffset = Math.max(0, sectionEl.getBoundingClientRect().top + window.scrollY - 22);
        window.scrollTo({ top: topOffset, behavior: "smooth" });
    }

    function computeCurrentSectionId() {
        const scrollY = window.scrollY;
        if (scrollY < 130) return "top";
        if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 64) {
            return "manifesto";
        }
        const focusLine = scrollY + window.innerHeight * 0.34;
        let current = "top";
        for (const item of sectionTargets) {
            if (item.el.offsetTop <= focusLine) {
                current = item.id;
            }
        }
        return current;
    }

    function syncDockWithScroll(instant = false) {
        if (window.innerWidth > 1100 || (dragState && dragState.scrubbing)) return;
        updateDockScrollMask();
        if (performance.now() < manualNavLockUntil && !instant) return;
        const targetId = computeCurrentSectionId();
        setActiveDockTab(targetId, { instant, center: true });
    }

    function updateScrubLens(clientX, stretchAmount = 0) {
        if (!dragState) return;
        const trackRect = track.getBoundingClientRect();
        const clampedClientX = Math.max(trackRect.left, Math.min(trackRect.right, clientX));
        const nearest = findNearestTabByClientX(clampedClientX);
        const sampleW = (nearest && nearest.offsetWidth) || 62;
        const contentW = getDockContentWidth();
        const maxLeft = Math.max(0, contentW - sampleW);
        const rawLeft = (clampedClientX - trackRect.left) + track.scrollLeft - sampleW / 2;
        const clampedLeft = Math.max(0, Math.min(maxLeft, rawLeft));

        setLensRect(clampedLeft, sampleW, {
            instant: false,
            sx: Number((1 + stretchAmount).toFixed(3)),
            sy: Number((1 - stretchAmount * 0.35).toFixed(3))
        });

        if (nearest && nearest !== dragState.hoveredTab) {
            dragState.hoveredTab = nearest;
            try {
                if (navigator.vibrate) navigator.vibrate(5);
            } catch {
                /* ignore haptics error */
            }
        }
        tabs.forEach((t) => t.classList.toggle("is-lens-over", t === dragState.hoveredTab));
    }

    function stopAutoPan() {
        if (autoPanRaf) {
            window.cancelAnimationFrame(autoPanRaf);
            autoPanRaf = 0;
        }
    }

    function runAutoPan(now) {
        autoPanRaf = 0;
        if (!dragState || !dragState.scrubbing) return;
        const dt = Math.min(0.05, Math.max(0.004, (now - dragState.lastPanTime) / 1000));
        dragState.lastPanTime = now;

        const trackRect = track.getBoundingClientRect();
        const maxScroll = Math.max(0, getDockContentWidth() - track.clientWidth);
        let edgeTargetVel = 0;

        if (maxScroll > 2) {
            const relX = Math.max(0, Math.min(trackRect.width, dragState.lastX - trackRect.left));
            const edgeZone = Math.min(110, trackRect.width * 0.32);
            const extremeZone = 34;
            const netDisp = dragState.lastX - dragState.scrubStartX;

            if (relX < edgeZone && track.scrollLeft > 0 && (netDisp < -72 || relX < extremeZone)) {
                const p = 1 - Math.min(1, relX / edgeZone);
                const speedBoost = Math.min(680, Math.abs(Math.min(0, dragState.emaVx)) * 340);
                const vMax = 960 + speedBoost;
                edgeTargetVel = -vMax * (p * p);
            } else if (relX > trackRect.width - edgeZone && track.scrollLeft < maxScroll && (netDisp > 72 || relX > trackRect.width - extremeZone)) {
                const distFromRight = trackRect.width - relX;
                const p = 1 - Math.min(1, distFromRight / edgeZone);
                const speedBoost = Math.min(680, Math.max(0, dragState.emaVx) * 340);
                const vMax = 960 + speedBoost;
                edgeTargetVel = vMax * (p * p);
            }

            // Decay spontaneous velocity boost smoothly when finger slows/stops (UIScrollView style)
            if (Math.abs(dragState.flingBoost) > 1) {
                dragState.flingBoost *= Math.pow(0.045, dt);
            } else {
                dragState.flingBoost = 0;
            }

            const totalTarget = edgeTargetVel + dragState.flingBoost;
            const beta = 15;
            dragState.panVel += (totalTarget - dragState.panVel) * (1 - Math.exp(-beta * dt));
            if (Math.abs(totalTarget) < 1 && Math.abs(dragState.panVel) < 4) {
                dragState.panVel = 0;
            }

            if (dragState.panVel !== 0) {
                const prevScroll = track.scrollLeft;
                track.scrollLeft = Math.max(0, Math.min(maxScroll, prevScroll + dragState.panVel * dt));
                if (track.scrollLeft !== prevScroll) {
                    const stretch = Math.min(0.12, Math.abs(dragState.panVel) / 7000);
                    updateScrubLens(dragState.lastX, stretch);
                }
            }
        }
        autoPanRaf = window.requestAnimationFrame(runAutoPan);
    }

    function beginScrubMode(clientX) {
        if (!dragState || dragState.scrubbing) return;
        const now = performance.now();
        dragState.scrubbing = true;
        dragState.scrubStartX = clientX;
        dragState.lastMoveTime = now;
        dragState.lastPanTime = now;
        dragState.emaVx = 0;
        dragState.panVel = 0;
        dragState.flingBoost = 0;
        isSwipingTrack = false;
        try {
            track.setPointerCapture(dragState.pointerId);
        } catch {
            /* ignore pointer capture limitations */
        }
        dock.classList.add("is-scrubbing", "is-lifted");
        tabs.forEach((t) => t.classList.remove("is-pressing"));
        try {
            if (navigator.vibrate) navigator.vibrate(8);
        } catch {
            /* ignore haptics error */
        }
        updateScrubLens(clientX, 0);
        if (!autoPanRaf) autoPanRaf = window.requestAnimationFrame(runAutoPan);
    }

    track.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if (window.innerWidth > 1100) return;
        const startTab = event.target.closest(".mob-dock-item") || findNearestTabByClientX(event.clientX);
        if (!startTab) return;

        dock.classList.add("is-lifted");
        startTab.classList.add("is-pressing");

        const now = performance.now();
        const startedOnActive = startTab.classList.contains("is-active");
        const holdDelay = startedOnActive ? 65 : 135;
        const holdTimer = window.setTimeout(() => {
            if (!dragState || dragState.pointerId !== event.pointerId || dragState.swipedTrack) return;
            beginScrubMode(dragState.lastX);
        }, holdDelay);

        dragState = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            lastX: event.clientX,
            scrubStartX: event.clientX,
            lastMoveTime: now,
            lastPanTime: now,
            emaVx: 0,
            panVel: 0,
            flingBoost: 0,
            moved: false,
            swipedTrack: false,
            scrubbing: false,
            startedOnActive,
            startTab,
            hoveredTab: startTab,
            holdTimer
        };
    });

    window.addEventListener("pointermove", (event) => {
        if (!dragState || event.pointerId !== dragState.pointerId) return;
        const dx = event.clientX - dragState.startX;
        const dy = event.clientY - dragState.startY;
        const dist = Math.hypot(dx, dy);

        if (!dragState.moved && dist > 6) {
            dragState.moved = true;
            if (!dragState.scrubbing) {
                if (dragState.startedOnActive) {
                    window.clearTimeout(dragState.holdTimer);
                    beginScrubMode(event.clientX);
                } else {
                    dragState.swipedTrack = true;
                    isSwipingTrack = true;
                    window.clearTimeout(dragState.holdTimer);
                    dock.classList.remove("is-lifted");
                    tabs.forEach((t) => t.classList.remove("is-pressing"));
                }
            }
        }

        if (!dragState.scrubbing) {
            dragState.lastX = event.clientX;
            dragState.lastMoveTime = performance.now();
            return;
        }

        if (event.cancelable) event.preventDefault();
        const now = performance.now();
        const dtMs = Math.max(4, now - dragState.lastMoveTime);
        const stepX = event.clientX - dragState.lastX;
        dragState.lastX = event.clientX;
        dragState.lastMoveTime = now;

        const instVx = stepX / dtMs;
        dragState.emaVx = dragState.emaVx * 0.52 + instVx * 0.48;

        // Cancel opposing momentum immediately when the user reverses direction
        if (stepX !== 0 && dragState.flingBoost !== 0 && Math.sign(stepX) !== Math.sign(dragState.flingBoost)) {
            dragState.flingBoost = 0;
            dragState.panVel *= 0.25;
        }

        // Proportional scroll coupling: steady across nearby ~2 tabs (<128px), smoothly joins beyond
        const netDisp = event.clientX - dragState.scrubStartX;
        const absDisp = Math.abs(netDisp);
        const maxScroll = Math.max(0, getDockContentWidth() - track.clientWidth);
        if (maxScroll > 2 && absDisp > 128 && stepX !== 0 && Math.sign(stepX) === Math.sign(netDisp)) {
            const ramp = Math.min(1, (absDisp - 128) / 84);
            const canScrollDir = (stepX < 0 && track.scrollLeft > 0) || (stepX > 0 && track.scrollLeft < maxScroll);
            if (canScrollDir) {
                track.scrollLeft = Math.max(0, Math.min(maxScroll, track.scrollLeft + stepX * (0.9 * ramp)));
            }
        }

        // Spontaneous fast-swipe momentum boost (Apple-style velocity intent)
        if (Math.abs(dragState.emaVx) > 0.42 && absDisp > 64 && Math.sign(dragState.emaVx) === Math.sign(netDisp)) {
            const excess = Math.min(2.4, Math.abs(dragState.emaVx) - 0.42);
            dragState.flingBoost = Math.sign(dragState.emaVx) * (420 + excess * 520);
        }

        const stretch = Math.min(0.14, Math.abs(stepX) * 0.008 + Math.abs(dragState.emaVx) * 0.03);
        updateScrubLens(event.clientX, stretch);
    }, { passive: false });

    track.addEventListener("touchmove", (event) => {
        if (dragState && dragState.scrubbing && event.cancelable) {
            event.preventDefault();
        }
    }, { passive: false });

    const finishDockPointer = (event, cancelled) => {
        if (!dragState || event.pointerId !== dragState.pointerId) return;
        window.clearTimeout(dragState.holdTimer);
        stopAutoPan();
        const finalState = dragState;
        dragState = null;
        try {
            if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
        } catch {
            /* ignore */
        }

        dock.classList.remove("is-lifted", "is-scrubbing");
        tabs.forEach((t) => t.classList.remove("is-pressing", "is-lens-over"));

        if (finalState.swipedTrack) {
            window.clearTimeout(swipeReleaseTimer);
            swipeReleaseTimer = window.setTimeout(() => {
                isSwipingTrack = false;
            }, 420);
            return;
        }

        if (cancelled) {
            if (finalState.scrubbing) {
                suppressDockClickUntil = Date.now() + 450;
                const destTab = finalState.hoveredTab || finalState.startTab;
                if (destTab) activateDockSection(destTab.dataset.dockTarget);
            } else {
                syncDockWithScroll(false);
            }
            return;
        }

        if (finalState.scrubbing || !finalState.moved) {
            suppressDockClickUntil = Date.now() + 450;
            const destTab = finalState.scrubbing ? (finalState.hoveredTab || finalState.startTab) : finalState.startTab;
            if (destTab) activateDockSection(destTab.dataset.dockTarget);
        }
    };

    window.addEventListener("pointerup", (event) => finishDockPointer(event, false), { passive: true });
    window.addEventListener("pointercancel", (event) => finishDockPointer(event, true), { passive: true });

    track.addEventListener("click", (event) => {
        const tab = event.target.closest(".mob-dock-item");
        if (!tab) return;
        event.preventDefault();
        if (Date.now() < suppressDockClickUntil) return;
        activateDockSection(tab.dataset.dockTarget);
    });

    const siteNameLink = document.querySelector(".site-name");
    if (siteNameLink) {
        siteNameLink.addEventListener("click", (event) => {
            event.preventDefault();
            headerRevealLockUntil = performance.now() + 500;
            siteHeader.classList.remove("is-header-hidden");
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (window.innerWidth <= 1100) {
                manualNavLockUntil = performance.now() + 850;
                setActiveDockTab("top", { instant: false, forceCenter: true });
            }
        });
    }

    window.addEventListener("scroll", () => {
        if (scrollSpyRaf || window.innerWidth > 1100) return;
        scrollSpyRaf = window.requestAnimationFrame(() => {
            scrollSpyRaf = 0;
            syncDockWithScroll(false);
        });
    }, { passive: true });

    window.addEventListener("resize", () => {
        if (window.innerWidth <= 1100) {
            syncDockWithScroll(true);
        }
    }, { passive: true });

    window.requestAnimationFrame(() => syncDockWithScroll(true));
    window.addEventListener("load", () => syncDockWithScroll(true));
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => syncDockWithScroll(true));
    }
}());

// This keeps the footer control cleanly scrolling to top without dirtying the URL bar.
const backToTop = document.querySelector("#back-to-top");
if (backToTop) {
    backToTop.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// This keeps internal section clicks (desktop nav and hero CTA) smooth with a clean URL bar.
document.querySelectorAll(".site-nav a[href^='#'], .hero-link[href^='#']").forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (!href || href === "#top") return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        revealSectionAndChildren(target);
        target.scrollIntoView({ behavior: "smooth" });
    });
});

// This turns the footer signature into a short, celebratory route back to the top.
const loveEasterEgg = document.querySelector("#love-easter-egg");

// This sends a rapid burst of subtle hearts through the visible page.
function launchHeartBurst() {
    const burst = document.createElement("div");
    const heartColors = ["#ff684b", "#ff9770", "#f0eeee", "#f2a7a1"];

    burst.className = "heart-burst";

    for (let index = 0; index < 38; index += 1) {
        const heart = document.createElement("span");
        const angle = (Math.PI * 2 * index) / 38 + (Math.random() - 0.5) * 0.35;
        const distance = 150 + Math.random() * 720;

        heart.className = "heart-particle";
        heart.textContent = "♥";
        heart.style.setProperty("--heart-color", heartColors[index % heartColors.length]);
        heart.style.setProperty("--heart-size", `${14 + Math.random() * 28}px`);
        heart.style.setProperty("--heart-x", `${Math.cos(angle) * distance}px`);
        heart.style.setProperty("--heart-y", `${Math.sin(angle) * distance}px`);
        heart.style.setProperty("--heart-rotate", `${-180 + Math.random() * 360}deg`);
        heart.style.animationDelay = `${Math.random() * 0.13}s`;
        burst.appendChild(heart);
    }

    document.body.appendChild(burst);
    window.setTimeout(() => burst.remove(), 1600);
}

// This keeps the motion respectful for visitors who prefer reduced animation.
function returnToTopWithLove() {
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        launchHeartBurst();
    }
}

// This starts the easter egg only when the handwritten footer is intentionally clicked.
if (loveEasterEgg) {
    loveEasterEgg.addEventListener("click", returnToTopWithLove);
}
