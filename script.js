(() => {
  'use strict';

  const SPACES = [
    {
      id: 'grand-hall',
      category: 'stage',
      badge: 'UP TO 500+ GUESTS',
      kicker: 'MAIN BANQUET',
      title: 'Grand Coffered Hall',
      portrait: './4%20Seasons%20saari%20images%20zip/phone/01-hero-hall-phone.jpg',
      landscape: './4%20Seasons%20saari%20images%20zip/desktop/01-hero-hall.jpg',
      desc: 'Expansive pillar-free hall beneath warm recessed gold ceiling coffers, framed with plush teal velvet sofas, crisp round dining tables, and a sweeping red carpet aisle.',
      meta: 'Capacity: 150–500+ guests · Centralized AC · Full stage visibility'
    },
    {
      id: 'night-entry',
      category: 'arrival',
      badge: 'EVENING LIGHTING',
      kicker: 'ARRIVAL FACADE',
      title: 'Illuminated Night Entry',
      portrait: './4%20Seasons%20saari%20images%20zip/phone/02-entrance-night-phone.jpg',
      landscape: './4%20Seasons%20saari%20images%20zip/desktop/02-entrance-night.jpg',
      desc: 'Warm fairy lights, floral rose-and-marigold arch pillars, red carpet steps, and etched jali glass doors create a memorable evening arrival for baraat and VIP welcomes.',
      meta: 'Evening ambiance · Grand portico · Red carpet welcome'
    },
    {
      id: 'wedding-stage',
      category: 'stage',
      badge: 'CUSTOM FLORALS',
      kicker: 'CEREMONY FOCAL POINT',
      title: 'Royal Carved Mandap Stage',
      portrait: './4%20Seasons%20saari%20images%20zip/phone/03-wedding-stage-phone.jpg',
      landscape: './4%20Seasons%20saari%20images%20zip/desktop/03-wedding-stage.jpg',
      desc: 'Ornate gold arch backdrops dressed in fresh blush roses, marigold borders, warm curtain fairy lights, and a sculpted royal sofa elevated for crystal-clear photography.',
      meta: 'Elevated stage · Warm pin-spots · Floral customization'
    },
    {
      id: 'buffet-pavilion',
      category: 'dining',
      badge: 'LIVE COUNTERS',
      kicker: 'HOSPITALITY & FEAST',
      title: 'Royal Buffet Pavilion',
      portrait: './4%20Seasons%20saari%20images%20zip/phone/04-buffet-phone.jpg',
      landscape: './4%20Seasons%20saari%20images%20zip/desktop/04-buffet.jpg',
      desc: 'Generous chafing stations and live bread & chaat counters dressed in embroidered brocade and marigold garlands, positioned for smooth guest flow without crowding.',
      meta: 'Dual-lane service · Live tawa & tandoor · Brass accents'
    },
    {
      id: 'birthday-arch',
      category: 'stage',
      badge: 'FAMILY MILESTONES',
      kicker: 'PARTY STYLING',
      title: 'Milestone Balloon Arch',
      portrait: './4%20Seasons%20saari%20images%20zip/phone/05-birthday-family-phone.jpg',
      landscape: './4%20Seasons%20saari%20images%20zip/desktop/05-birthday-family.jpg',
      desc: 'Playful pastel-pink and metallic-gold balloon arches paired with tiered floral cake tables, fairy-lit dessert displays, and comfortable family sofa clusters.',
      meta: 'Ideal for 80–300 guests · Custom theme arches · Kid-friendly'
    },
    {
      id: 'day-portico',
      category: 'arrival',
      badge: 'DAYLIGHT VENUE',
      kicker: 'MORNING PHERE & ARRIVAL',
      title: 'Sunlit Bougainvillea Portico',
      portrait: './4%20Seasons%20saari%20images%20zip/phone/06-exterior-day-phone.jpg',
      landscape: './4%20Seasons%20saari%20images%20zip/desktop/06-exterior-day.jpg',
      desc: 'Ivory classical architecture framed by vibrant magenta bougainvillea and marigold festoons—designed for bright daytime weddings, haldi welcomes, and courtyard portraits.',
      meta: 'Natural daylight · Covered portico · Valet drop-off'
    },
    {
      id: 'table-setting',
      category: 'dining',
      badge: 'GOLD & CRYSTAL',
      kicker: 'BANQUET SEATING',
      title: 'Draped Round Tableware',
      portrait: './4%20Seasons%20saari%20images%20zip/phone/07-table-setting-phone.jpg',
      landscape: './4%20Seasons%20saari%20images%20zip/desktop/07-table-setting.jpg',
      desc: 'Ivory linens, engraved gold charger plates, faceted crystal goblets, and fresh pink-rose & marigold centerpieces curated for formal sit-down dining.',
      meta: '8–10 guests per table · VIP sofa clusters · Dedicated servers'
    },
    {
      id: 'brass-feast',
      category: 'dining',
      badge: 'CHEF CURATED',
      kicker: 'CULINARY CRAFT',
      title: 'Brass-Ware Royal Thali',
      portrait: './4%20Seasons%20saari%20images%20zip/phone/08-dining-closeup-phone.jpg',
      landscape: './4%20Seasons%20saari%20images%20zip/desktop/08-dining-closeup.jpg',
      desc: 'Slow-simmered paneer & makhani gravies, blistered garlic naan, chilled kesar-pista lassi, and aromatic raita served hot in traditional brass bowls.',
      meta: '100% pure veg & Jain options · Custom tasting prior to booking'
    },
    {
      id: 'aisle-view',
      category: 'stage',
      badge: 'SIGNATURE WALK',
      kicker: 'ARCHITECTURAL AXIS',
      title: 'Red Carpet Ceremonial Aisle',
      portrait: './4%20Seasons%20saari%20images%20zip/phone/09-aisle-portrait-phone.jpg',
      landscape: './4%20Seasons%20saari%20images%20zip/desktop/09-aisle-portrait.jpg',
      desc: 'A straight ceremonial spine from the carved glass doors directly to the golden stage—built for grand bridal entries and unobstructed blessing views.',
      meta: 'Clear sightlines · Acoustic balance · Ambient warm dimming'
    }
  ];

  const ROUTE_PRESETS = [
    { code: 'WED', sub: 'Royal Mandap & Stage', seats: '500+' },
    { code: 'REC', sub: 'Evening Gala & Lounge', seats: '450' },
    { code: 'BDY', sub: 'Balloon Arch & Cake Lawn', seats: '250' },
    { code: 'FST', sub: 'Brass Buffet & Dining', seats: '350' }
  ];

  const CELEBRATION_PANES = [
    {
      badge: '4 SEASONS ARRIVAL',
      title: 'The Fairyland Portico',
      img: './4%20Seasons%20saari%20images%20zip/desktop/02-entrance-night.jpg',
      desc: 'Warm fairy lights, floral rose-and-marigold arch pillars, etched jali doors, and red carpet welcome steps set an unforgettable evening welcome.',
      meta: 'Evening ambiance · Grand baraat portico · Red carpet arrival'
    },
    {
      badge: 'CEREMONY FOCAL POINT',
      title: 'Carved Gold Mandap',
      img: './4%20Seasons%20saari%20images%20zip/desktop/03-wedding-stage.jpg',
      desc: 'Our signature stage pairs hand-finished gold arches with dense blush-rose garlands, warm fairy curtain lights, and plush bridal seating for cinematic photography.',
      meta: 'Grand Stage · Up to 500+ guests · Custom floral palettes'
    },
    {
      badge: 'CHEF CURATED',
      title: 'Royal Brass Feast',
      img: './4%20Seasons%20saari%20images%20zip/desktop/08-dining-closeup.jpg',
      desc: 'Slow-simmered paneer & makhani gravies, blistered garlic naan, festive chaat, and chilled kesar-pista lassi served hot in traditional brass bowls.',
      meta: 'In-house kitchen · 100% pure veg & Jain dining · Custom tastings'
    },
    {
      badge: 'HOSPITALITY & FEAST',
      title: 'Buffet Pavilion',
      img: './4%20Seasons%20saari%20images%20zip/desktop/04-buffet.jpg',
      desc: 'Generous chafing stations and live bread & chaat counters dressed in embroidered brocade and marigold garlands, arranged for effortless guest flow.',
      meta: 'Dual-lane service · Live tawa & tandoor counters · Zero crowding'
    },
    {
      badge: 'DAYLIGHT VENUE',
      title: 'Bougainvillea Courtyard',
      img: './4%20Seasons%20saari%20images%20zip/desktop/06-exterior-day.jpg',
      desc: 'Ivory classical architecture framed by vibrant magenta bougainvillea and marigold festoons—designed for bright daytime weddings and haldi welcomes.',
      meta: 'Natural daylight · Covered portico · Valet drop-off'
    },
    {
      badge: 'GOLD & CRYSTAL',
      title: 'Draped Tableware',
      img: './4%20Seasons%20saari%20images%20zip/desktop/07-table-setting.jpg',
      desc: 'Ivory linens, engraved gold charger plates, faceted crystal goblets, and fresh pink-rose & marigold centerpieces curated for formal sit-down dining.',
      meta: '8–10 guests per table · VIP sofa clusters · Dedicated servers'
    },
    {
      badge: 'FAMILY MILESTONES',
      title: 'Birthday & Ring Galas',
      img: './4%20Seasons%20saari%20images%20zip/desktop/05-birthday-family.jpg',
      desc: 'Blush-and-gold balloon arches paired with tiered floral cake tables, fairy-lit dessert displays, and cozy family lounge clusters for milestone gatherings.',
      meta: 'Family Lounge · 80 to 300 guests · Custom theme installations'
    },
    {
      badge: 'MAIN BANQUET',
      title: 'Grand Coffered Hall',
      img: './4%20Seasons%20saari%20images%20zip/desktop/01-hero-hall.jpg',
      desc: 'Expansive pillar-free centrally air-conditioned hall beneath recessed gold ceiling coffers, teal velvet sofas, round dining tables, and a sweeping red carpet aisle.',
      meta: 'Capacity: 150–500+ guests · Full stage visibility · Centralized AC'
    },
    {
      badge: 'SIGNATURE WALK',
      title: 'Red Carpet Aisle',
      img: './4%20Seasons%20saari%20images%20zip/desktop/09-aisle-portrait.jpg',
      desc: 'A straight ceremonial spine from the carved glass doors directly to the golden stage—built for grand bridal entries and unobstructed blessing views.',
      meta: 'Clear sightlines · Acoustic balance · Ambient warm dimming'
    }
  ];

  const state = {
    routeIdx: 0,
    activeFilter: 'all',
    occasion: 'Wedding',
    ambience: 'Evening Gala',
    guests: 250,
    dining: 'Royal Veg',
    lightboxItems: [],
    lightboxIndex: 0
  };

  // DOM Elements
  const navbar = document.getElementById('navbar');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const heroRunway = document.getElementById('hero');
  const heroMediaLayer = document.getElementById('heroMediaLayer');
  const heroCanvas = document.getElementById('heroCanvas');
  const heroCtx = heroCanvas ? heroCanvas.getContext('2d', { alpha: false }) : null;
  const heroVideoScrim = document.getElementById('heroVideoScrim');
  const heroMastheadScrim = document.getElementById('heroMastheadScrim');
  const heroMastheadUi = document.getElementById('heroMastheadUi');
  const heroMastheadGrid = document.getElementById('heroMastheadGrid');
  const mastheadTopLine = document.getElementById('mastheadTopLine');
  const portalFrame = document.getElementById('portalFrame');
  const portalSpacer = document.querySelector('.hero-portal-spacer');
  const heroInitialUi = document.getElementById('heroInitialUi');
  const heroSplitLeft = document.getElementById('heroSplitLeft');
  const heroSplitRight = document.getElementById('heroSplitRight');
  const heroExpandedUi = document.getElementById('heroExpandedUi');
  const heroMagentaLedge = document.getElementById('heroMagentaLedge');
  const heroDomeCurtain = document.getElementById('heroDomeCurtain');
  const domeCenterStage = document.getElementById('domeCenterStage');

  const routeCycler = document.getElementById('routeCycler');
  const routeTargetCode = document.getElementById('routeTargetCode');
  const routeTargetSub = document.getElementById('routeTargetSub');
  const routeCapacityVal = document.getElementById('routeCapacityVal');

  const spacesRunway = document.getElementById('spaces');
  const spacesRail = document.getElementById('spacesRail');
  const spacesCards = document.getElementById('spacesCards');
  const spacesProgressFill = document.getElementById('spacesProgressFill');
  const spacesPrevBtn = document.getElementById('spacesPrevBtn');
  const spacesNextBtn = document.getElementById('spacesNextBtn');

  const moodDeckTrack = document.getElementById('moodDeckTrack');
  const moodPrevBtn = document.getElementById('moodPrevBtn');
  const moodNextBtn = document.getElementById('moodNextBtn');

  const guestCountDisplay = document.getElementById('guestCountDisplay');
  const guestsMinus = document.getElementById('guestsMinus');
  const guestsPlus = document.getElementById('guestsPlus');
  const showPlanBtn = document.getElementById('showPlanBtn');
  const plannerResults = document.getElementById('plannerResults');
  const plannerResultsHeading = document.getElementById('plannerResultsHeading');
  const plannerResultsGrid = document.getElementById('plannerResultsGrid');

  const bookingModal = document.getElementById('bookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingFeedback = document.getElementById('bookingFeedback');
  const bookOccasion = document.getElementById('bookOccasion');
  const bookNotes = document.getElementById('bookNotes');

  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxBadge = document.getElementById('lightboxBadge');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxBookBtn = document.getElementById('lightboxBookBtn');

  const callbackForm = document.getElementById('callbackForm');
  const callbackInput = document.getElementById('callbackInput');
  const callbackFeedback = document.getElementById('callbackFeedback');

  // Helpers
  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // Mobile Menu
  mobileMenuToggle?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    mobileMenuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  });

  mobileDrawer?.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    });
  });

  // Hero Route Preset Cycler
  function setRoutePreset(idx) {
    state.routeIdx = idx % ROUTE_PRESETS.length;
    const preset = ROUTE_PRESETS[state.routeIdx];
    routeTargetCode.textContent = preset.code;
    routeTargetSub.textContent = preset.sub;
    routeCapacityVal.textContent = preset.seats;
  }

  routeCycler?.addEventListener('click', () => {
    setRoutePreset(state.routeIdx + 1);
  });

  setInterval(() => {
    if (window.scrollY < 80) {
      setRoutePreset(state.routeIdx + 1);
    }
  }, 3600);

  // 60fps 1080p AI-HD Scroll-Driven WebP Frame Sequence Engine
  const TOTAL_FRAMES = 596;
  const FRAME_PREFIX = './4seasons-hero-frames-ai-hd/hero-frames/frames-ai-hd/frame_';
  const frames = new Array(TOTAL_FRAMES).fill(null);
  const frameRequested = new Array(TOTAL_FRAMES).fill(false);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let targetFrameFloat = 0;
  let currentFrameFloat = 0;
  let lastDrawnIdx = -1;
  let canvasW = 0;
  let canvasH = 0;
  let lerpLoopActive = false;

  function resizeHeroCanvas() {
    if (!heroCanvas || !heroMediaLayer) return;
    const rect = heroMediaLayer.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (w !== canvasW || h !== canvasH) {
      canvasW = w;
      canvasH = h;
      heroCanvas.width = w;
      heroCanvas.height = h;
      lastDrawnIdx = -1;
      drawCanvasFrame(Math.round(currentFrameFloat));
    }
  }

  function findReadyFrame(targetIdx) {
    const clamped = clamp(targetIdx, 0, TOTAL_FRAMES - 1);
    const exact = frames[clamped];
    if (exact && exact.complete && exact.naturalWidth > 0) return exact;
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const fwd = clamped + offset;
      if (fwd < TOTAL_FRAMES && frames[fwd]?.complete && frames[fwd].naturalWidth > 0) {
        return frames[fwd];
      }
      const bwd = clamped - offset;
      if (bwd >= 0 && frames[bwd]?.complete && frames[bwd].naturalWidth > 0) {
        return frames[bwd];
      }
    }
    return null;
  }

  function drawCanvasFrame(idx) {
    if (!heroCtx || !canvasW || !canvasH) return;
    const img = findReadyFrame(idx);
    if (!img) return;
    const imgIndex = frames.indexOf(img);
    if (imgIndex === lastDrawnIdx && lastDrawnIdx !== -1) return;
    lastDrawnIdx = imgIndex;

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const imgRatio = iw / ih;
    const cRatio = canvasW / canvasH;
    let dw, dh, dx, dy;
    if (cRatio > imgRatio) {
      dw = canvasW;
      dh = canvasW / imgRatio;
      dx = 0;
      dy = (canvasH - dh) / 2;
    } else {
      dh = canvasH;
      dw = canvasH * imgRatio;
      dx = (canvasW - dw) / 2;
      dy = 0;
    }
    heroCtx.drawImage(img, dx, dy, dw, dh);
  }

  function loadSingleFrame(idx) {
    if (idx < 0 || idx >= TOTAL_FRAMES || frameRequested[idx]) {
      return Promise.resolve();
    }
    frameRequested[idx] = true;
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        frames[idx] = img;
        if (idx === 0 || Math.abs(idx - Math.round(currentFrameFloat)) <= 2) {
          lastDrawnIdx = -1;
          drawCanvasFrame(Math.round(currentFrameFloat));
        }
        resolve();
      };
      img.onerror = () => resolve();
      img.src = `${FRAME_PREFIX}${String(idx + 1).padStart(4, '0')}.webp`;
    });
  }

  async function runQueue(indices, concurrency) {
    let cursor = 0;
    async function worker() {
      while (cursor < indices.length) {
        const nextIdx = indices[cursor++];
        await loadSingleFrame(nextIdx);
      }
    }
    const workers = Array.from({ length: Math.min(concurrency, indices.length) }, worker);
    await Promise.all(workers);
  }

  async function preloadHeroFrames() {
    const isMobileOrLowMem =
      window.innerWidth < 768 || (navigator.deviceMemory && navigator.deviceMemory < 4);

    // Pass 1: First frame, end frame, opening frames, plus coarse keyframes across full walkthrough
    const pass1 = [0, TOTAL_FRAMES - 1];
    for (let i = 1; i < 24; i++) pass1.push(i);
    for (let i = 36; i < TOTAL_FRAMES; i += 12) pass1.push(i);
    await runQueue(pass1, 8);

    // Pass 2: Stride-2 (desktop 30fps) or stride-3 (mobile memory-safe 1080p HD)
    const pass2Step = isMobileOrLowMem ? 3 : 2;
    const pass2 = [];
    for (let i = 0; i < TOTAL_FRAMES; i += pass2Step) {
      if (!frameRequested[i]) pass2.push(i);
    }
    await runQueue(pass2, 6);

    // Pass 3: Fill odd frames on high-memory desktop devices for full 60fps 1080p
    const highMemDesktop =
      window.innerWidth >= 1024 && (!navigator.deviceMemory || navigator.deviceMemory >= 8);
    if (highMemDesktop) {
      const pass3 = [];
      for (let i = 1; i < TOTAL_FRAMES; i += 2) {
        if (!frameRequested[i]) pass3.push(i);
      }
      await runQueue(pass3, 3);
    }
  }

  function stepFrameLerp() {
    if (prefersReducedMotion) {
      currentFrameFloat = targetFrameFloat;
      drawCanvasFrame(Math.round(currentFrameFloat));
      lerpLoopActive = false;
      return;
    }
    const diff = targetFrameFloat - currentFrameFloat;
    if (Math.abs(diff) <= 0.03) {
      currentFrameFloat = targetFrameFloat;
      drawCanvasFrame(Math.round(currentFrameFloat));
      lerpLoopActive = false;
      return;
    }
    currentFrameFloat += diff * 0.08;
    drawCanvasFrame(Math.round(currentFrameFloat));
    requestAnimationFrame(stepFrameLerp);
  }

  function startLerpLoop() {
    if (!lerpLoopActive) {
      lerpLoopActive = true;
      requestAnimationFrame(stepFrameLerp);
    }
  }

  // Scroll-Driven Hero Portal + Spaces Rail
  let spacesMaxTranslate = 0;

  const spacesSticky = document.querySelector('.spaces-sticky');

  function computeSpacesLayout() {
    if (!spacesRunway || !spacesRail) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw <= 980 && spacesCards) {
      spacesRail.style.transform = '';
      const stickyH = spacesSticky ? spacesSticky.offsetHeight : vh;
      const padLeft = vw <= 600 ? 16 : 24;
      spacesMaxTranslate = Math.max(0, spacesCards.scrollWidth - (vw - padLeft));
      spacesRunway.style.height = `${Math.round(stickyH + spacesMaxTranslate * 1.1)}px`;
      return;
    }
    if (spacesCards) {
      spacesCards.style.transform = '';
    }
    const railWidth = spacesRail.scrollWidth;
    spacesMaxTranslate = Math.max(0, railWidth - vw + 48);
    spacesRunway.style.height = `${Math.round(vh + spacesMaxTranslate * 1.15)}px`;
  }

  const heroSticky = document.querySelector('.hero-sticky');

  let navDarkHero = false;
  let navDarkArch = false;
  function syncNavbarContrast() {
    if (navDarkHero || navDarkArch) {
      navbar.classList.add('navbar--dark');
    } else {
      navbar.classList.remove('navbar--dark');
    }
  }

  function updateHeroPortal() {
    if (!heroRunway || !heroSticky || !heroMediaLayer || !portalSpacer || !portalFrame) return;

    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const runwayTop = heroRunway.offsetTop;
    const maxScroll = Math.max(1, heroRunway.offsetHeight - vh);
    const p = clamp((window.scrollY - runwayTop) / maxScroll, 0, 1);

    // Measure spacer rect and container bounds using stickyRect (excludes scrollbar width!)
    const stickyRect = heroSticky.getBoundingClientRect();
    const sw = stickyRect.width || document.documentElement.clientWidth;
    const sh = stickyRect.height || window.innerHeight;
    const spacerRect = portalSpacer.getBoundingClientRect();
    const w0 = spacerRect.width || clamp(sw * 0.21, 230, 315);
    const h0 = spacerRect.height || clamp(sh * 0.47, 320, 450);
    const cx = spacerRect.left - stickyRect.left + w0 / 2;
    const cy = spacerRect.top - stickyRect.top + h0 / 2;

    const top0 = clamp(cy - h0 / 2, 0, sh);
    const left0 = clamp(cx - w0 / 2, 0, sw);
    const right0 = clamp(sw - (cx + w0 / 2), 0, sw);
    const bottom0 = clamp(sh - (cy + h0 / 2), 0, sh);
    const r0 = Math.min(w0, h0) / 2;

    // Fade out initial flanking text & bottom bar first, then expand portal cleanly
    const initialFade = clamp(1 - p / 0.05, 0, 1);
    heroInitialUi.style.opacity = initialFade.toFixed(3);
    heroInitialUi.style.pointerEvents = initialFade > 0.15 ? 'auto' : 'none';

    const splitOffset = lerp(0, 120, clamp(p / 0.07, 0, 1));
    heroSplitLeft.style.transform = `translate3d(${-splitOffset}px, 0, 0)`;
    heroSplitRight.style.transform = `translate3d(${splitOffset}px, 0, 0)`;

    // Expand portal window smoothly from p=0.03 to p=0.14
    const expandT = easeInOutCubic(clamp((p - 0.03) / 0.11, 0, 1));
    const top = lerp(top0, 0, expandT);
    const right = lerp(right0, 0, expandT);
    const bottom = lerp(bottom0, 0, expandT);
    const left = lerp(left0, 0, expandT);
    const radius = lerp(r0, 0, expandT);

    heroMediaLayer.style.clipPath = `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round ${radius.toFixed(1)}px)`;

    // Map scroll progress (p=0.19 -> p=0.68) to frame 0..595 with lerp smoothing
    const flyP = clamp((p - 0.19) / 0.49, 0, 1);
    targetFrameFloat = flyP * (TOTAL_FRAMES - 1);
    startLerpLoop();

    // Frame the full "4 SEASONS" marquee sign + lit portico doorway cleanly inside closed portal, then expand to 1:1
    if (heroCanvas) {
      const isPortrait = sw < sh;
      const scaleT = Math.min(1, expandT * 1.35);
      const minScale = isPortrait ? clamp((w0 + 24) / Math.max(1, sw), 0.68, 0.76) : 0.68;
      const portalBiasPct = isPortrait ? clamp(((cy - sh * 0.5) / sh) * 100 - 5.2, -16, 4) : 2.6;
      const canvasScale = lerp(minScale, 1, scaleT);
      const canvasShiftY = lerp(portalBiasPct, 0, scaleT);
      heroCanvas.style.transform = `translate3d(0, ${canvasShiftY.toFixed(2)}%, 0) scale(${canvasScale.toFixed(4)})`;
    }

    // Lock Portal Frame Bezel directly to the current expanded portal bounds so it never floats inside
    const currentW = Math.max(1, sw - left - right);
    const currentH = Math.max(1, sh - top - bottom);
    const currentCx = left + currentW / 2;
    const currentCy = top + currentH / 2;
    portalFrame.style.width = `${Math.max(1, currentW - 2).toFixed(1)}px`;
    portalFrame.style.height = `${Math.max(1, currentH - 2).toFixed(1)}px`;
    portalFrame.style.left = `${currentCx.toFixed(1)}px`;
    portalFrame.style.top = `${currentCy.toFixed(1)}px`;
    portalFrame.style.borderRadius = `${radius.toFixed(1)}px`;
    portalFrame.style.opacity = clamp(1 - (expandT - 0.7) / 0.3, 0, 1).toFixed(3);
    portalFrame.style.transform = 'translate(-50%, -50%)';

    // Fullscreen Entry Display Masthead ("4 SEASONS / BANQUET HALL / Patna") enters cleanly as portal opens,
    // holds over the facade, and rises up off the top edge as soon as the walkthrough scene begins
    const mastIn = easeInOutCubic(clamp((p - 0.09) / 0.06, 0, 1));
    const mastOut = easeInOutCubic(clamp((p - 0.19) / 0.14, 0, 1));
    const mastOpacity = mastIn * (1 - clamp((mastOut - 0.52) / 0.48, 0, 1));
    const mastGridLift = lerp(26, 0, mastIn) - mastOut * sh * 0.46;
    const mastTopExtraLift = -mastOut * sh * 0.14;
    if (heroMastheadScrim) {
      heroMastheadScrim.style.opacity = (mastIn * (1 - clamp(mastOut * 1.15, 0, 1))).toFixed(3);
    }
    if (heroMastheadUi) {
      heroMastheadUi.style.opacity = mastOpacity.toFixed(3);
    }
    if (heroMastheadGrid) {
      heroMastheadGrid.style.transform = `translate3d(0, ${mastGridLift.toFixed(1)}px, 0)`;
    }
    if (mastheadTopLine) {
      mastheadTopLine.style.transform = `translate3d(0, ${mastTopExtraLift.toFixed(1)}px, 0)`;
    }

    // Stage Arrival Overlay ("Where Patna Celebrates" + Call Button) rises cleanly and fades before dome covers it
    const revealIn = easeInOutCubic(clamp((p - 0.56) / 0.11, 0, 1));
    const revealOut = 1 - clamp((p - 0.78) / 0.09, 0, 1);
    const stageOpacity = revealIn * revealOut;
    heroVideoScrim.style.opacity = revealIn.toFixed(3);
    heroExpandedUi.style.opacity = stageOpacity.toFixed(3);
    heroExpandedUi.style.pointerEvents = stageOpacity > 0.55 ? 'auto' : 'none';
    heroExpandedUi.style.transform = `translate3d(0, ${lerp(28, 0, revealIn).toFixed(1)}px, 0)`;

    // Post-Hero Magenta Ledge slides into bottom 15vh (Image 1)
    const ledgeT = easeInOutCubic(clamp((p - 0.65) / 0.08, 0, 1));
    if (heroMagentaLedge) {
      heroMagentaLedge.style.transform = `translate3d(0, ${((1 - ledgeT) * 100).toFixed(2)}%, 0)`;
    }

    // Curved Alabaster Dome rises from bottom center over hero (Images 1 -> 4)
    const domeT = easeInOutCubic(clamp((p - 0.69) / 0.28, 0, 1));
    const isPortraitScreen = sw < sh;
    const domeTopVh = lerp(102, isPortraitScreen ? -5 : -22, domeT);
    const cornerBlend = clamp((p - (isPortraitScreen ? 0.90 : 0.94)) / 0.08, 0, 1);
    const rPct = lerp(50, 0, cornerBlend).toFixed(1);
    if (heroDomeCurtain) {
      heroDomeCurtain.style.transform = `translate3d(-50%, ${domeTopVh.toFixed(2)}vh, 0)`;
      heroDomeCurtain.style.borderRadius = `${rPct}% ${rPct}% 0 0`;
    }
    if (domeCenterStage) {
      const innerT = easeInOutCubic(clamp((p - 0.78) / 0.14, 0, 1));
      domeCenterStage.style.opacity = innerT.toFixed(3);
      domeCenterStage.style.pointerEvents = innerT > 0.55 ? 'auto' : 'none';
      domeCenterStage.style.transform = `translate3d(0, ${lerp(28, 0, innerT).toFixed(1)}px, 0)`;
    }

    // Navbar switches to dark-ink mode again as soon as white dome passes behind top bar
    const heroExitY = runwayTop + heroRunway.offsetHeight - 68;
    const domeAboveNavbar = domeTopVh <= 8;
    navDarkHero = p >= 0.10 && !domeAboveNavbar && window.scrollY < heroExitY;
  }

  const archSection = document.getElementById('architecture');
  const archSticky = document.getElementById('archSticky');
  const archSplitBox = document.getElementById('archSplitBox');
  const archHalfLeft = document.getElementById('archHalfLeft');
  const archHalfRight = document.getElementById('archHalfRight');
  const archFullLayer = document.getElementById('archFullLayer');
  const archScrim = document.getElementById('archScrim');
  const archIntro = document.getElementById('archIntro');
  const archHint = document.getElementById('archHint');
  const archTitle = document.getElementById('archTitle');
  const archCaption = document.getElementById('archCaption');

  function updateArchitectureSequence() {
    if (!archSection || !archSticky || !archSplitBox || !archFullLayer) return;

    const vh = window.innerHeight;
    const runwayTop = archSection.offsetTop;
    const maxScroll = Math.max(1, archSection.offsetHeight - vh);
    const p = clamp((window.scrollY - runwayTop) / maxScroll, 0, 1);

    const stickyRect = archSticky.getBoundingClientRect();
    const sw = stickyRect.width || document.documentElement.clientWidth;
    const sh = stickyRect.height || vh;
    const boxRect = archSplitBox.getBoundingClientRect();
    const top0 = clamp(boxRect.top - stickyRect.top, 0, sh);
    const left0 = clamp(boxRect.left - stickyRect.left, 0, sw);
    const right0 = clamp(stickyRect.right - boxRect.right, 0, sw);
    const bottom0 = clamp(stickyRect.bottom - boxRect.bottom, 0, sh);
    const midFromLeft = left0 + (sw - left0 - right0) / 2;

    // Phase 1 & 2: Staggered halves align vertically (0 -> 0.24), then merge horizontally (0.24 -> 0.38)
    const alignT = easeInOutCubic(clamp(p / 0.24, 0, 1));
    const mergeT = easeInOutCubic(clamp((p - 0.24) / 0.14, 0, 1));
    const maxYOffset = prefersReducedMotion ? 0 : sw <= 760 ? 20 : 40;
    const offsetY = prefersReducedMotion ? 0 : lerp(maxYOffset, 0, alignT);
    const offsetX = prefersReducedMotion ? 0 : lerp(6, 0, mergeT);

    const inSplitPhase = p < 0.38 && !prefersReducedMotion;
    if (archHalfLeft && archHalfRight) {
      archHalfLeft.style.opacity = inSplitPhase ? '1' : '0';
      archHalfRight.style.opacity = inSplitPhase ? '1' : '0';
      if (inSplitPhase) {
        archHalfLeft.style.clipPath = `inset(${top0.toFixed(1)}px ${(sw - midFromLeft).toFixed(1)}px ${bottom0.toFixed(1)}px ${left0.toFixed(1)}px)`;
        archHalfLeft.style.transform = `translate3d(${(-offsetX).toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
        archHalfRight.style.clipPath = `inset(${top0.toFixed(1)}px ${right0.toFixed(1)}px ${bottom0.toFixed(1)}px ${midFromLeft.toFixed(1)}px)`;
        archHalfRight.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${(-offsetY).toFixed(1)}px, 0)`;
      }
    }

    // Phase 3: Merged framed photo expands cleanly to full 100vw x 100svh (0.38 -> 0.62)
    const expandT = prefersReducedMotion
      ? 1
      : easeInOutCubic(clamp((p - 0.38) / 0.24, 0, 1));
    archFullLayer.style.opacity = inSplitPhase ? '0' : '1';
    const curTop = lerp(top0, 0, expandT);
    const curRight = lerp(right0, 0, expandT);
    const curBottom = lerp(bottom0, 0, expandT);
    const curLeft = lerp(left0, 0, expandT);
    archFullLayer.style.clipPath = `inset(${curTop.toFixed(1)}px ${curRight.toFixed(1)}px ${curBottom.toFixed(1)}px ${curLeft.toFixed(1)}px)`;

    // Fade out split-phase header/hint cleanly right as frame expands fullscreen (0.34 -> 0.48)
    const splitOverlayOpacity = prefersReducedMotion ? 0 : clamp(1 - (p - 0.34) / 0.14, 0, 1);
    if (archIntro) {
      archIntro.style.opacity = splitOverlayOpacity.toFixed(3);
      archIntro.style.transform = `translate3d(0, ${lerp(0, -18, 1 - splitOverlayOpacity).toFixed(1)}px, 0)`;
    }
    if (archHint) {
      archHint.style.opacity = splitOverlayOpacity.toFixed(3);
    }

    // Phase 4: Top sky scrim + sweeping ARCHITECTURE title (0.56 -> 0.88)
    if (archScrim) {
      archScrim.style.opacity = clamp((p - 0.52) / 0.16, 0, 1).toFixed(3);
    }
    if (archTitle) {
      const sweepT = easeInOutCubic(clamp((p - 0.56) / 0.18, 0, 1));
      const liftT = easeInOutCubic(clamp((p - 0.74) / 0.14, 0, 1));
      const fadeIn = clamp((p - 0.56) / 0.06, 0, 1);
      const fadeOut = 1 - clamp((p - 0.80) / 0.08, 0, 1);
      const titleOpacity = prefersReducedMotion ? 1 : fadeIn * fadeOut;
      const clipRight = prefersReducedMotion ? 0 : lerp(100, 0, sweepT);
      const liftY = prefersReducedMotion ? 0 : lerp(0, -140, liftT);
      archTitle.style.opacity = titleOpacity.toFixed(3);
      archTitle.style.clipPath = `inset(0 ${clipRight.toFixed(1)}% 0 0)`;
      archTitle.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0)`;
    }

    // Phase 5: Bottom-left editorial copy reveal (0.78 -> 0.96)
    if (archCaption) {
      const capT = prefersReducedMotion
        ? 1
        : easeInOutCubic(clamp((p - 0.78) / 0.14, 0, 1));
      archCaption.style.opacity = capT.toFixed(3);
      archCaption.style.transform = `translate3d(0, ${lerp(28, 0, capT).toFixed(1)}px, 0)`;
    }

    const archExitY = runwayTop + archSection.offsetHeight - 68;
    navDarkArch = expandT >= 0.86 && window.scrollY >= runwayTop && window.scrollY < archExitY;
  }

  function updateSpacesScroll() {
    if (!spacesRunway || !spacesRail) return;

    const isCompact = window.innerWidth <= 980;
    const stickyH = isCompact && spacesSticky ? spacesSticky.offsetHeight : window.innerHeight;
    const runwayTop = spacesRunway.offsetTop;
    const maxScroll = Math.max(1, spacesRunway.offsetHeight - stickyH);
    const p = clamp((window.scrollY - runwayTop) / maxScroll, 0, 1);
    const tx = p * spacesMaxTranslate;

    if (isCompact) {
      if (spacesCards) {
        spacesCards.style.transform = `translate3d(${-tx.toFixed(1)}px, 0, 0)`;
      }
    } else {
      spacesRail.style.transform = `translate3d(${-tx.toFixed(1)}px, 0, 0)`;
    }

    if (spacesProgressFill) {
      spacesProgressFill.style.width = spacesMaxTranslate <= 10 ? '100%' : `${(p * 100).toFixed(1)}%`;
    }
    if (spacesPrevBtn && spacesNextBtn) {
      const noScroll = spacesMaxTranslate <= 10;
      spacesPrevBtn.disabled = noScroll || p <= 0.01;
      spacesNextBtn.disabled = noScroll || p >= 0.99;
    }
  }

  const scrollRailThumb = document.getElementById('scrollRailThumb');
  const plannerCardBg = document.querySelector('.planner-card-bg');
  const plannerBgImg = document.querySelector('.planner-bg-img');

  function updatePlannerParallax() {
    if (!plannerCardBg || !plannerBgImg || prefersReducedMotion) return;
    const vh = window.innerHeight || 800;
    const rect = plannerCardBg.getBoundingClientRect();
    if (rect.bottom < -60 || rect.top > vh + 60) return;
    const midProgress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
    const offsetY = lerp(-18, 18, midProgress);
    plannerBgImg.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(1.06)`;
  }

  function updateGlobalProgress() {
    const docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const docP = clamp(window.scrollY / docMax, 0, 1);
    if (scrollRailThumb) {
      scrollRailThumb.style.transform = `translate(-50%, ${(docP * 162).toFixed(1)}px)`;
    }
  }

  function onScrollFrame() {
    updateHeroPortal();
    updateSpacesScroll();
    updateArchitectureSequence();
    updatePlannerParallax();
    updateCelebrationsScroll();
    updateGlobalProgress();
    syncNavbarContrast();
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          onScrollFrame();
          ticking = false;
        });
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    resizeHeroCanvas();
    computeSpacesLayout();
    onScrollFrame();
  });

  // Render Section 2: Spaces Cards
  function renderSpaces() {
    if (!spacesCards) return;
    const items =
      state.activeFilter === 'all'
        ? SPACES
        : SPACES.filter((s) => s.category === state.activeFilter);

    spacesCards.innerHTML = items
      .map(
        (space, idx) => `
      <article class="space-card" data-space-id="${space.id}" tabindex="0" role="button" aria-label="Inspect ${space.title}">
        <img src="${space.portrait}" alt="${space.title}" loading="${idx < 4 ? 'eager' : 'lazy'}" />
        <div class="space-card__scrim"></div>
        <div class="space-card__top">
          <span class="orange-badge">${space.badge}</span>
        </div>
        <div class="space-card__bottom">
          <div>
            <span class="space-card__kicker">${space.kicker}</span>
            <h3 class="space-card__title">${space.title}</h3>
          </div>
          <span class="space-card__arrow" aria-hidden="true">→</span>
        </div>
      </article>
    `
      )
      .join('');

    spacesCards.querySelectorAll('.space-card').forEach((card) => {
      const openHandler = () => {
        const id = card.getAttribute('data-space-id');
        const idx = items.findIndex((i) => i.id === id);
        openLightbox(
          items.map((item) => ({
            img: item.landscape,
            badge: item.badge,
            title: item.title,
            desc: item.desc,
            meta: item.meta
          })),
          idx >= 0 ? idx : 0
        );
      };
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });

    computeSpacesLayout();
    updateSpacesScroll();
  }

  // Horizontal touch swipe on mobile translates cleanly into vertical runway scroll
  if (spacesCards) {
    let touchStartX = 0;
    let touchStartY = 0;
    let lastTouchX = 0;
    let lockedHorizontal = false;

    spacesCards.addEventListener(
      'touchstart',
      (e) => {
        if (window.innerWidth > 980 || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        lastTouchX = touchStartX;
        lockedHorizontal = false;
      },
      { passive: true }
    );

    spacesCards.addEventListener(
      'touchmove',
      (e) => {
        if (window.innerWidth > 980 || e.touches.length !== 1) return;
        const x = e.touches[0].clientX;
        const y = e.touches[0].clientY;
        if (!lockedHorizontal) {
          const absDx = Math.abs(x - touchStartX);
          const absDy = Math.abs(y - touchStartY);
          if (absDx > 8 && absDx > absDy * 1.1) {
            lockedHorizontal = true;
          } else {
            return;
          }
        }
        e.preventDefault();
        const dx = x - lastTouchX;
        lastTouchX = x;
        window.scrollBy(0, -dx * 1.1);
      },
      { passive: false }
    );
  }

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.activeFilter = chip.getAttribute('data-filter') || 'all';
      renderSpaces();
      if (spacesRunway) {
        window.scrollTo({ top: spacesRunway.offsetTop, behavior: 'smooth' });
      }
    });
  });

  function stepSpaces(dir) {
    if (!spacesRunway) return;
    const isCompact = window.innerWidth <= 980;
    const stickyH = isCompact && spacesSticky ? spacesSticky.offsetHeight : window.innerHeight;
    const runwayTop = spacesRunway.offsetTop;
    const maxScroll = Math.max(1, spacesRunway.offsetHeight - stickyH);
    const current = clamp(window.scrollY, runwayTop, runwayTop + maxScroll);
    const delta = dir * (isCompact ? 280 : 320);
    window.scrollTo({
      top: clamp(current + delta, runwayTop, runwayTop + maxScroll),
      behavior: 'smooth'
    });
  }

  spacesPrevBtn?.addEventListener('click', () => stepSpaces(-1));
  spacesNextBtn?.addEventListener('click', () => stepSpaces(1));

  // Section 4: Interactive Planner
  function bindPillGroup(groupId, stateKey) {
    const group = document.getElementById(groupId);
    if (!group) return;
    group.querySelectorAll('.pill-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.pill-opt').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        state[stateKey] = btn.getAttribute('data-value') || state[stateKey];
      });
    });
  }

  bindPillGroup('occasionGroup', 'occasion');
  bindPillGroup('ambienceGroup', 'ambience');
  bindPillGroup('diningGroup', 'dining');

  function bumpGuestCounter() {
    if (!guestCountDisplay || prefersReducedMotion) return;
    guestCountDisplay.classList.remove('is-bumping');
    void guestCountDisplay.offsetWidth;
    guestCountDisplay.classList.add('is-bumping');
  }

  guestsMinus?.addEventListener('click', () => {
    state.guests = Math.max(50, state.guests - 50);
    guestCountDisplay.textContent = String(state.guests);
    bumpGuestCounter();
  });

  guestsPlus?.addEventListener('click', () => {
    state.guests = Math.min(600, state.guests + 50);
    guestCountDisplay.textContent = String(state.guests);
    bumpGuestCounter();
  });

  showPlanBtn?.addEventListener('click', () => {
    const { occasion, ambience, guests, dining } = state;
    const roundTables = Math.ceil(guests / 10);

    const setups = [
      {
        badge: `${occasion.toUpperCase()} CORE`,
        title: `${ambience} Main Hall Arrangement`,
        img:
          occasion === 'Birthday'
            ? './4%20Seasons%20saari%20images%20zip/desktop/05-birthday-family.jpg'
            : './4%20Seasons%20saari%20images%20zip/desktop/01-hero-hall.jpg',
        desc: `Configured for ${guests} guests with ${roundTables} draped banquet rounds, teal VIP lounge clusters, and an unobstructed central red-carpet axis.`,
        meta: `Includes floral stage + ${ambience.toLowerCase()} lighting`
      },
      {
        badge: 'STAGE & ENTRY',
        title:
          ambience === 'Daylight Portico'
            ? 'Sunlit Bougainvillea Welcome & Mandap'
            : 'Illuminated Portico & Carved Gold Stage',
        img:
          ambience === 'Daylight Portico'
            ? './4%20Seasons%20saari%20images%20zip/desktop/06-exterior-day.jpg'
            : './4%20Seasons%20saari%20images%20zip/desktop/03-wedding-stage.jpg',
        desc: `Dedicated welcome portico decorated in marigold garlands and roses, opening directly toward our elevated custom-lit ${occasion.toLowerCase()} stage.`,
        meta: 'Valet arrival + floral photo backdrop included'
      },
      {
        badge: `${dining.toUpperCase()} MENU`,
        title: `${dining} Live Buffet & Brass Dining`,
        img:
          guests > 300
            ? './4%20Seasons%20saari%20images%20zip/desktop/04-buffet.jpg'
            : './4%20Seasons%20saari%20images%20zip/desktop/08-dining-closeup.jpg',
        desc: `Dual-lane live counters tailored for ${guests} plates under our ${dining} curation—from hot tandoori breads to traditional brass-bowl main courses.`,
        meta: 'Pre-event family food tasting available'
      }
    ];

    plannerResultsHeading.textContent = `3 curated ${occasion} setups for ${guests} guests (${dining})`;
    plannerResultsGrid.innerHTML = setups
      .map(
        (rec, idx) => `
      <article class="rec-card" style="--rec-i: ${idx};">
        <div class="rec-card__media">
          <img src="${rec.img}" alt="${rec.title}" />
          <span class="orange-badge">${rec.badge}</span>
        </div>
        <div class="rec-card__body">
          <h4>${rec.title}</h4>
          <p>${rec.desc}</p>
          <div class="rec-card__meta">${rec.meta}</div>
        </div>
      </article>
    `
      )
      .join('');

    plannerResults.hidden = false;
    plannerResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // Section 5: Animated Stat Counters
  const statEls = document.querySelectorAll('.stat-number');
  if ('IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target') || '0', 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1350;
          const start = performance.now();

          function tick(now) {
            const t = clamp((now - start) / duration, 0, 1);
            const eased = 1 - Math.pow(1 - t, 4);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (t < 1) {
              requestAnimationFrame(tick);
            } else {
              el.classList.add('is-counted');
            }
          }
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    statEls.forEach((el) => statObserver.observe(el));
  } else {
    statEls.forEach((el) => {
      el.textContent = `${el.getAttribute('data-target')}${el.getAttribute('data-suffix') || ''}`;
    });
  }

  // Section 7: Signature Celebrations Scroll-Responsive Accordion
  const celebrationAccordion = document.getElementById('celebrationsAccordion');
  const celebrationPanes = celebrationAccordion
    ? Array.from(celebrationAccordion.querySelectorAll('.celebration-pane'))
    : [];

  let activeCelebrationIdx = 0;
  let hoveredCelebrationIdx = -1;
  let manualCelebrationIdx = -1;
  let manualCelebrationScrollY = window.scrollY;
  let lastCelebrationScrollY = window.scrollY;

  function setActiveCelebrationPane(targetIdx) {
    const safeIdx = clamp(targetIdx, 0, Math.max(0, celebrationPanes.length - 1));
    if (safeIdx === activeCelebrationIdx && celebrationPanes[safeIdx]?.classList.contains('is-active')) {
      return;
    }
    activeCelebrationIdx = safeIdx;
    celebrationPanes.forEach((pane, idx) => {
      const isActive = idx === safeIdx;
      pane.classList.toggle('is-active', isActive);
      pane.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });
  }

  function updateCelebrationsScroll() {
    if (!celebrationAccordion || !celebrationPanes.length) return;
    if (Math.abs(window.scrollY - lastCelebrationScrollY) > 6) {
      hoveredCelebrationIdx = -1;
      lastCelebrationScrollY = window.scrollY;
    }
    if (manualCelebrationIdx >= 0 && Math.abs(window.scrollY - manualCelebrationScrollY) > 28) {
      manualCelebrationIdx = -1;
    }

    if (hoveredCelebrationIdx >= 0 && window.innerWidth > 900) return;
    if (manualCelebrationIdx >= 0) return;

    const vh = window.innerHeight || 800;
    const accTop = celebrationAccordion.getBoundingClientRect().top;
    const isStacked = window.innerWidth <= 900;
    const startY = vh * (isStacked ? 0.72 : 0.80);
    const endY = vh * (isStacked ? -0.26 : 0.06);
    const p = clamp((startY - accTop) / Math.max(1, startY - endY), 0, 1);
    const targetIdx = clamp(
      Math.floor(p * celebrationPanes.length * 0.9999),
      0,
      celebrationPanes.length - 1
    );
    setActiveCelebrationPane(targetIdx);
  }

  function activateOrOpenCelebrationPane(idx) {
    if (idx === activeCelebrationIdx) {
      openLightbox(CELEBRATION_PANES, idx);
      return;
    }
    hoveredCelebrationIdx = -1;
    manualCelebrationIdx = idx;
    manualCelebrationScrollY = window.scrollY;
    setActiveCelebrationPane(idx);
  }

  celebrationAccordion?.addEventListener('pointerleave', () => {
    if (hoveredCelebrationIdx >= 0) {
      hoveredCelebrationIdx = -1;
      updateCelebrationsScroll();
    }
  });

  celebrationPanes.forEach((pane, idx) => {
    pane.addEventListener('click', () => activateOrOpenCelebrationPane(idx));

    pane.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && window.innerWidth > 900) {
        hoveredCelebrationIdx = idx;
        setActiveCelebrationPane(idx);
      }
    });

    pane.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateOrOpenCelebrationPane(idx);
      }
    });
  });

  // Lightbox Modal
  function renderLightboxItem() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.img;
    lightboxImg.alt = item.title;
    lightboxBadge.textContent = item.badge;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxMeta.textContent = item.meta;
  }

  function openLightbox(items, index = 0) {
    state.lightboxItems = items;
    state.lightboxIndex = clamp(index, 0, items.length - 1);
    renderLightboxItem();
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  }

  lightboxPrev?.addEventListener('click', () => {
    state.lightboxIndex =
      (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    renderLightboxItem();
  });

  lightboxNext?.addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    renderLightboxItem();
  });

  document.querySelector('[data-close-lightbox]')?.addEventListener('click', closeLightbox);
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  lightboxBookBtn?.addEventListener('click', () => {
    const current = state.lightboxItems[state.lightboxIndex];
    closeLightbox();
    openBookingModal(
      state.occasion,
      current ? `Interested in: ${current.title} (${state.guests} guests)` : ''
    );
  });

  // Booking Modal
  function openBookingModal(prefillOccasion, prefillNotes) {
    if (prefillOccasion && bookOccasion) {
      bookOccasion.value = prefillOccasion;
    }
    if (bookNotes) {
      bookNotes.value =
        prefillNotes ||
        `Planning a ${state.occasion} (${state.ambience}) for approx. ${state.guests} guests with ${state.dining} catering.`;
    }
    bookingFeedback.textContent = '';
    bookingModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    bookingModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal(state.occasion, ''));
  });

  document.querySelector('[data-close-modal]')?.addEventListener('click', closeBookingModal);
  bookingModal?.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeBookingModal();
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookName')?.value.trim() || 'Guest';
    const occasion = bookOccasion?.value || 'Celebration';
    bookingFeedback.textContent = `Thank you, ${name}! Your ${occasion} walkthrough request at 4 Seasons has been noted. For urgent dates, call 62992 25445.`;
    bookingForm.reset();
  });

  // Footer Callback Form
  callbackForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = callbackInput?.value.trim();
    if (!val) return;
    callbackFeedback.textContent = `Received (${val}). We will send available 4 Seasons dates and hall packages shortly.`;
    callbackInput.value = '';
  });

  // Global Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!lightboxModal.hidden) closeLightbox();
      if (!bookingModal.hidden) closeBookingModal();
    } else if (!lightboxModal.hidden) {
      if (e.key === 'ArrowLeft') lightboxPrev?.click();
      if (e.key === 'ArrowRight') lightboxNext?.click();
    }
  });

  // Straight Silk Ribbon with Live Traveling Wavy Motion + Running Text
  const wavyRibbonBand = document.querySelector('.wavy-ribbon-band');
  const wavyRibbonCenter = document.getElementById('wavyRibbonCenter');
  const wavyRibbonTop = document.getElementById('wavyRibbonTop');
  const wavyRibbonBottom = document.getElementById('wavyRibbonBottom');
  const wavyRibbonText = document.getElementById('wavyRibbonText');
  const wavyRibbonTextPath = document.getElementById('wavyRibbonTextPath');
  if (wavyRibbonText && wavyRibbonTextPath) {
    const unit =
      '4 SEASONS BANQUET HALL   ✦   BAJRANGPURI, PATNA   ✦   500+ GUEST CAPACITY   ✦   FLORAL MANDAP & STAGE   ✦   50+ CAR PARKING   ✦   CALL 62992 25445   ✦   ';
    wavyRibbonTextPath.textContent = '';
    const firstSpan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
    firstSpan.textContent = unit;
    wavyRibbonTextPath.appendChild(firstSpan);
    for (let i = 0; i < 3; i++) {
      const span = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      span.textContent = unit;
      wavyRibbonTextPath.appendChild(span);
    }

    let unitWidth = 1520;
    let waveOffset = 0;
    let wavePhase = 0;
    let ribbonInView = false;
    let ribbonRafId = null;
    let lastTs = performance.now();

    const buildSmoothWavePath = (baseY, phase, amp, wavelength) => {
      const xStart = -720;
      const xEnd = 2160;
      const step = 48;
      const twoPiOverLambda = (Math.PI * 2) / wavelength;
      const ys = [];
      const xs = [];
      for (let x = xStart; x <= xEnd; x += step) {
        xs.push(x);
        ys.push(baseY + amp * Math.sin(x * twoPiOverLambda - phase));
      }
      let d = `M ${xs[0]},${ys[0].toFixed(2)}`;
      for (let i = 1; i < xs.length - 1; i++) {
        const midX = ((xs[i] + xs[i + 1]) * 0.5).toFixed(1);
        const midY = ((ys[i] + ys[i + 1]) * 0.5).toFixed(2);
        d += ` Q ${xs[i]},${ys[i].toFixed(2)} ${midX},${midY}`;
      }
      const last = xs.length - 1;
      d += ` L ${xs[last]},${ys[last].toFixed(2)}`;
      return d;
    };

    const updateWavePaths = (phase, amp) => {
      if (!wavyRibbonCenter || !wavyRibbonTop || !wavyRibbonBottom) return;
      const wavelength = 576;
      wavyRibbonCenter.setAttribute('d', buildSmoothWavePath(34, phase, amp, wavelength));
      wavyRibbonTop.setAttribute('d', buildSmoothWavePath(6, phase, amp, wavelength));
      wavyRibbonBottom.setAttribute('d', buildSmoothWavePath(62, phase, amp, wavelength));
    };

    const measureRibbon = () => {
      try {
        const w = firstSpan.getComputedTextLength();
        if (w > 100) unitWidth = w;
      } catch {
        unitWidth = 1520;
      }
    };
    measureRibbon();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureRibbon);
    }
    window.addEventListener('resize', measureRibbon);

    const stopRibbonLoop = () => {
      if (ribbonRafId !== null) {
        cancelAnimationFrame(ribbonRafId);
        ribbonRafId = null;
      }
    };

    const tickWave = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;
      if (unitWidth > 0) {
        waveOffset -= dt * 78;
        if (waveOffset <= -unitWidth) {
          waveOffset += unitWidth;
        }
        wavyRibbonTextPath.setAttribute('startOffset', waveOffset.toFixed(1));
      }
      wavePhase = (wavePhase + dt * 2.15) % (Math.PI * 2);
      updateWavePaths(wavePhase, 2.4);

      if (ribbonInView) {
        ribbonRafId = requestAnimationFrame(tickWave);
      } else {
        ribbonRafId = null;
      }
    };

    const startRibbonLoop = () => {
      if (prefersReducedMotion || !ribbonInView || ribbonRafId !== null) return;
      lastTs = performance.now();
      ribbonRafId = requestAnimationFrame(tickWave);
    };

    if (!prefersReducedMotion) {
      if ('IntersectionObserver' in window && wavyRibbonBand) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              ribbonInView = entry.isIntersecting;
              if (ribbonInView) {
                measureRibbon();
                startRibbonLoop();
              } else {
                stopRibbonLoop();
              }
            });
          },
          { rootMargin: '120px 0px' }
        );
        observer.observe(wavyRibbonBand);
      } else {
        ribbonInView = true;
        startRibbonLoop();
      }
    }
  }

  // Section 6: Interactive Celebration Mood Deck inside Story Section
  const MOOD_DECK = [
    {
      tag: 'EVENINGS',
      title: 'Coffered Hall',
      metaKey: 'Capacity',
      metaVal: '150–500+ GUESTS',
      desc: 'Pillar-free celebration hall beneath glowing gold coffers, teal velvet lounge sofas, and a sweeping red carpet aisle.',
      spaceIndex: 0
    },
    {
      tag: 'CEREMONIES',
      title: 'Mandap Stage',
      metaKey: 'Styling',
      metaVal: 'ROSE & FAIRY LIGHTS',
      desc: 'Ornate gold arch backdrops dressed in fresh pink roses, marigold festoons, and pin-spot bridal seating lighting.',
      spaceIndex: 2
    },
    {
      tag: 'DINING',
      title: 'Royal Buffet',
      metaKey: 'Service',
      metaVal: 'PURE VEG · LIVE COUNTERS',
      desc: 'Brass-ware chafing stations, sizzling tandoor breads, and flowing dual-lane guest dining with zero crowding.',
      spaceIndex: 3
    },
    {
      tag: 'BIRTHDAYS',
      title: 'Birthday Gala',
      metaKey: 'Format',
      metaVal: '80–300 GUESTS',
      desc: 'Pastel and metallic balloon arches, illuminated tiered cake tables, and relaxed family sofa clusters.',
      spaceIndex: 4
    },
    {
      tag: 'ARRIVALS',
      title: 'Grand Portico',
      metaKey: 'Parking',
      metaVal: '50+ CARS · 6 AC SUITES',
      desc: 'Warm floral entrance pillars and etched jali glass doors leading directly from the valet courtyard.',
      spaceIndex: 1
    }
  ];

  let moodLoopWidth = 0;

  function renderMoodCards() {
    if (!moodDeckTrack) return;
    const repeatedMoods = [];
    for (let copy = 0; copy < 3; copy++) {
      MOOD_DECK.forEach((mood, idx) => repeatedMoods.push({ mood, idx }));
    }

    moodDeckTrack.innerHTML = repeatedMoods
      .map(({ mood, idx }) => {
        const space = SPACES[mood.spaceIndex] || SPACES[0];
        return `
        <article class="mood-card" data-mood-idx="${idx}" tabindex="0">
          <div class="mood-card__media">
            <img src="${space.landscape}" alt="${mood.title}" decoding="async" />
            <span class="mood-card__tag">${mood.tag}</span>
          </div>
          <div class="mood-card__head">
            <h3 class="mood-card__title">${mood.title}</h3>
            <button type="button" class="mood-card__btn" aria-expanded="false" aria-label="Toggle ${mood.title} details">↗</button>
          </div>
          <div class="mood-card__details">
            <div class="mood-card__details-inner">
              <div class="mood-card__meta">
                <span class="mood-card__meta-key">${mood.metaKey}</span>
                <span class="mood-card__meta-val">${mood.metaVal}</span>
              </div>
              <p class="mood-card__desc">${mood.desc}</p>
              <button type="button" class="mood-card__lightbox" data-space-idx="${mood.spaceIndex}">
                Inspect full frame ↗
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    const measureMoodLoop = () => {
      const cards = moodDeckTrack.querySelectorAll('.mood-card');
      if (cards.length >= MOOD_DECK.length * 2 + 1) {
        moodLoopWidth = cards[MOOD_DECK.length * 2].offsetLeft - cards[0].offsetLeft;
      }
    };
    measureMoodLoop();
    window.addEventListener('resize', measureMoodLoop);

    let isDown = false;
    let isTouching = false;
    let startX = 0;
    let scrollStart = 0;
    let dragged = false;
    let manualUntil = 0;
    let autoMoodX = 0;
    let moodInView = false;
    let moodRafId = null;
    let lastMoodTs = performance.now();

    const pauseMoodBriefly = (ms) => {
      manualUntil = performance.now() + ms;
    };

    moodDeckTrack.scrollLeft = 0;

    moodDeckTrack.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      isDown = true;
      dragged = false;
      startX = e.pageX - moodDeckTrack.offsetLeft;
      scrollStart = moodDeckTrack.scrollLeft;
    });
    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      autoMoodX = moodDeckTrack.scrollLeft;
      lastMoodTs = performance.now();
    });
    moodDeckTrack.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - moodDeckTrack.offsetLeft;
      if (Math.abs(x - startX) > 6) dragged = true;
      e.preventDefault();
      let next = scrollStart - (x - startX) * 1.2;
      if (moodLoopWidth > 0) {
        if (next < 0) next += moodLoopWidth;
        else if (next >= moodLoopWidth) next -= moodLoopWidth;
      }
      moodDeckTrack.scrollLeft = next;
      autoMoodX = moodDeckTrack.scrollLeft;
    });

    moodDeckTrack.addEventListener(
      'touchstart',
      () => {
        isTouching = true;
      },
      { passive: true }
    );
    moodDeckTrack.addEventListener(
      'touchend',
      () => {
        isTouching = false;
        pauseMoodBriefly(500);
        autoMoodX = moodDeckTrack.scrollLeft;
      },
      { passive: true }
    );
    moodDeckTrack.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
          pauseMoodBriefly(700);
        }
      },
      { passive: true }
    );

    const toggleCard = (card) => {
      const targetIdx = card.getAttribute('data-mood-idx');
      const wasExpanded = card.classList.contains('is-expanded');
      moodDeckTrack.querySelectorAll('.mood-card').forEach((c) => {
        c.classList.remove('is-expanded');
        c.querySelector('.mood-card__btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasExpanded && targetIdx !== null) {
        moodDeckTrack.querySelectorAll(`.mood-card[data-mood-idx="${targetIdx}"]`).forEach((c) => {
          c.classList.add('is-expanded');
          c.querySelector('.mood-card__btn')?.setAttribute('aria-expanded', 'true');
        });
        pauseMoodBriefly(550);
        const targetLeft = card.offsetLeft - (moodDeckTrack.clientWidth - card.offsetWidth) / 2;
        moodDeckTrack.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    };

    moodDeckTrack.querySelectorAll('.mood-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (dragged) return;
        const lightboxBtn = e.target.closest('.mood-card__lightbox');
        if (lightboxBtn) {
          e.stopPropagation();
          const sIdx = parseInt(lightboxBtn.getAttribute('data-space-idx') || '0', 10);
          openLightbox(
            SPACES.map((s) => ({
              img: s.landscape,
              badge: s.badge,
              title: s.title,
              desc: s.desc,
              meta: s.meta
            })),
            sIdx
          );
          return;
        }
        toggleCard(card);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('.mood-card__lightbox')) return;
          e.preventDefault();
          toggleCard(card);
        }
      });
    });

    const tickMoodDeck = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastMoodTs) / 1000));
      lastMoodTs = now;
      if (!isDown && !isTouching && now >= manualUntil && moodLoopWidth > 0) {
        if (Math.abs(moodDeckTrack.scrollLeft - autoMoodX) > 3) {
          autoMoodX = moodDeckTrack.scrollLeft;
        }
        autoMoodX += dt * 38;
        if (autoMoodX >= moodLoopWidth) {
          autoMoodX -= moodLoopWidth;
        }
        moodDeckTrack.scrollLeft = autoMoodX;
      } else {
        autoMoodX = moodDeckTrack.scrollLeft;
      }
      if (moodInView) {
        moodRafId = requestAnimationFrame(tickMoodDeck);
      } else {
        moodRafId = null;
      }
    };

    const startMoodLoop = () => {
      if (prefersReducedMotion || !moodInView || moodRafId !== null) return;
      lastMoodTs = performance.now();
      autoMoodX = moodDeckTrack.scrollLeft;
      moodRafId = requestAnimationFrame(tickMoodDeck);
    };

    const stopMoodLoop = () => {
      if (moodRafId !== null) {
        cancelAnimationFrame(moodRafId);
        moodRafId = null;
      }
    };

    if (!prefersReducedMotion) {
      if ('IntersectionObserver' in window) {
        const moodObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              moodInView = entry.isIntersecting;
              if (moodInView) {
                measureMoodLoop();
                startMoodLoop();
              } else {
                stopMoodLoop();
              }
            });
          },
          { rootMargin: '140px 0px' }
        );
        moodObserver.observe(moodDeckTrack);
      } else {
        moodInView = true;
        startMoodLoop();
      }
    }

    moodPrevBtn?.addEventListener('click', () => {
      if (moodLoopWidth > 0 && moodDeckTrack.scrollLeft < 280) {
        moodDeckTrack.scrollLeft += moodLoopWidth;
      }
      pauseMoodBriefly(650);
      moodDeckTrack.scrollBy({ left: -250, behavior: 'smooth' });
    });
    moodNextBtn?.addEventListener('click', () => {
      pauseMoodBriefly(650);
      moodDeckTrack.scrollBy({ left: 250, behavior: 'smooth' });
    });
  }

  // Global Editorial Scroll Reveal Choreography
  function initScrollReveals() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;
    const plan = [
      ['.planner-intro', 'left', 0],
      ['.planner-widget', 'up', 110],
      ['.stats-grid', 'scale', 0],
      ['.story-plum-frame', 'scale', 0],
      ['.celebrations-head', 'up', 0],
      ['.celebrations-accordion', 'up', 90],
      ['.location-info', 'left', 0],
      ['.location-map-wrap', 'right', 110],
      ['.footer-crest-hero', 'up', 0],
      ['.footer-concierge', 'scale', 100],
      ['.footer-columns', 'up', 150]
    ];

    const targets = [];
    plan.forEach(([sel, dir, delay]) => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.setAttribute('data-reveal', dir);
      if (delay > 0) el.style.setProperty('--reveal-delay', `${delay}ms`);
      targets.push(el);
    });

    document.querySelectorAll('.stat-item').forEach((el, idx) => {
      el.setAttribute('data-reveal', 'up');
      el.style.setProperty('--reveal-delay', `${idx * 95}ms`);
      targets.push(el);
    });

    if (!targets.length) return;
    document.documentElement.classList.add('reveal-ready');

    const vh = window.innerHeight || 800;
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add('is-revealed');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // Opening Royal Velvet Curtain Intro
  function initSiteIntro() {
    const siteIntro = document.getElementById('siteIntro');
    const introSkipBtn = document.getElementById('introSkipBtn');
    if (!siteIntro) return;

    if (prefersReducedMotion || window.scrollY > 120) {
      siteIntro.hidden = true;
      return;
    }

    document.body.classList.add('is-intro-locked');
    let parted = false;
    let partTimer = null;

    function partCurtains() {
      if (parted) return;
      parted = true;
      clearTimeout(partTimer);
      siteIntro.classList.add('is-parting');
      document.body.classList.remove('is-intro-locked');
      setTimeout(() => {
        siteIntro.hidden = true;
      }, 1080);
    }

    introSkipBtn?.addEventListener('click', partCurtains);
    partTimer = setTimeout(partCurtains, 2250);
    setTimeout(() => {
      if (!siteIntro.hidden) {
        partCurtains();
      }
    }, 3150);
  }

  // Init
  initSiteIntro();
  resizeHeroCanvas();
  preloadHeroFrames();
  renderSpaces();
  renderMoodCards();
  initScrollReveals();
  onScrollFrame();
  window.addEventListener('load', () => {
    resizeHeroCanvas();
    onScrollFrame();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      onScrollFrame();
    });
  }
})();
