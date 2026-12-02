/* ==========================================================================
   NUWAN CHAMARA PHOTOGRAPHY — MAIN JAVASCRIPT
   ==========================================================================
   Oyata passe photos, videos saha social links lesiyenma update karanna
   puluwan widiyata pahalata wenama CONFIGURATION section ekak hadala thiyenawa.
   ========================================================================== */

/* ==========================================================================
   1. SOCIAL & CONTACT LINKS CONFIGURATION
   (Oyata links maru karanna one nam me tika wenas karanna)
   ========================================================================== */
const SITE_CONFIG = {
  facebookUrl: "https://www.facebook.com/share/1CVT9y8jym/",
  youtubeUrl: "https://www.youtube.com/@NuwanChamaraPhotography", // <-- Obe YouTube channel link eka methana danna
  whatsappNumber: "94770000000", // <-- Country code ekath ekka obe WhatsApp number eka danna (Udaharana: 94771234567, '+' lakuna nathuwa)
  emailAddress: "nuwanchamaraphotography@gmail.com" // <-- Obe Email lipinaya methana danna
};

/* ==========================================================================
   2. PHOTO GALLERY CONFIGURATION (images/ folder eke photos methanin update karanna)
   ==========================================================================
   Aluth photo ekak add karanna:
   1. Obe photo eka "images/" folder ekata copy karanna (e.g., images/my-photo.jpg).
   2. Pahala PHOTO_GALLERY list ekata aluth object ekak ekathu karanna.
   3. Category eka lesa "portraits", "nature", ho "events" denna (filter buttons walata galapenna).
   ========================================================================== */
const PHOTO_GALLERY = [
  {
    src: "images/portrait-2.jpg",
    title: "Shadows & Character",
    category: "portraits", // Category options: "portraits", "nature", "events"
    camera: "50mm f/1.2 · Studio Chiaroscuro",
    description: "Editorial studio portrait shaped with dramatic single-key lighting."
  },
  {
    src: "images/hero-bg.jpg",
    title: "Twilight Ridge Mist",
    category: "nature",
    camera: "24mm f/4 · Dusk Exposure",
    description: "Misty tropical mountain ridges bathed in golden-amber twilight."
  },
  {
    src: "images/event-1.jpg",
    title: "Twilight Vows",
    category: "events",
    camera: "35mm f/1.8 · Documentary Wedding",
    description: "Intimate evening reception under warm ambient fairy lights."
  },
  {
    src: "images/about-nuwan.jpg",
    title: "Behind The Lens",
    category: "portraits",
    camera: "85mm f/1.4 · Rim Light Portrait",
    description: "Photographer portrait captured with warm studio rim lighting."
  },
  {
    src: "images/nature-2.jpg",
    title: "Obsidian Coastline",
    category: "nature",
    camera: "16mm f/8 · Long Exposure",
    description: "Silky ocean motion meeting dramatic coastal rocks at dusk."
  },
  {
    src: "images/event-2.jpg",
    title: "Stage Resonance",
    category: "events",
    camera: "70-200mm f/2.8 · Live Concert",
    description: "Atmospheric stage spotlights and silhouette captured mid-performance."
  }
];

/* ==========================================================================
   3. VIDEO SHOWCASE CONFIGURATION (YouTube & Facebook Embed Links methana danna)
   ==========================================================================
   Oyata karanna thiyenne:
   - "platform": "youtube" ho "facebook" denna.
   - "url": Obe normal YouTube link eka (https://www.youtube.com/watch?v=...)
            ho Facebook video link eka (https://www.facebook.com/.../videos/...)
            paste karanna. Code eka auto embed format ekata harawanawa!
   ========================================================================== */
