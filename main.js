(function () {
  if (window.I18N) {
    window.I18N.init();
  }

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const heroLogo = document.querySelector(".hero-logo");

  // The entrance draws the logo in, so it waits until there is a logo to draw.
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    const enter = () => heroContent.classList.add("is-visible");
    if (heroLogo) heroLogo.decode().then(enter, enter);
    else enter();
  }

  // The bar is clear, so each of its items is dark while it sits on the light section,
  // and cream anywhere else, the portraits included.
  const headerItems = document.querySelectorAll(
    ".site-header :is(.logo, .nav a, .lang-dropdown, .menu-toggle)"
  );
  function isOverLight(item) {
    const box = item.getBoundingClientRect();
    if (!box.width) return false;
    // Where the item sits with the bar in place, even while the bar is away.
    const top = box.top - header.getBoundingClientRect().top;
    const behind = document
      .elementsFromPoint(box.left + box.width / 2, top + box.height / 2)
      .find((el) => el.closest("main"));
    return Boolean(behind && behind.closest(".about, .events") && !behind.closest(".team li, .events-photo"));
  }

  function onScroll() {
    if (!header) return;
    const logoInView =
      heroLogo && heroLogo.getBoundingClientRect().bottom > header.offsetHeight;
    const menuOpen = mobileMenu && !mobileMenu.hidden;
    header.classList.toggle("is-hero", Boolean(logoInView) && !menuOpen);
    const overLight = [...headerItems].map((item) => !menuOpen && isOverLight(item));
    headerItems.forEach((item, i) => item.classList.toggle("on-light", overLight[i]));
  }

  // Which way the page is going, for the bar that hides on touch screens (styles.css).
  // Small wobbles of the finger don't count, nor does the bounce past either end.
  const MIN_TRAVEL = 8;
  let turnedAt = window.scrollY;
  function onTravel() {
    if (!header) return;
    const end = document.documentElement.scrollHeight - window.innerHeight;
    const y = Math.max(0, Math.min(window.scrollY, end));
    if (y > header.offsetHeight && Math.abs(y - turnedAt) < MIN_TRAVEL) return;
    header.classList.toggle("is-away", y > header.offsetHeight && y > turnedAt);
    turnedAt = y;
  }

  window.addEventListener("scroll", onTravel, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("load", onScroll);
  onScroll();

  function scrollToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      scrollToTop();
      if (menuToggle && mobileMenu && !mobileMenu.hidden) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
          "aria-label",
          window.I18N ? window.I18N.t("aria.menuOpen") : "Abrir menu"
        );
        mobileMenu.hidden = true;
        document.body.style.overflow = "";
      }
    });
  });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      // Over the open language list, the X only closes the list (i18n.js does it).
      if (mobileMenu.querySelector(".lang-dropdown.is-open")) return;
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      const labelKey = open ? "aria.menuOpen" : "aria.menuClose";
      menuToggle.setAttribute(
        "aria-label",
        window.I18N ? window.I18N.t(labelKey) : open ? "Abrir menu" : "Fechar menu"
      );
      mobileMenu.hidden = open;
      document.body.style.overflow = open ? "" : "hidden";
      onScroll();
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
        document.body.style.overflow = "";
      });
    });
  }

  // The menu marks the section crossing the middle of the screen. The values are
  // part of who we are, so they keep that link lit.
  const menuLinks = document.querySelectorAll(".nav a, .mobile-menu a");
  const linkFor = { games: "#jogos", about: "#sobre", values: "#sobre", events: "#eventos", reach: "#contato" };
  const inView = new Set();
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const name = target.classList[0];
        if (isIntersecting) inView.add(name);
        else inView.delete(name);
      });
      const current = linkFor[[...inView].pop()];
      menuLinks.forEach((link) => {
        if (link.getAttribute("href") === current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-50% 0px -50% 0px" }
  );
  document
    .querySelectorAll(".games, .about, .values, .events, .reach")
    .forEach((section) => sectionObserver.observe(section));

  // The games take turns in the hero: a video plays through and hands over to the
  // next, a still holds for a while. Each one only downloads while the one before
  // it plays, and everything stops while the hero is off screen, so it never
  // decodes alongside a band video. With reduced motion the first poster stays.
  const heroShots = document.querySelector(".hero-shots");
  if (heroShots && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const STILL_MS = 4200;
    const shots = [...heroShots.querySelectorAll(".hero-shot")];
    const cta = document.querySelector(".hero-cta");
    const videoOf = (shot) => shot.querySelector("video");
    let current = 0;
    let timer;

    const run = () => {
      clearTimeout(timer);
      const video = videoOf(shots[current]);
      const next = shots[(current + 1) % shots.length].querySelector("video, img");
      if (next instanceof HTMLVideoElement) next.preload = "auto";
      else next.decode().catch(() => {});
      if (!video) {
        timer = setTimeout(advance, STILL_MS);
        return;
      }
      video.onended = advance;
      video.play().catch((error) => {
        // Autoplay refused: its poster takes the turn. Our own pause also lands here.
        if (error.name !== "AbortError") timer = setTimeout(advance, STILL_MS);
      });
    };

    const advance = () => {
      const last = shots[current];
      current = (current + 1) % shots.length;
      shots.forEach((shot) => shot.classList.remove("is-last"));
      last.classList.replace("is-on", "is-last");
      heroShots.classList.add("is-cutting");
      const video = videoOf(shots[current]);
      if (video) video.currentTime = 0;
      shots[current].classList.add("is-on");
      // The cut's red runs through the button too.
      if (cta) {
        cta.animate(
          [
            { clipPath: "inset(0 100% 0 0)", easing: "cubic-bezier(0.7, 0, 0.2, 1)" },
            { clipPath: "inset(0 0 0 0)", offset: 0.5, easing: "cubic-bezier(0.7, 0, 0.2, 1)" },
            { clipPath: "inset(0 0 0 100%)" },
          ],
          { duration: 1100, pseudoElement: "::after" }
        );
      }
      run();
    };

    new IntersectionObserver(([{ isIntersecting }]) => {
      if (isIntersecting) {
        run();
        return;
      }
      clearTimeout(timer);
      const video = videoOf(shots[current]);
      if (video) video.pause();
    }, { rootMargin: "-8% 0px" }).observe(heroShots);
  }

  // Band videos download and play only while on screen. With reduced motion the
  // poster art stays instead.
  const bandVideos = document.querySelectorAll("[data-band-video]");
  if (bandVideos.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // The margin keeps the next band out: touching the screen's edge counts as
    // visible, and two videos decoding at once make the scroll stutter.
    const bandObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) target.play().catch(() => {});
          else target.pause();
        });
      },
      { rootMargin: "-8% 0px" }
    );
    bandVideos.forEach((video) => bandObserver.observe(video));
  }

  // The YouTube player is only created when someone asks to watch: up front it
  // costs ~1MB and sets cookies on every visit. Closing removes it, which stops
  // the sound.
  const dialog = document.getElementById("trailer-dialog");
  if (dialog) {
    const stage = dialog.querySelector(".trailer-stage");

    document.querySelectorAll("[data-trailer]").forEach((button) => {
      button.addEventListener("click", () => {
        const frame = document.createElement("iframe");
        frame.src =
          "https://www.youtube-nocookie.com/embed/" +
          encodeURIComponent(button.getAttribute("data-trailer")) +
          "?autoplay=1&rel=0";
        frame.title = button.getAttribute("aria-label") || "";
        frame.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        frame.allowFullscreen = true;
        stage.replaceChildren(frame);
        dialog.setAttribute("aria-label", frame.title);
        document.body.style.overflow = "hidden";
        dialog.showModal();
      });
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog || event.target.closest(".trailer-close")) dialog.close();
    });
    dialog.addEventListener("close", () => {
      stage.replaceChildren();
      document.body.style.overflow = "";
    });
  }

  // The values read as a game menu: the row under the pointer is selected, stays
  // selected, and shows its game's art.
  const values = document.querySelectorAll(".value");
  values.forEach((value) => {
    value.addEventListener("mouseenter", () => {
      values.forEach((other) => other.classList.toggle("is-on", other === value));
    });
  });

  // The wheel moves one section per turn. CSS scroll snapping can't do this: one
  // notch is too short to pass the midpoint, so it springs back. Touch, keyboard
  // and scrollbar stay native, and so does everything under reduced motion.
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections = document.querySelectorAll(".hero, .band, .about, .values, .events, .reach");
    let moving = false;
    let moveTimer;
    let lastTime = 0;
    let lastSize = 0;

    const stops = () => {
      const view = window.innerHeight;
      const max = document.documentElement.scrollHeight - view;
      const list = [max];
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        // A section taller than the screen also stops partway and at its end.
        const end = top + rect.height - view;
        for (let y = top; y < end; y += view * 0.8) list.push(y);
        list.push(Math.max(top, end));
      });
      return list.map((y) => Math.round(Math.min(y, max))).sort((a, b) => a - b);
    };

    const settle = () => {
      clearTimeout(moveTimer);
      moving = false;
    };
    window.addEventListener("scrollend", settle);

    window.addEventListener(
      "wheel",
      (event) => {
        if (
          reduceMotion.matches ||
          event.ctrlKey ||
          event.shiftKey ||
          Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
          document.body.style.overflow === "hidden" ||
          event.target.closest(".lang-dropdown-menu")
        ) {
          return;
        }
        event.preventDefault();

        // A trackpad keeps sending ever smaller events after the fingers lift.
        // Only a pause or a full wheel notch counts as a new turn.
        const size = Math.abs(event.deltaY) * (event.deltaMode === 1 ? 33 : 1);
        const fresh =
          event.timeStamp - lastTime > 120 || (size >= 50 && size >= lastSize);
        lastTime = event.timeStamp;
        lastSize = size;
        if (moving || !fresh || size < 1) return;

        const y = window.scrollY;
        const target =
          event.deltaY > 0
            ? stops().find((stop) => stop > y + 4)
            : stops().findLast((stop) => stop < y - 4);
        if (target === undefined) return;

        moving = true;
        moveTimer = setTimeout(settle, 1200);
        window.scrollTo({ top: target, behavior: "smooth" });
      },
      { passive: false }
    );
  }

  // The contact card leans towards the mouse, as if held in the hand.
  const card = document.querySelector(".card");
  if (
    card &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const MAX_TILT = 7;
    const reach = card.closest(".reach");
    const lean = (x, y) => {
      card.style.setProperty("--tilt-x", `${(-y * MAX_TILT).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(x * MAX_TILT).toFixed(2)}deg`);
    };
    reach.addEventListener("pointermove", (event) => {
      const box = reach.getBoundingClientRect();
      lean(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        ((event.clientY - box.top) / box.height) * 2 - 1
      );
    });
    reach.addEventListener("pointerleave", () => lean(0, 0));
  }

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealAt = (threshold) =>
      new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold }
      );
    const onEntry = revealAt(0.08);
    // The contact card turns over once, so it waits until there is enough of it to see.
    const onHalf = revealAt(0.4);
    revealEls.forEach((el) => (el.matches(".card-stage") ? onHalf : onEntry).observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // "details." flips through other fonts, a genre each and two of them from our games,
  // before it lands on its own and fills with red. Only its letters are downloaded.
  const accent = document.querySelector(".motto-accent");
  if (accent && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const word = accent.textContent;
    const families = [
      "Press Start 2P",
      "Creepster",
      "Bebas Neue",
      "Pacifico",
      "UnifrakturCook",
      "Bungee",
      "Permanent Marker",
      "Luckiest Guy", // Pebbleshore
      "Cutive", // Entrelinhas
    ];
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const loadFonts = async () => {
      const sheet = document.createElement("link");
      sheet.rel = "stylesheet";
      sheet.href =
        "https://fonts.googleapis.com/css2?" +
        families
          .map((name) => `family=${name.replace(/ /g, "+")}${name === "UnifrakturCook" ? ":wght@700" : ""}`)
          .join("&") +
        `&text=${encodeURIComponent(word)}&display=block`;
      await new Promise((resolve) => {
        sheet.onload = sheet.onerror = resolve;
        document.head.append(sheet);
      });
      const found = await Promise.all(
        families.map((name) => document.fonts.load(`700 1em "${name}"`, word).catch(() => []))
      );
      return families.filter((_, i) => found[i].length);
    };

    const spin = async (names) => {
      // Each font is sized to the word's final width, within the height of its line.
      const pen = document.createElement("canvas").getContext("2d");
      const width = accent.offsetWidth / parseFloat(getComputedStyle(accent).fontSize);
      const sizes = names.map((name) => {
        pen.font = `100px "${name}"`;
        const box = pen.measureText(word);
        return Math.min((width * 100) / box.width, 74 / box.actualBoundingBoxAscent);
      });
      const reel = document.createElement("span");
      const face = document.createElement("span");
      reel.className = "motto-reel";
      reel.setAttribute("aria-hidden", "true");
      face.textContent = word;
      reel.append(face);
      accent.append(reel);
      accent.classList.add("is-spinning");
      const flips = 14;
      for (let i = 0; i < flips; i++) {
        // Counted back from the end, so the last font is always the last of the list.
        const n = (((i - flips) % names.length) + names.length) % names.length;
        face.style.fontFamily = `"${names[n]}"`;
        face.style.fontSize = `${sizes[n]}em`;
        await wait(60 + 110 * (i / flips) ** 3);
      }
      reel.remove();
      accent.classList.remove("is-spinning");
    };

    const fonts = new Promise((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    }).then(loadFonts);

    const accentObserver = new IntersectionObserver(
      async ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        accentObserver.disconnect();
        const names = await Promise.race([fonts, wait(2500).then(() => [])]);
        await wait(250);
        if (names.length > 3) await spin(names);
        accent.classList.add("is-set");
      },
      { threshold: 1 }
    );
    accentObserver.observe(accent);
  }
})();
