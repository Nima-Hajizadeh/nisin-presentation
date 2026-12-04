/* ==========================================================================
   Presentation Deck Engine & Presenter Shortcuts
   Microbial Production of Nisin
   ========================================================================== */

(function () {
  const TOTAL_PLANNED_SLIDES = 26;
  const INITIAL_TIMER_SECONDS = 60 * 60;

  window.SLIDES = window.SLIDES || [];

  window.registerSlide = function registerSlide(slideConfig) {
    if (!slideConfig || typeof slideConfig.id !== "number") {
      console.error("Invalid slide registration:", slideConfig);
      return;
    }

    const existingIndex = window.SLIDES.findIndex((s) => s.id === slideConfig.id);
    if (existingIndex >= 0) {
      window.SLIDES[existingIndex] = slideConfig;
    } else {
      window.SLIDES.push(slideConfig);
      window.SLIDES.sort((a, b) => a.id - b.id);
    }
  };

  const state = {
    currentIndex: 0,
    navDirection: "neutral",
    showPresenterBadge: false,
    showTimer: false,
    timerRunning: false,
    timerSecondsRemaining: INITIAL_TIMER_SECONDS,
    timerIntervalId: null,
    showGrid: false,
  };

  const dom = {};

  function cacheDom() {
    dom.stage = document.getElementById("slide-stage");
    dom.progressFill = document.getElementById("progress-fill");
    dom.counter = document.getElementById("slide-counter");
    dom.prevBtn = document.getElementById("prev-btn");
    dom.nextBtn = document.getElementById("next-btn");
    dom.presenterBadge = document.getElementById("presenter-badge");
    dom.presenterLabel = document.getElementById("presenter-label");
    dom.timerPill = document.getElementById("timer-pill");
    dom.timerDisplay = document.getElementById("timer-display");
    dom.timerToggleBtn = document.getElementById("timer-toggle-btn");
    dom.timerIconPlay = document.getElementById("timer-icon-play");
    dom.timerIconPause = document.getElementById("timer-icon-pause");
    dom.timerResetBtn = document.getElementById("timer-reset-btn");
    dom.gridModal = document.getElementById("grid-modal");
    dom.gridModalBackdrop = document.getElementById("grid-modal-backdrop");
    dom.gridCloseBtn = document.getElementById("grid-close-btn");
    dom.gridCards = document.getElementById("grid-cards");
  }

  function formatTwoDigits(num) {
    return String(num).padStart(2, "0");
  }

  function formatTimer(totalSeconds) {
    const isNegative = totalSeconds < 0;
    const abs = Math.abs(totalSeconds);
    const mins = Math.floor(abs / 60);
    const secs = abs % 60;
    return `${isNegative ? "-" : ""}${formatTwoDigits(mins)}:${formatTwoDigits(secs)}`;
  }

  function getSlideIdFromHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#(?:slide-)?(\d+)$/i);
    if (!match) return null;
    const id = parseInt(match[1], 10);
    return Number.isNaN(id) ? null : id;
  }

  function syncUrlHash(slideId) {
    const targetHash = `#slide-${slideId}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, "", targetHash);
    }
  }

  let activeSlideCleanup = null;

  window.animateCounter = function animateCounter(el, options = {}) {
    if (!el) return () => {};
    const {
      from = 0,
      to = 100,
      duration = 620,
      format = (v) => String(Math.round(v)),
    } = options;

    let rafId = null;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = from + (to - from) * eased;
      el.textContent = format(val, t >= 1);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    }

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  };

  function renderCurrentSlide(options = {}) {
    if (!window.SLIDES.length) return;

    const slide = window.SLIDES[state.currentIndex];
    if (!slide) return;

    if (typeof activeSlideCleanup === "function") {
      try {
        activeSlideCleanup();
      } catch (err) {
        console.warn("Slide cleanup warning:", err);
      }
      activeSlideCleanup = null;
    }

    dom.stage.innerHTML = "";
    const view = document.createElement("section");
    view.className = "slide-view";
    if (state.navDirection === "forward") view.classList.add("dir-forward");
    else if (state.navDirection === "back") view.classList.add("dir-back");
    view.setAttribute("data-slide-id", String(slide.id));
    view.innerHTML = slide.render();

    if (options.instant) {
      view.style.transition = "none";
      view.classList.add("is-active");
    }

    dom.stage.appendChild(view);

    if (!options.instant) {
      // Trigger smooth Apple cubic-bezier entrance on next frame
      requestAnimationFrame(() => {
        view.classList.add("is-active");
      });
    } else {
      // Restore CSS transition after initial paint
      requestAnimationFrame(() => {
        view.style.transition = "";
      });
    }

    if (typeof slide.onMount === "function") {
      const maybeCleanup = slide.onMount(view);
      if (typeof maybeCleanup === "function") {
        activeSlideCleanup = maybeCleanup;
      }
    }

    syncUrlHash(slide.id);

    // Update top progress bar, counter, and presenter badge
    const totalDenominator = Math.max(TOTAL_PLANNED_SLIDES, window.SLIDES.length);
    const progressPct = (slide.id / totalDenominator) * 100;
    dom.progressFill.style.width = `${progressPct}%`;
    dom.counter.textContent = `${formatTwoDigits(slide.id)} / ${formatTwoDigits(totalDenominator)}`;

    dom.presenterLabel.textContent = slide.speaker || "Both";
    dom.prevBtn.disabled = state.currentIndex <= 0;
    dom.nextBtn.disabled = state.currentIndex >= window.SLIDES.length - 1;

    if (state.showGrid) {
      renderGridCards();
    }
  }

  function goToIndex(index, options = {}) {
    if (index < 0 || index >= window.SLIDES.length) return;
    if (index === state.currentIndex && dom.stage.children.length > 0) return;
    state.navDirection = options.instant ? "neutral" : index > state.currentIndex ? "forward" : "back";
    state.currentIndex = index;
    renderCurrentSlide(options);
  }

  function nextSlide() {
    if (state.currentIndex < window.SLIDES.length - 1) {
      goToIndex(state.currentIndex + 1);
    }
  }

  function prevSlide() {
    if (state.currentIndex > 0) {
      goToIndex(state.currentIndex - 1);
    }
  }

  /* Presenter Shortcut: P (Speaker Badge) */
  function togglePresenterBadge() {
    state.showPresenterBadge = !state.showPresenterBadge;
    dom.presenterBadge.classList.toggle("is-hidden", !state.showPresenterBadge);
  }

  /* Presenter Shortcut: T (60-Min Timer Pill) */
  function updateTimerUI() {
    dom.timerDisplay.textContent = formatTimer(state.timerSecondsRemaining);
    dom.timerPill.classList.toggle("is-overtime", state.timerSecondsRemaining < 0);
    dom.timerIconPlay.classList.toggle("is-hidden", state.timerRunning);
    dom.timerIconPause.classList.toggle("is-hidden", !state.timerRunning);
  }

  function startTimer() {
    if (state.timerRunning) return;
    state.timerRunning = true;
    state.timerIntervalId = window.setInterval(() => {
      state.timerSecondsRemaining -= 1;
      updateTimerUI();
    }, 1000);
    updateTimerUI();
  }

  function pauseTimer() {
    if (!state.timerRunning) return;
    state.timerRunning = false;
    if (state.timerIntervalId) {
      window.clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
    updateTimerUI();
  }

  function resetTimer() {
    pauseTimer();
    state.timerSecondsRemaining = INITIAL_TIMER_SECONDS;
    updateTimerUI();
  }

  function toggleTimerVisibility() {
    state.showTimer = !state.showTimer;
    dom.timerPill.classList.toggle("is-hidden", !state.showTimer);
    if (state.showTimer && !state.timerRunning && state.timerSecondsRemaining === INITIAL_TIMER_SECONDS) {
      startTimer();
    }
  }

  /* Presenter Shortcut: G (Slide Grid Modal) */
  function renderGridCards() {
    const activeSlide = window.SLIDES[state.currentIndex];
    const totalDenominator = Math.max(TOTAL_PLANNED_SLIDES, window.SLIDES.length);
    const byId = new Map(window.SLIDES.map((s) => [s.id, s]));

    const fragment = document.createDocumentFragment();
    for (let id = 1; id <= totalDenominator; id += 1) {
      const slide = byId.get(id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "grid-card";

      if (slide) {
        if (activeSlide && activeSlide.id === id) {
          card.classList.add("is-current");
        }
        card.innerHTML = `
          <div class="grid-card-num">
            <span>${formatTwoDigits(id)}</span>
            <span>${slide.speaker || "Both"}</span>
          </div>
          <div class="grid-card-title">${slide.title}</div>
          <div class="grid-card-act">${slide.act || ""}</div>
        `;
        card.addEventListener("click", () => {
          const targetIdx = window.SLIDES.findIndex((s) => s.id === id);
          if (targetIdx >= 0) {
            goToIndex(targetIdx);
            toggleGrid(false);
          }
        });
      } else {
        card.disabled = true;
        card.innerHTML = `
          <div class="grid-card-num">
            <span>${formatTwoDigits(id)}</span>
            <span>Pending</span>
          </div>
          <div class="grid-card-title">Slide ${formatTwoDigits(id)}</div>
          <div class="grid-card-act">Not yet built</div>
        `;
      }

      fragment.appendChild(card);
    }

    dom.gridCards.innerHTML = "";
    dom.gridCards.appendChild(fragment);
  }

  function toggleGrid(forceState) {
    state.showGrid = typeof forceState === "boolean" ? forceState : !state.showGrid;
    dom.gridModal.classList.toggle("is-hidden", !state.showGrid);
    if (state.showGrid) {
      renderGridCards();
    }
  }

  /* Presenter Shortcut: F (Fullscreen) */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function handleKeyDown(event) {
    const tag = event.target?.tagName?.toLowerCase();
    if (tag === "input" || tag === "textarea" || event.target?.isContentEditable) {
      return;
    }

    if (event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }

    if (event.key === "Escape" && state.showGrid) {
      event.preventDefault();
      toggleGrid(false);
      return;
    }

    if (state.showGrid) {
      if (event.key === "g" || event.key === "G") {
        event.preventDefault();
        toggleGrid(false);
      }
      return;
    }

    switch (event.key) {
      case "ArrowRight":
      case " ":
        event.preventDefault();
        nextSlide();
        break;
      case "ArrowLeft":
        event.preventDefault();
        prevSlide();
        break;
      case "t":
      case "T":
        event.preventDefault();
        toggleTimerVisibility();
        break;
      case "g":
      case "G":
        event.preventDefault();
        toggleGrid();
        break;
      case "p":
      case "P":
        event.preventDefault();
        togglePresenterBadge();
        break;
      case "f":
      case "F":
        event.preventDefault();
        toggleFullscreen();
        break;
      default:
        break;
    }
  }

  function bindEvents() {
    document.addEventListener("keydown", handleKeyDown);
    dom.prevBtn.addEventListener("click", prevSlide);
    dom.nextBtn.addEventListener("click", nextSlide);
    dom.timerToggleBtn.addEventListener("click", () => {
      if (state.timerRunning) pauseTimer();
      else startTimer();
    });
    dom.timerResetBtn.addEventListener("click", resetTimer);
    dom.gridCloseBtn.addEventListener("click", () => toggleGrid(false));
    dom.gridModalBackdrop.addEventListener("click", () => toggleGrid(false));

    // Safe touch swipe navigation (ignored on sliders, 3D canvases, simulator, and open modals)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let touchTracking = false;

    document.addEventListener(
      "touchstart",
      (e) => {
        if (state.gridOpen || e.touches.length !== 1) {
          touchTracking = false;
          return;
        }
        const t = e.target;
        if (t && t.closest && t.closest('input[type="range"], canvas, .sim-shell, .grid-modal')) {
          touchTracking = false;
          return;
        }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
        touchTracking = true;
      },
      { passive: true }
    );

    document.addEventListener(
      "touchend",
      (e) => {
        if (!touchTracking || e.changedTouches.length !== 1) return;
        touchTracking = false;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        const dt = Date.now() - touchStartTime;
        if (dt < 550 && Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) nextSlide();
          else prevSlide();
        }
      },
      { passive: true }
    );
  }

  function syncFromHash(options = {}) {
    const hashId = getSlideIdFromHash();
    if (hashId !== null) {
      const idx = window.SLIDES.findIndex((s) => s.id === hashId);
      if (idx >= 0) {
        state.currentIndex = idx;
      }
    }
    renderCurrentSlide(options);
  }

  document.addEventListener("DOMContentLoaded", () => {
    cacheDom();
    bindEvents();
    updateTimerUI();
    syncFromHash({ instant: true });
    window.addEventListener("hashchange", () => syncFromHash({ instant: true }));
  });
})();
