// TalentTrail - scroll animations. Visual only: reads and writes no stored data.
(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const TARGETS = [
        ".welcome", ".hero", ".profile-card", ".completion-card", ".content-card",
        ".stat-card", ".section-heading", ".opportunity-card", ".event-item",
        ".scholarship-item", ".panel > #scholarshipList", ".deadline",
        ".search-section", ".category-section", ".upload-section",
        ".event-card", ".scholarship-card", ".application-card", ".document-card",
        ".calendar-panel", ".activity-panel", ".upcoming-item",
        ".chat-container", ".help-topics", ".settings-card", ".logout-section", "footer"
    ].join(",");

    const COUNTERS = "#eventCount, #applicationCount, #scholarshipCount, #profilePercent, " +
        "#totalCount, #pendingCount, #approvedCount, #rejectedCount, #completionPercent, " +
        ".stats-grid .stat-card h2, .stats-grid .stat-card h3, .stats-grid .stat-card strong";

    function countUp(el) {
        const match = el.textContent.trim().match(/^(\d+)(%?)$/);
        if (!match || el.dataset.ttCounted) return;
        el.dataset.ttCounted = "1";
        const end = Number(match[1]);
        const suffix = match[2];
        const start = performance.now();
        let shown = el.textContent;

        function frame(now) {
            // Stop if the page itself changed the value meanwhile
            if (el.textContent !== shown) return;
            const t = Math.min((now - start) / 1200, 1);
            shown = Math.round(end * (1 - Math.pow(1 - t, 3))) + suffix;
            el.textContent = shown;
            if (t < 1) requestAnimationFrame(frame);
        }
        shown = "0" + suffix;
        el.textContent = shown;
        requestAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(entries => {
        entries.filter(e => e.isIntersecting).forEach((entry, i) => {
            const el = entry.target;
            observer.unobserve(el);

            const sideways = el.matches(".event-item, .scholarship-item, .deadline, .application-card");
            const from = sideways ? "-40px 0" : "0 40px";

            // "backwards" fill leaves no styles behind once the animation ends
            el.animate(
                [{ opacity: 0, translate: from, scale: .96 },
                 { opacity: 1, translate: "0 0", scale: 1 }],
                { duration: 650, delay: Math.min(i, 8) * 90,
                  easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
            );
            el.classList.remove("tt-hidden");

            el.querySelectorAll(COUNTERS).forEach(countUp);
            el.querySelectorAll(".progress-fill").forEach(bar =>
                bar.animate([{ scale: "0 1", transformOrigin: "left" },
                             { scale: "1 1", transformOrigin: "left" }],
                    { duration: 1200, delay: 250, easing: "ease-out", fill: "backwards" }));
        });
    }, { rootMargin: "0px 0px -30px 0px" });

    function register(root) {
        const found = [...root.querySelectorAll(TARGETS)];
        if (root.matches && root.matches(TARGETS)) found.unshift(root);
        found.forEach(el => {
            if (el.dataset.ttSeen || el.parentElement.closest(TARGETS)) return;
            el.dataset.ttSeen = "1";
            el.classList.add("tt-hidden");
            observer.observe(el);
        });
    }

    const main = document.querySelector(".main-content") || document.body;
    register(main);

    // Cards rendered later by search, filters and sorting
    new MutationObserver(changes => changes.forEach(change =>
        change.addedNodes.forEach(node => {
            if (node.nodeType === 1) register(node);
        })
    )).observe(main, { childList: true, subtree: true });

    const bar = document.createElement("div");
    bar.className = "tt-progress";
    document.body.appendChild(bar);

    function progress() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    }
    window.addEventListener("scroll", progress, { passive: true });
    window.addEventListener("resize", progress);
    progress();
})();
