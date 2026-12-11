(function () {
  const EMAIL = "contact@slateandpulse.com";
  const STORAGE_KEY = "sp-theme";

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const logoStage = document.getElementById("logo-stage");
  const clickWave = document.getElementById("click-wave");
  const copyBtn = document.getElementById("copy-email");
  const copyLabel = document.getElementById("copy-label");

  function getActiveTheme() {
    if (root.dataset.theme === "light" || root.dataset.theme === "dark") {
      return root.dataset.theme;
    }
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      root.dataset.theme = saved;
    }
  } catch (_) {
    // Ignore storage errors
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = getActiveTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  function triggerPulse() {
    if (!clickWave) return;
    clickWave.classList.remove("is-pulsing");
    void clickWave.getBoundingClientRect();
    clickWave.classList.add("is-pulsing");
  }

  if (logoStage) {
    logoStage.addEventListener("click", triggerPulse);
    logoStage.addEventListener("keydown", (e) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerPulse();
      }
    });
  }

  let resetTimer = null;
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyLabel.textContent = "Copied";
        copyBtn.dataset.copied = "true";
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyLabel.textContent = "Copy";
          delete copyBtn.dataset.copied;
        }, 1800);
      } catch (_) {
        window.location.href = "mailto:" + EMAIL;
      }
    });
  }
})();