const VIDEO_SHOWCASE = [
  {
    platform: "youtube",
    title: "Cinematic Showreel — Moments in Motion",
    description: "A curated compilation of wedding films, nature timelapses, and portrait stories.",
    url: "https://www.youtube.com/watch?v=LXb3EKWsInQ", // <-- Methanata obe YouTube video link eka paste karanna
    date: "Featured Film"
  },
  {
    platform: "youtube",
    title: "Misty Highlands — Sri Lanka Travel Film",
    description: "4K atmospheric landscape cinematography filmed across the central hills at dawn.",
    url: "https://www.youtube.com/watch?v=Scxs7L0vhZ4", // <-- Methanata obe YouTube video link eka paste karanna
    date: "Nature & Travel"
  },
  {
    platform: "facebook",
    title: "Evening Wedding Highlights Reel",
    description: "Emotional candid storytelling and golden-hour vows captured for Facebook.",
    url: "https://www.facebook.com/facebook/videos/10153231379946729/", // <-- Methanata obe Facebook video link eka paste karanna
    date: "Facebook Video"
  },
  {
    platform: "facebook",
    title: "Behind the Lens — Live Event Coverage",
    description: "Dynamic concert and cultural stage highlights filmed in low-light cinema mode.",
    url: "https://www.facebook.com/watch/?v=10153231379946729", // <-- Methanata obe Facebook video link eka paste karanna
    date: "Event Film"
  }
];

/* ==========================================================================
   4. HELPER FUNCTIONS (URL Parsers, Lightbox, Filters, Header, Form)
   ========================================================================== */

/**
 * Normalizes any YouTube or Facebook video URL into a safe embed iframe URL.
 */
function buildEmbedUrl(platform, rawUrl) {
  if (!rawUrl) return "";

  if (platform === "youtube") {
    // Already an embed URL
    if (rawUrl.includes("youtube.com/embed/")) return rawUrl;

    let videoId = "";
    try {
      const parsed = new URL(rawUrl);
      if (parsed.hostname.includes("youtu.be")) {
        videoId = parsed.pathname.replace("/", "");
      } else if (parsed.pathname.includes("/shorts/")) {
        videoId = parsed.pathname.split("/shorts/")[1].split("/")[0];
      } else {
        videoId = parsed.searchParams.get("v") || "";
      }
    } catch {
      // Fallback regex if URL constructor fails
      const match = rawUrl.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{6,})/);
      videoId = match ? match[1] : "";
    }

    return videoId
      ? `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`
      : rawUrl;
  }

  if (platform === "facebook") {
    if (rawUrl.includes("facebook.com/plugins/video.php")) return rawUrl;
    const encoded = encodeURIComponent(rawUrl);
    return `https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=false&width=734`;
  }

  return rawUrl;
}

/**
 * Formats category label nicely (e.g., "portraits" -> "Portraits")
 */
function formatCategory(category) {
  if (!category) return "Photography";
  return category.charAt(0).toUpperCase() + category.slice(1);
}

/* ==========================================================================
   5. HEADER SCROLL & MOBILE MENU TOGGLE
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const iconOpen = document.getElementById("menuIconOpen");
  const iconClose = document.getElementById("menuIconClose");

  if (header) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden", !isHidden);
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle("hidden", isHidden);
        iconClose.classList.toggle("hidden", !isHidden);
      }
    });
  }

  // Sync dynamic social links across any element with data-social-link
  document.querySelectorAll("[data-social-link]").forEach((el) => {
    const type = el.getAttribute("data-social-link");
    if (type === "facebook") el.setAttribute("href", SITE_CONFIG.facebookUrl);
    if (type === "youtube") el.setAttribute("href", SITE_CONFIG.youtubeUrl);
    if (type === "whatsapp") {
      el.setAttribute(
        "href",
        `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
          "Hi Nuwan Chamara! I would like to inquire about a photography / videography session."
        )}`
      );
    }
    if (type === "email") {
      el.setAttribute("href", `mailto:${SITE_CONFIG.emailAddress}`);
    }
  });
}

/* ==========================================================================
   6. PHOTO GALLERY & LIGHTBOX POPUP
   ========================================================================== */
let currentFilteredPhotos = [...PHOTO_GALLERY];
let currentLightboxIndex = 0;

