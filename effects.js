(() => {
  const removeNetlifyBadge = () => {
    document.querySelectorAll('a[href*="netlify"], [id*="netlify"], [class*="netlify"], [aria-label*="Powered by Netlify"], [title*="Powered by Netlify"]').forEach((element) => {
      element.style.setProperty("display", "none", "important");
    });

    document.querySelectorAll("body *").forEach((element) => {
      if (element.childElementCount === 0 && element.textContent && element.textContent.toLowerCase().includes("powered by netlify")) {
        element.style.setProperty("display", "none", "important");
      }
    });
  };

  removeNetlifyBadge();
  const badgeObserver = new MutationObserver(removeNetlifyBadge);
  badgeObserver.observe(document.documentElement, { childList: true, subtree: true });

  const greeting = document.getElementById("thank-you");
  const finale = document.getElementById("new-year-stage");
  const effectsLayer = document.getElementById("motion-effects");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    return;
  }

  function addSparkles() {
    const symbols = ["✦", "✧", "·"];
    for (let i = 0; i < 22; i++) {
      const sparkle = document.createElement("span");
      sparkle.className = "motion-sparkle";
      sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      sparkle.style.setProperty("--sparkle-x", `${Math.random() * 100}%`);
      sparkle.style.setProperty("--sparkle-y", `${Math.random() * 100}%`);
      sparkle.style.setProperty("--sparkle-size", `${8 + Math.random() * 15}px`);
      sparkle.style.setProperty("--sparkle-duration", `${3 + Math.random() * 4}s`);
      sparkle.style.setProperty("--sparkle-delay", `${-Math.random() * 6}s`);
      effectsLayer.appendChild(sparkle);
    }
  }

  function dropConfetti() {
    const colors = ["#7bc4c4", "#bffff9", "#83f0e9", "#9ecbff", "#c5b5ff", "#ffffff", "#ffd166", "#ff6b6b", "#ff8fab", "#c4ff7a", "#ffad5c"];
    for (let i = 0; i < 96; i++) {
      const piece = document.createElement("span");
      piece.className = "celebration-confetti";
      piece.style.setProperty("--confetti-x", `${Math.random() * 100}%`);
      piece.style.setProperty("--confetti-width", `${4 + Math.random() * 5}px`);
      piece.style.setProperty("--confetti-height", `${8 + Math.random() * 9}px`);
      piece.style.setProperty("--confetti-color", colors[Math.floor(Math.random() * colors.length)]);
      piece.style.setProperty("--confetti-drift", `${Math.random() * 260 - 130}px`);
      piece.style.setProperty("--confetti-spin", `${Math.random() * 1080 - 540}deg`);
      piece.style.setProperty("--confetti-duration", `${3 + Math.random() * 2}s`);
      piece.style.setProperty("--confetti-delay", `${Math.random() * .45}s`);
      piece.addEventListener("animationend", () => piece.remove(), { once: true });
      effectsLayer.appendChild(piece);
    }
  }

  addSparkles();

  let celebrated = false;
  const greetingObserver = new MutationObserver(() => {
    if (!celebrated && finale.classList.contains("visible")) {
      celebrated = true;
      dropConfetti();
      window.setTimeout(dropConfetti, 700);
    }
  });
  greetingObserver.observe(finale, { attributes: true, attributeFilter: ["class"] });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    greeting.addEventListener("pointermove", (event) => {
      if (!greeting.classList.contains("visible")) {
        return;
      }

      const bounds = greeting.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - .5;
      const vertical = (event.clientY - bounds.top) / bounds.height - .5;
      greeting.style.setProperty("--tilt-x", `${-vertical * 5}deg`);
      greeting.style.setProperty("--tilt-y", `${horizontal * 7}deg`);
    });

    greeting.addEventListener("pointerleave", () => {
      greeting.style.setProperty("--tilt-x", "0deg");
      greeting.style.setProperty("--tilt-y", "0deg");
    });
  }
})();
