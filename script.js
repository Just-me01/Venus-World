document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     MOBILE MENU
  ========================= */

  const menuButton = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      nav.classList.toggle("open");

      const expanded = nav.classList.contains("open");
      menuButton.setAttribute("aria-expanded", expanded);
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* =========================
     SCROLL REVEAL ANIMATIONS
  ========================= */

  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-scale, .reveal-card"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  /* =========================
     CURSOR GLOW
  ========================= */

  const cursorGlow = document.querySelector(".cursor-glow");

  if (cursorGlow && window.matchMedia("(pointer:fine)").matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener("mousemove", event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    });

    function animateGlow() {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;

      cursorGlow.style.left = `${currentX}px`;
      cursorGlow.style.top = `${currentY}px`;

      requestAnimationFrame(animateGlow);
    }

    animateGlow();
  }

  /* =========================
     GALLERY LIGHTBOX
  ========================= */

  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCaption = lightbox?.querySelector(".lightbox-caption");
  const closeButton = lightbox?.querySelector(".lightbox-close");

  const galleryItems = document.querySelectorAll(".gallery-item");

  function openLightbox(image, caption = "") {
    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = image;
    lightboxImage.alt = caption;

    if (lightboxCaption) {
      lightboxCaption.textContent = caption;
    }

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      lightboxImage.style.opacity = "1";
      lightboxImage.style.transform = "scale(1)";
    });
  }

  function closeLightbox() {
    if (!lightbox) return;

    lightbox.hidden = true;
    document.body.style.overflow = "";

    if (lightboxImage) {
      lightboxImage.style.opacity = "";
      lightboxImage.style.transform = "";
    }
  }

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const image =
        item.dataset.full ||
        item.querySelector("img")?.currentSrc ||
        item.querySelector("img")?.src;

      const caption =
        item.dataset.caption ||
        item.querySelector("span")?.textContent ||
        "";

      if (image) {
        openLightbox(image, caption);
      }
    });
  });

  closeButton?.addEventListener("click", closeLightbox);

  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  /* =========================
     IMAGE LOADING EFFECT
  ========================= */

  const images = document.querySelectorAll("img");

  images.forEach(image => {
    image.addEventListener("load", () => {
      image.classList.add("loaded");
    });

    if (image.complete) {
      image.classList.add("loaded");
    }
  });

  /* =========================
     VIDEO AUTOPAUSE
  ========================= */

  const videos = document.querySelectorAll("video");

  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const video = entry.target;

          if (!entry.isIntersecting) {
            video.pause();
          }
        });
      },
      {
        threshold: 0.2
      }
    );

    videos.forEach(video => {
      videoObserver.observe(video);
    });
  }

  /* =========================
     VIDEO PLAY ON CLICK
  ========================= */

  videos.forEach(video => {
    video.addEventListener("click", () => {
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  });

  /* =========================
     SMOOTH ANCHOR SCROLLING
  ========================= */

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  /* =========================
     GENTLE PARALLAX EFFECT
  ========================= */

  const heroArt = document.querySelector(".hero-art");

  if (heroArt && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener(
      "mousemove",
      event => {
        const x =
          (event.clientX / window.innerWidth - 0.5) * 8;

        const y =
          (event.clientY / window.innerHeight - 0.5) * 8;

        heroArt.style.transform =
          `translate(${x}px, ${y}px)`;
      },
      { passive: true }
    );
  }

  /* =========================
     HEART CLICK EFFECT
  ========================= */

  document.addEventListener("click", event => {
    const target = event.target.closest(
      ".gallery-item, .video-card, .btn"
    );

    if (!target) return;

    const heart = document.createElement("span");

    heart.textContent = "♡";
    heart.style.position = "fixed";
    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;
    heart.style.color = "#b85d82";
    heart.style.fontSize = "22px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";
    heart.style.transform = "translate(-50%, -50%)";
    heart.style.transition =
      "transform .8s ease, opacity .8s ease";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform =
        "translate(-50%, -100px) scale(1.4)";
      heart.style.opacity = "0";
    });

    setTimeout(() => {
      heart.remove();
    }, 850);
  });

  /* =========================
     PAGE READY
  ========================= */

  document.documentElement.classList.add("js-ready");
});