function renderPhotoGallery(filter = "all", limit = null) {
  const grid = document.getElementById("photoGalleryGrid");
  if (!grid) return;

  const matching =
    filter === "all"
      ? PHOTO_GALLERY
      : PHOTO_GALLERY.filter((item) => item.category.toLowerCase() === filter.toLowerCase());

  currentFilteredPhotos = limit ? matching.slice(0, limit) : matching;

  if (currentFilteredPhotos.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-16 text-gray-400 border border-white/10 rounded-2xl bg-white/[0.02]">
        <p class="text-lg">No photos found in this category yet.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = currentFilteredPhotos
    .map(
      (photo, index) => `
      <article
        class="photo-card group aspect-[4/5] sm:aspect-[4/4]"
        data-photo-index="${index}"
        tabindex="0"
        role="button"
        aria-label="Open ${photo.title} in lightbox"
      >
        <img
          src="${photo.src}"
          alt="${photo.title}"
          loading="lazy"
          class="w-full h-full object-cover"
        />
        <div class="photo-card-overlay absolute inset-0 flex flex-col justify-between p-5">
          <div class="flex justify-between items-start">
            <span class="px-3 py-1 rounded-full text-xs uppercase tracking-wider font-medium bg-black/60 text-amber-300 border border-amber-400/30 backdrop-blur-md">
              ${formatCategory(photo.category)}
            </span>
            <span class="w-9 h-9 rounded-full bg-black/55 border border-white/15 flex items-center justify-center text-white/90 group-hover:bg-amber-400 group-hover:text-black transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35zM10.5 7.5v6m3-3h-6" />
              </svg>
            </span>
          </div>
          <div>
            <p class="text-xs text-amber-300/90 tracking-wide mb-1">${photo.camera || ""}</p>
            <h3 class="font-display text-2xl font-semibold text-white leading-tight">${photo.title}</h3>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  // Attach click & keyboard open events
  grid.querySelectorAll("[data-photo-index]").forEach((card) => {
    const open = () => {
      const idx = Number(card.getAttribute("data-photo-index"));
      openLightbox(idx);
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function initGalleryFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const grid = document.getElementById("photoGalleryGrid");
  if (!grid) return;

  const limitAttr = grid.getAttribute("data-limit");
  const limit = limitAttr ? parseInt(limitAttr, 10) : null;

  // Initial render
  renderPhotoGallery("all", limit);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filterValue = btn.getAttribute("data-filter");
      renderPhotoGallery(filterValue, limit);
    });
  });
}

function ensureLightboxExists() {
  if (document.getElementById("lightboxModal")) return;

  const modal = document.createElement("div");
  modal.id = "lightboxModal";
  modal.className =
    "lightbox-modal fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Photo Lightbox Preview");

  modal.innerHTML = `
    <button
      id="lightboxClose"
      type="button"
      class="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-amber-400 hover:text-black text-white flex items-center justify-center transition-colors"
      aria-label="Close lightbox"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>

    <button
      id="lightboxPrev"
      type="button"
      class="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-amber-400 hover:text-black text-white flex items-center justify-center transition-colors"
      aria-label="Previous photo"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <button
      id="lightboxNext"
      type="button"
      class="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-amber-400 hover:text-black text-white flex items-center justify-center transition-colors"
      aria-label="Next photo"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </button>

    <div class="lightbox-image-frame max-w-5xl w-full flex flex-col items-center">
      <div class="relative w-full flex justify-center">
        <img
          id="lightboxImg"
          src=""
          alt=""
          class="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl border border-white/10"
        />
      </div>
      <div class="mt-4 text-center max-w-2xl px-4">
        <span id="lightboxBadge" class="inline-block text-xs uppercase tracking-widest text-amber-400 font-semibold mb-1"></span>
        <h3 id="lightboxTitle" class="font-display text-2xl sm:text-3xl text-white font-semibold"></h3>
        <p id="lightboxDesc" class="text-sm text-gray-300 mt-1"></p>
        <p id="lightboxMeta" class="text-xs text-gray-500 mt-1"></p>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Close & Nav listeners
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => navigateLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => navigateLightbox(1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") navigateLightbox(-1);
    if (e.key === "ArrowRight") navigateLightbox(1);
  });
}

function openLightbox(index) {
  ensureLightboxExists();
  const photo = currentFilteredPhotos[index];
  if (!photo) return;

  currentLightboxIndex = index;
  updateLightboxContent(photo);

  const modal = document.getElementById("lightboxModal");
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const modal = document.getElementById("lightboxModal");
  if (!modal) return;
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

function navigateLightbox(step) {
  if (currentFilteredPhotos.length === 0) return;
  currentLightboxIndex =
    (currentLightboxIndex + step + currentFilteredPhotos.length) % currentFilteredPhotos.length;
  updateLightboxContent(currentFilteredPhotos[currentLightboxIndex]);
}

function updateLightboxContent(photo) {
  document.getElementById("lightboxImg").src = photo.src;
  document.getElementById("lightboxImg").alt = photo.title;
  document.getElementById("lightboxBadge").textContent = formatCategory(photo.category);
  document.getElementById("lightboxTitle").textContent = photo.title;
  document.getElementById("lightboxDesc").textContent = photo.description || "";
  document.getElementById("lightboxMeta").textContent = `${photo.camera || ""} · ${
    currentLightboxIndex + 1
  } / ${currentFilteredPhotos.length}`;
}

/* ==========================================================================
   7. VIDEO SHOWCASE RENDERER (YouTube & Facebook)
   ========================================================================== */
function renderVideoShowcase() {
  const grid = document.getElementById("videoShowcaseGrid");
  if (!grid) return;

  const limitAttr = grid.getAttribute("data-limit");
  const limit = limitAttr ? parseInt(limitAttr, 10) : null;
  const videos = limit ? VIDEO_SHOWCASE.slice(0, limit) : VIDEO_SHOWCASE;

  grid.innerHTML = videos
    .map((video) => {
      const embedUrl = buildEmbedUrl(video.platform, video.url);
      const isFb = video.platform === "facebook";
      const badgeClass = isFb
        ? "bg-blue-500/15 text-blue-300 border-blue-400/30"
        : "bg-red-500/15 text-red-300 border-red-400/30";
      const platformLabel = isFb ? "Facebook Video" : "YouTube";

      return `
      <article class="video-card flex flex-col">
        <div class="video-embed-wrapper">
          <iframe
            src="${embedUrl}"
            title="${video.title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
            loading="lazy"
          ></iframe>
        </div>
        <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-1 rounded-full text-xs font-medium border ${badgeClass}">
                ${platformLabel}
              </span>
              <span class="text-xs text-gray-400">${video.date || ""}</span>
            </div>
            <h3 class="font-display text-2xl font-semibold text-white mb-2">${video.title}</h3>
            <p class="text-sm text-gray-400 leading-relaxed">${video.description || ""}</p>
          </div>
          <div class="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
            <span class="text-xs text-gray-500">HD Cinema Stream</span>
            <a
              href="${video.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="text-xs font-medium text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
            >
              Open Original
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </div>
        </div>
      </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   8. CONTACT FORM HANDLER (Client-Side Validation + WhatsApp / Email Action)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const feedback = document.getElementById("formFeedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const service = document.getElementById("contactService").value;
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !message) {
      feedback.className = "mt-4 p-4 rounded-xl bg-red-500/10 border border-red-400/30 text-red-200 text-sm";
      feedback.textContent = "Please fill in your name, email/phone, and message before sending.";
      feedback.classList.remove("hidden");
      return;
    }

    // Build a ready-to-send WhatsApp link for instant follow-up
    const waText = `Hello Nuwan Chamara!%0A*Name:* ${encodeURIComponent(name)}%0A*Contact:* ${encodeURIComponent(
      email
    )}%0A*Shoot Type:* ${encodeURIComponent(service)}%0A*Message:* ${encodeURIComponent(message)}`;
    const waHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${waText}`;

    feedback.className =
      "mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-200 text-sm space-y-2";
    feedback.innerHTML = `
      <p class="font-semibold text-emerald-300">Thank you, ${name}! Your inquiry is ready.</p>
      <p class="text-xs text-emerald-200/80">Because this static portfolio runs without a server, click below to deliver your message directly via WhatsApp or Email:</p>
      <div class="flex flex-wrap gap-3 pt-1">
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg bg-emerald-500 text-black font-semibold text-xs hover:bg-emerald-400 transition">
          Send via WhatsApp
        </a>
        <a href="mailto:${SITE_CONFIG.emailAddress}?subject=${encodeURIComponent(
          "Booking Inquiry: " + service
        )}&body=${encodeURIComponent(`Name: ${name}\nContact: ${email}\n\n${message}`)}" class="px-4 py-2 rounded-lg bg-white/10 text-white font-medium text-xs hover:bg-white/20 transition">
          Send via Email
        </a>
      </div>
    `;
    feedback.classList.remove("hidden");
    form.reset();
  });
}

/* ==========================================================================
   9. SCROLL REVEAL OBSERVER
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (elements.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   10. BOOTSTRAP ON DOM READY
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initGalleryFilters();
  renderVideoShowcase();
  initContactForm();
  initScrollReveal();
});
