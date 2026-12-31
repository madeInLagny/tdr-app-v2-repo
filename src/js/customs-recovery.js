(() => {
  const takeaways = document.querySelector(".takeaways");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (takeaways && !prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        takeaways.classList.add("is-revealed");
        revealObserver.disconnect();
      },
      { threshold: 0.2 },
    );

    revealObserver.observe(takeaways);
  }

  const tabs = Array.from(document.querySelectorAll("[data-case-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-case-panel]"));

  if (!tabs.length || !panels.length) return;

  const activateCase = (selectedTab) => {
    const activeCase = selectedTab.dataset.caseTab;

    tabs.forEach((tab) => {
      if (tab === selectedTab) {
        tab.setAttribute("aria-current", "true");
      } else {
        tab.removeAttribute("aria-current");
      }
    });

    panels.forEach((panel) => {
      panel.hidden = panel.dataset.casePanel !== activeCase;
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      activateCase(tab);
    });

    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const currentIndex = tabs.indexOf(tab);
      const step = event.key === "ArrowRight" ? 1 : -1;
      const nextTab = tabs[(currentIndex + step + tabs.length) % tabs.length];
      nextTab.focus();
      activateCase(nextTab);
    });
  });

  activateCase(tabs.find((tab) => tab.getAttribute("aria-current") === "true") || tabs[0]);
})();
