/**
 * Grace Web — Interactive Application Logic
 * Brand: Grace Web | Email: graceadex68@gmail.com | WhatsApp: +447533979613
 */

(function () {
  "use strict";

  const BRAND_EMAIL = "graceadex68@gmail.com";
  const WHATSAPP_NUMBER = "447533979613";
  const STORAGE_KEY = "grace_web_quote_state_v3";
  const CONSULTATION_FEE = 5;

  const WEBSITE_TIER_IDS = ["web-1", "web-2", "web-5"];

  const SERVICES = [
    {
      id: "web-1",
      name: "1-Page Simple Website",
      price: 100,
      isWebsiteTier: true,
      desc: "Starting tier: clean 1-page responsive site with hero video/text, services & contact."
    },
    {
      id: "web-2",
      name: "2-Page Simple Website",
      price: 200,
      isWebsiteTier: true,
      desc: "Two connected pages (e.g. Home + Services/Booking) with custom layout & animations."
    },
    {
      id: "web-5",
      name: "5-Page Basic Website",
      price: 400,
      isWebsiteTier: true,
      desc: "Full 5-page business website (Home, About, Services, Portfolio, Contact)."
    },
    {
      id: "booking-setup",
      name: "Booking System Setup (From £100)",
      price: 100,
      desc: "Online appointment calendar, £5+ paid consultation checkout & client reminders."
    },
    {
      id: "seo-speed",
      name: "SEO, Speed & Analytics (From £100)",
      price: 100,
      desc: "Full on-page SEO setup, search indexing, Google Analytics & speed optimization."
    },
    {
      id: "email-marketing",
      name: "Email Marketing (From £100)",
      price: 100,
      desc: "Branded newsletters, promotional campaigns, subscriber forms & audience segmentation."
    },
    {
      id: "automation",
      name: "Workflow Automation (From £120)",
      price: 120,
      desc: "Hands-free triggers: instant welcome sequences, abandoned cart recovery & WhatsApp alerts."
    },
    {
      id: "integration",
      name: "System & API Integration (From £110)",
      price: 110,
      desc: "Connect your website to Stripe/PayPal, CRM, Google Calendar, Slack & webhooks."
    },
    {
      id: "brand-logo",
      name: "Custom Brand Logo & Kit (From £100)",
      price: 100,
      desc: "Bespoke vector SVG logo, browser favicon, colour system & full brand kit."
    }
  ];

  const SAMPLES = {
    aurelia: {
      title: "Aurelia Skin & Wellness Studio",
      category: "Healthcare & Beauty Niche",
      metric: "+68% Online Bookings",
      url: "samples/sample-clinic-web.html",
      summary:
        "Luxury aesthetics clinic website shown on laptop & tablet with interactive treatment picker and automated booking confirmation.",
      deliverables: [
        "Responsive website layout built for desktop, tablet & mobile",
        "Interactive treatment menu and appointment booking setup",
        "On-page SEO & speed optimization"
      ],
      services: ["web-2", "booking-setup"]
    },
    velvet: {
      title: "Velvet Roast Roastery",
      category: "E-Commerce & Coffee Niche",
      metric: "4.2x Store Conversions",
      url: "samples/sample-coffee-web.html",
      summary:
        "Specialty UK coffee roastery website featuring subscription cards, seasonal bean drops, and instant bag checkout flow.",
      deliverables: [
        "Custom e-commerce storefront design & product showcase",
        "Email marketing signup & welcome sequence integration",
        "Mobile-optimized layout across laptop, tablet & phone"
      ],
      services: ["web-2", "email-marketing"]
    },
    klara: {
      title: "Klara Executive Coaching",
      category: "Coaching & Advisory Niche",
      metric: "3.1x Paid Discovery Calls",
      url: "samples/sample-coaching-web.html",
      summary:
        "Executive coaching & leadership advisory website with tiered consultation booking (£5–£120) and outcome metrics.",
      deliverables: [
        "Editorial coaching website built for high-trust authority",
        "Booking system setup starting from £100 with £5 consult tier",
        "Calendar & notification integration"
      ],
      services: ["web-1", "booking-setup", "integration"]
    },
    northline: {
      title: "Northline Logistics UK",
      category: "Corporate & Freight Niche",
      metric: "1.1s Load · 3.4x Quote Leads",
      url: "samples/sample-business-5page.html",
      summary:
        "5-page corporate UK freight website (Home, Fleet, Routes, Tracking, Quote) featuring a working route rate calculator.",
      deliverables: [
        "5-page basic website structure (£400 tier)",
        "Interactive freight quote calculator",
        "CRM webhook integration & SEO setup (From £100)"
      ],
      services: ["web-5", "integration", "seo-speed"]
    },
    apex: {
      title: "Apex Mayfair Properties",
      category: "Real Estate & Property Niche",
      metric: "44 Viewing Requests Week 1",
      url: "samples/sample-realestate-web.html",
      summary:
        "Prime London real estate advisory site displaying curated property cards, guide prices, and instant viewing requests.",
      deliverables: [
        "Luxury dark-and-white real estate website design",
        "Featured listing showcase & private viewing CTA",
        "Technical SEO & analytics tracking"
      ],
      services: ["web-2", "seo-speed"]
    },
    pulse: {
      title: "Pulse Athletics Studio",
      category: "Fitness & Studio Niche",
      metric: "+54% Trial Bookings",
      url: "samples/sample-fitness-web.html",
      summary:
        "Boutique strength & conditioning studio site featuring live class booking slots and studio membership tiers.",
      deliverables: [
        "High-contrast athletic studio website",
        "Live timetable booking setup (From £100)",
        "Automated member onboarding workflow"
      ],
      services: ["web-1", "booking-setup", "automation"]
    }
  };

  /* --------------------------------------------------------------------------
     State Persistence
     -------------------------------------------------------------------------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.selectedServices)) {
          return {
            selectedServices: parsed.selectedServices,
            includeConsultation: Boolean(parsed.includeConsultation)
          };
        }
      }
    } catch (_) {
      // Ignore storage errors
    }
    return {
      selectedServices: ["web-1"],
      includeConsultation: true
    };
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors
    }
  }

  let quoteState = loadState();

  /* --------------------------------------------------------------------------
     Navigation & Scroll Progress Bar
     -------------------------------------------------------------------------- */
  function initNavigationAndScrollProgress() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const navLinks = document.getElementById("primary-nav");
    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("mobile-open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const progressBar = document.getElementById("scroll-progress-bar");
    if (progressBar) {
      const updateScroll = function () {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressBar.style.width = `${pct.toFixed(1)}%`;
      };
      window.addEventListener("scroll", updateScroll, { passive: true });
      updateScroll();
    }
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal & Animated Counters
     -------------------------------------------------------------------------- */
  function initScrollEffects() {
    const revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    if (revealEls.length) {
      if (!("IntersectionObserver" in window)) {
        revealEls.forEach((el) => el.classList.add("visible"));
      } else {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const delay = entry.target.getAttribute("data-delay");
                if (delay) {
                  entry.target.style.transitionDelay = `${delay}ms`;
                }
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        revealEls.forEach((el) => observer.observe(el));
      }
    }

    // Scroll-triggered number count-up
    const counters = document.querySelectorAll("[data-count-target]");
    if (counters.length && "IntersectionObserver" in window) {
      const countObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = Number(el.getAttribute("data-count-target"));
            const prefix = el.getAttribute("data-count-prefix") || "";
            const suffix = el.getAttribute("data-count-suffix") || "";
            const duration = 900;
            const start = performance.now();

            function tick(now) {
              const p = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              const val = Math.round(target * eased);
              el.textContent = `${prefix}${val}${suffix}`;
              if (p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            countObserver.unobserve(el);
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((c) => countObserver.observe(c));
    }

    // Subtle scroll parallax on hero browser stage
    const parallaxEl = document.querySelector("[data-scroll-parallax]");
    if (parallaxEl) {
      window.addEventListener(
        "scroll",
        function () {
          const y = window.scrollY;
          if (y < 700) {
            parallaxEl.style.transform = `translateY(${Math.round(y * 0.05)}px)`;
          }
        },
        { passive: true }
      );
    }
  }

  /* --------------------------------------------------------------------------
     Live Typing Text & Automation Pipeline Displays
     -------------------------------------------------------------------------- */
  function initAutomationTextDisplays() {
    const typingEl = document.getElementById("hero-typing-text");
    if (typingEl) {
      const phrases = [
        "Visitor submits form → Instant WhatsApp + Email alert sent automatically",
        "New subscriber joins → Welcome Email Marketing flow triggers in 10 seconds",
        "Client picks £5 consultation → Calendar slot locked + confirmation sent",
        "Website + CRM + Stripe integrated → Zero manual copy-pasting"
      ];
      let pIdx = 0;
      let charIdx = 0;
      let deleting = false;

      function typeStep() {
        const full = phrases[pIdx];
        if (!deleting) {
          charIdx++;
          typingEl.textContent = full.slice(0, charIdx);
          if (charIdx >= full.length) {
            deleting = true;
            setTimeout(typeStep, 2100);
            return;
          }
          setTimeout(typeStep, 28);
        } else {
          charIdx--;
          typingEl.textContent = full.slice(0, charIdx);
          if (charIdx <= 0) {
            deleting = false;
            pIdx = (pIdx + 1) % phrases.length;
            setTimeout(typeStep, 300);
            return;
          }
          setTimeout(typeStep, 14);
        }
      }
      typeStep();
    }

    // Live pipeline step highlighter
    const steps = document.querySelectorAll("[data-auto-step]");
    if (steps.length) {
      let activeStep = 0;
      setInterval(function () {
        steps.forEach((el, idx) => {
          el.classList.toggle("active", idx === activeStep);
        });
        activeStep = (activeStep + 1) % steps.length;
      }, 2200);
    }
  }

  /* --------------------------------------------------------------------------
     Hero Browser-Icon Live Video Engine
     -------------------------------------------------------------------------- */
  function initHeroBrowserVideo() {
    const canvas = document.getElementById("hero-video-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const videoEl = document.getElementById("hero-video-el");
    const playBtn = document.getElementById("hero-video-play");
    const progressFill = document.getElementById("hero-video-progress");
    const sceneLabel = document.getElementById("hero-video-scene-label");
    const urlLabel = document.getElementById("browser-url-text");
    const tabBtns = document.querySelectorAll("[data-video-scene]");

    const scenes = [
      {
        name: "01 · Websites (1p £100 · 2p £200 · 5p £400)",
        url: "https://graceweb.co.uk/websites"
      },
      {
        name: "02 · Email Marketing & Automation",
        url: "https://graceweb.co.uk/automation"
      },
      {
        name: "03 · Bookings (From £100) & £5 Consult",
        url: "https://graceweb.co.uk/bookings-integrations"
      }
    ];

    let currentScene = 0;
    let isPlaying = true;
    let elapsed = 0;
    const SCENE_DURATION = 5500;
    let lastTs = performance.now();

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(560, Math.round(rect.width * dpr));
      const h = Math.max(350, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function updateSceneUI() {
      tabBtns.forEach((btn, idx) => {
        btn.classList.toggle("active", idx === currentScene);
      });
      if (sceneLabel) sceneLabel.textContent = scenes[currentScene].name;
      if (urlLabel) urlLabel.textContent = scenes[currentScene].url;
    }

    function drawBackground(w, h, t) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      const step = Math.round(w / 14);
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const gx = w * (0.72 + Math.sin(t * 0.8) * 0.08);
      const gy = h * (0.28 + Math.cos(t * 0.6) * 0.08);
      const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, w * 0.48);
      grad.addColorStop(0, "rgba(37, 99, 235, 0.28)");
      grad.addColorStop(1, "rgba(37, 99, 235, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    function drawCursor(x, y, clicking) {
      ctx.save();
      ctx.translate(x, y);
      if (clicking) {
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(96, 165, 250, 0.7)";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 18);
      ctx.lineTo(5, 14);
      ctx.lineTo(10, 22);
      ctx.lineTo(13, 20);
      ctx.lineTo(8, 12);
      ctx.lineTo(14, 11);
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    function drawSceneWeb(w, h, p, t) {
      const pad = w * 0.06;
      const cardW = w - pad * 2;
      const cardH = h - pad * 2;

      roundRect(pad, pad, cardW, cardH, 14);
      ctx.fillStyle = "#0f1522";
      ctx.fill();
      ctx.strokeStyle = "rgba(59, 130, 246, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(w * 0.024)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Grace Web Tiers", pad + 24, pad + 34);

      roundRect(w - pad - 150, pad + 16, 128, 26, 7);
      ctx.fillStyle = "#2563eb";
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = `600 ${Math.round(w * 0.017)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Starting From £100", w - pad - 138, pad + 33);

      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(w * 0.035)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Websites Built For Scale", pad + 24, pad + h * 0.27);
      ctx.fillStyle = "#60a5fa";
      ctx.fillText("Clean · Fast · Automated", pad + 24, pad + h * 0.35);

      const boxY = pad + h * 0.5;
      const boxW = (cardW - 68) / 3;
      const tiers = [
        { k: "1-Page Site", v: "£100" },
        { k: "2-Page Simple", v: "£200" },
        { k: "5-Page Basic", v: "£400" }
      ];
      tiers.forEach((item, i) => {
        const bx = pad + 24 + i * (boxW + 10);
        const lift = Math.sin(t * 2.2 + i) * 3;
        roundRect(bx, boxY + lift, boxW, h * 0.26, 10);
        ctx.fillStyle = i === 1 ? "#2563eb" : "#ffffff";
        ctx.fill();

        ctx.fillStyle = i === 1 ? "#dbeafe" : "#475569";
        ctx.font = `600 ${Math.round(w * 0.017)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(item.k, bx + 14, boxY + lift + 28);

        ctx.fillStyle = i === 1 ? "#ffffff" : "#0b0f19";
        ctx.font = `800 ${Math.round(w * 0.03)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(item.v, bx + 14, boxY + lift + 60);
      });

      const cx = w * (0.28 + Math.sin(p * Math.PI * 1.4) * 0.38);
      const cy = h * (0.35 + Math.cos(p * Math.PI) * 0.25);
      drawCursor(cx, cy, Math.sin(p * 12) > 0.7);
    }

    function drawSceneEmail(w, h, p, t) {
      const pad = w * 0.07;
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(w * 0.026)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Email Marketing + Automation + Integrations", pad, pad + 18);

      const nodes = [
        { x: w * 0.1, y: h * 0.36, title: "Email Marketing", sub: "Campaigns (£100+)" },
        { x: w * 0.39, y: h * 0.36, title: "Automation", sub: "Auto Triggers (£120+)" },
        { x: w * 0.68, y: h * 0.36, title: "Integration", sub: "CRM & Pay (£110+)" }
      ];

      ctx.strokeStyle = "rgba(59, 130, 246, 0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(nodes[0].x + 120, nodes[0].y + 38);
      ctx.lineTo(nodes[2].x + 40, nodes[2].y + 38);
      ctx.stroke();

      const dotX = nodes[0].x + 120 + ((nodes[2].x - (nodes[0].x + 120)) * ((p * 1.6) % 1));
      ctx.beginPath();
      ctx.arc(dotX, nodes[0].y + 38, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#60a5fa";
      ctx.fill();

      nodes.forEach((n, idx) => {
        const bw = w * 0.23;
        const bh = h * 0.25;
        const bob = Math.sin(t * 2 + idx) * 3;
        roundRect(n.x, n.y + bob, bw, bh, 12);
        ctx.fillStyle = idx === 1 ? "#2563eb" : "#111827";
        ctx.fill();
        ctx.strokeStyle = idx === 1 ? "#93c5fd" : "rgba(255,255,255,0.18)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = `700 ${Math.round(w * 0.019)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(n.title, n.x + 14, n.y + bob + 36);

        ctx.fillStyle = idx === 1 ? "#dbeafe" : "#94a3b8";
        ctx.font = `500 ${Math.round(w * 0.015)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(n.sub, n.x + 14, n.y + bob + 60);
      });

      roundRect(pad, h * 0.72, w - pad * 2, h * 0.16, 12);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0b0f19";
      ctx.font = `700 ${Math.round(w * 0.02)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Distinct Services Working Together Seamlessly", pad + 20, h * 0.815);
    }

    function drawSceneBooking(w, h, p) {
      const pad = w * 0.07;

      roundRect(pad, pad, w * 0.5, h - pad * 2, 14);
      ctx.fillStyle = "#ffffff";
      ctx.fill();

      ctx.fillStyle = "#0b0f19";
      ctx.font = `700 ${Math.round(w * 0.024)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Booking Setup (From £100)", pad + 20, pad + 36);

      ctx.fillStyle = "#2563eb";
      ctx.font = `700 ${Math.round(w * 0.018)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Paid Strategy Consult · £5.00", pad + 20, pad + 60);

      const slots = ["10:00 AM", "11:30 AM", "02:00 PM", "04:15 PM"];
      const activeIdx = Math.floor(p * 4) % 4;
      slots.forEach((slot, i) => {
        const sy = pad + 84 + i * (h * 0.125);
        roundRect(pad + 20, sy, w * 0.5 - 40, h * 0.098, 8);
        ctx.fillStyle = i === activeIdx ? "#2563eb" : "#f1f5f9";
        ctx.fill();
        ctx.fillStyle = i === activeIdx ? "#ffffff" : "#0b0f19";
        ctx.font = `600 ${Math.round(w * 0.018)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(slot + (i === activeIdx ? "  ✓ Booked" : ""), pad + 34, sy + h * 0.062);
      });

      const rx = pad + w * 0.54;
      const rw = w - rx - pad;
      roundRect(rx, pad, rw, h - pad * 2, 14);
      ctx.fillStyle = "#111827";
      ctx.fill();
      ctx.strokeStyle = "rgba(59,130,246,0.5)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = `600 ${Math.round(w * 0.017)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("AUTO DISPATCH", rx + 18, pad + 34);

      ctx.fillStyle = "#ffffff";
      ctx.font = `600 ${Math.round(w * 0.018)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Booking Setup   £100+", rx + 18, pad + 72);
      ctx.fillText("Consultation    £5", rx + 18, pad + 100);

      ctx.fillStyle = "#60a5fa";
      ctx.font = `800 ${Math.round(w * 0.032)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("From £105", rx + 18, pad + 150);

      roundRect(rx + 18, h - pad - 56, rw - 36, 38, 9);
      ctx.fillStyle = "#2563eb";
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(w * 0.017)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("WhatsApp & Email Synced", rx + 26, h - pad - 32);

      drawCursor(pad + w * 0.25, pad + 100 + activeIdx * (h * 0.125), true);
    }

    function renderFrame(now) {
      resizeCanvas();
      const dt = now - lastTs;
      lastTs = now;

      if (isPlaying) {
        elapsed += dt;
        if (elapsed >= SCENE_DURATION) {
          elapsed = 0;
          currentScene = (currentScene + 1) % scenes.length;
          updateSceneUI();
        }
      }

      const progress = Math.min(1, elapsed / SCENE_DURATION);
      if (progressFill) {
        progressFill.style.width = `${Math.round(progress * 100)}%`;
      }

      const w = canvas.width;
      const h = canvas.height;
      const t = now * 0.001;

      drawBackground(w, h, t);
      if (currentScene === 0) drawSceneWeb(w, h, progress, t);
      else if (currentScene === 1) drawSceneEmail(w, h, progress, t);
      else drawSceneBooking(w, h, progress);

      requestAnimationFrame(renderFrame);
    }

    if (videoEl && typeof canvas.captureStream === "function") {
      try {
        const stream = canvas.captureStream(30);
        videoEl.srcObject = stream;
        videoEl.play().catch(() => {});
      } catch (_) {
        // Canvas renders cleanly directly
      }
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-video-scene"));
        if (!Number.isNaN(idx) && scenes[idx]) {
          currentScene = idx;
          elapsed = 0;
          updateSceneUI();
        }
      });
    });

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        isPlaying = !isPlaying;
        playBtn.textContent = isPlaying ? "Pause Video" : "Play Video";
      });
    }

    updateSceneUI();
    requestAnimationFrame(renderFrame);
  }

  /* --------------------------------------------------------------------------
     Interactive Service Picker, Tiered Website Pricing & £5 Consultation
     -------------------------------------------------------------------------- */
  function calculateTotal() {
    let total = 0;
    const picked = SERVICES.filter((s) => quoteState.selectedServices.includes(s.id));
    picked.forEach((s) => {
      total += s.price;
    });
    if (quoteState.includeConsultation) {
      total += CONSULTATION_FEE;
    }
    return { picked, total };
  }

  function syncBuilderUI() {
    const { picked, total } = calculateTotal();

    document.querySelectorAll("[data-service-id]").forEach((card) => {
      const id = card.getAttribute("data-service-id");
      const active = quoteState.selectedServices.includes(id);
      card.classList.toggle("selected", active);
      card.setAttribute("aria-pressed", String(active));
      const checkLabel = card.querySelector(".service-status-label");
      const checkPill = card.querySelector(".check-pill");
      const isTier = WEBSITE_TIER_IDS.includes(id);
      if (checkLabel) {
        checkLabel.textContent = active ? "Selected" : isTier ? "Select tier" : "Click to add";
      }
      if (checkPill) checkPill.textContent = active ? "✓" : "+";
    });

    const consultCard = document.getElementById("consultation-toggle-card");
    if (consultCard) {
      consultCard.classList.toggle("selected", quoteState.includeConsultation);
      consultCard.setAttribute("aria-pressed", String(quoteState.includeConsultation));
      const statusText = document.getElementById("consultation-status-text");
      if (statusText) {
        statusText.textContent = quoteState.includeConsultation
          ? "Included (+£5)"
          : "Click to add (£5)";
      }
    }

    const inlineTotal = document.getElementById("inline-total-amount");
    if (inlineTotal) {
      inlineTotal.textContent = `From £${total}`;
    }

    const inlineCount = document.getElementById("inline-selected-count");
    if (inlineCount) {
      const parts = [];
      if (picked.length) parts.push(`${picked.length} service${picked.length > 1 ? "s" : ""}`);
      if (quoteState.includeConsultation) parts.push("£5 Consultation");
      inlineCount.textContent = parts.length ? parts.join(" + ") : "No items selected yet";
    }

    const summaryList = document.getElementById("summary-items-list");
    if (summaryList) {
      summaryList.innerHTML = "";
      if (!picked.length && !quoteState.includeConsultation) {
        const li = document.createElement("li");
        li.innerHTML = `<span>No service picked yet</span><span>£0</span>`;
        summaryList.appendChild(li);
      } else {
        picked.forEach((s) => {
          const li = document.createElement("li");
          li.innerHTML = `<span>${s.name}</span><strong>£${s.price}</strong>`;
          summaryList.appendChild(li);
        });
        if (quoteState.includeConsultation) {
          const li = document.createElement("li");
          li.innerHTML = `<span>Paid 1-on-1 Consultation</span><strong>£${CONSULTATION_FEE}</strong>`;
          summaryList.appendChild(li);
        }
      }
    }

    const summaryTotal = document.getElementById("summary-total-amount");
    if (summaryTotal) {
      summaryTotal.textContent = `£${total}`;
    }

    const servicesField = document.getElementById("booking-services-input");
    if (servicesField) {
      const labels = picked.map((s) => `${s.name} (£${s.price})`);
      if (quoteState.includeConsultation) {
        labels.push(`Paid Consultation (£${CONSULTATION_FEE})`);
      }
      servicesField.value = labels.length ? labels.join(", ") : "";
    }

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      const preset = btn.getAttribute("data-preset");
      let matches = false;
      if (preset === "web-1") {
        matches =
          quoteState.selectedServices.length === 1 &&
          quoteState.selectedServices[0] === "web-1" &&
          !quoteState.includeConsultation;
      } else if (preset === "growth") {
        matches =
          quoteState.selectedServices.includes("web-2") &&
          quoteState.selectedServices.includes("email-marketing") &&
          quoteState.selectedServices.includes("automation") &&
          quoteState.selectedServices.includes("booking-setup") &&
          quoteState.includeConsultation;
      } else if (preset === "consult-only") {
        matches = quoteState.selectedServices.length === 0 && quoteState.includeConsultation;
      }
      btn.classList.toggle("active", matches);
    });
  }

  function initServiceBuilder() {
    const serviceCards = document.querySelectorAll("[data-service-id]");
    const consultCard = document.getElementById("consultation-toggle-card");
    const presetBtns = document.querySelectorAll("[data-preset]");

    if (!serviceCards.length && !consultCard) return;

    function handleKeyActivate(el, handler) {
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    }

    serviceCards.forEach((card) => {
      const toggleService = function () {
        const id = card.getAttribute("data-service-id");
        const exists = quoteState.selectedServices.includes(id);

        if (WEBSITE_TIER_IDS.includes(id)) {
          // Mutually exclusive website page tiers (1-page £100, 2-page £200, 5-page £400)
          const withoutTiers = quoteState.selectedServices.filter(
            (item) => !WEBSITE_TIER_IDS.includes(item)
          );
          quoteState.selectedServices = exists ? withoutTiers : [id, ...withoutTiers];
        } else {
          quoteState.selectedServices = exists
            ? quoteState.selectedServices.filter((item) => item !== id)
            : [...quoteState.selectedServices, id];
        }
        saveState(quoteState);
        syncBuilderUI();
      };
      card.addEventListener("click", toggleService);
      handleKeyActivate(card, toggleService);
    });

    if (consultCard) {
      const toggleConsult = function () {
        quoteState.includeConsultation = !quoteState.includeConsultation;
        saveState(quoteState);
        syncBuilderUI();
      };
      consultCard.addEventListener("click", toggleConsult);
      handleKeyActivate(consultCard, toggleConsult);
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const preset = btn.getAttribute("data-preset");
        if (preset === "web-1") {
          quoteState.selectedServices = ["web-1"];
          quoteState.includeConsultation = false;
        } else if (preset === "growth") {
          quoteState.selectedServices = ["web-2", "booking-setup", "email-marketing", "automation"];
          quoteState.includeConsultation = true;
        } else if (preset === "consult-only") {
          quoteState.selectedServices = [];
          quoteState.includeConsultation = true;
        }
        saveState(quoteState);
        syncBuilderUI();
      });
    });

    document.querySelectorAll("[data-book-consult]").forEach((btn) => {
      btn.addEventListener("click", function () {
        quoteState.includeConsultation = true;
        saveState(quoteState);
        syncBuilderUI();
      });
    });

    syncBuilderUI();
  }

  /* --------------------------------------------------------------------------
     Automatic WhatsApp & Email Submission
     -------------------------------------------------------------------------- */
  function buildSubmissionPayload(form) {
    const name = (form.querySelector("#booking-name")?.value || "").trim();
    const email = (form.querySelector("#booking-email")?.value || "").trim();
    const phone = (form.querySelector("#booking-phone")?.value || "").trim();
    const servicesText = (form.querySelector("#booking-services-input")?.value || "").trim();
    const notes = (form.querySelector("#booking-notes")?.value || "").trim();
    const consultTime = (form.querySelector("#booking-time")?.value || "").trim();

    const { total } = calculateTotal();

    const lines = [
      "Hello Grace Web! I would like to submit a project / consultation request:",
      "",
      `Name: ${name || "Not provided"}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Selected Services: ${servicesText}`,
      `Paid Consultation (£5): ${quoteState.includeConsultation ? "Yes (£5 included)" : "No"}`,
      `Estimated Starting Total: £${total} (Note: Additional charges may apply depending on project complexity)`,
      consultTime ? `Preferred Consultation Time: ${consultTime}` : null,
      notes ? `Project Details: ${notes}` : null
    ].filter(Boolean);

    return {
      name,
      email,
      phone,
      servicesText,
      total,
      notes,
      consultTime,
      message: lines.join("\n")
    };
  }

  function showFormFeedback(type, html) {
    const box = document.getElementById("booking-feedback");
    if (!box) return;
    box.className = `form-feedback show ${type}`;
    box.innerHTML = html;
  }

  function validateForm(form) {
    const emailInput = form.querySelector("#booking-email");
    const phoneInput = form.querySelector("#booking-phone");
    const servicesInput = form.querySelector("#booking-services-input");

    const email = (emailInput?.value || "").trim();
    const phone = (phoneInput?.value || "").trim();
    const services = (servicesInput?.value || "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormFeedback("error", "Please enter a valid email address so Grace Web can reply.");
      emailInput?.focus();
      return false;
    }

    if (!phone || phone.replace(/\D/g, "").length < 7) {
      showFormFeedback("error", "Please enter a valid phone / WhatsApp number.");
      phoneInput?.focus();
      return false;
    }

    if (!services) {
      showFormFeedback(
        "error",
        "Please select at least one service or include the £5 Paid Consultation."
      );
      return false;
    }

    return true;
  }

  function getWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function getMailtoUrl(payload) {
    const subject = `Grace Web Request — From £${payload.total} (${payload.name || payload.email})`;
    return `mailto:${BRAND_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      payload.message
    )}`;
  }

  async function sendAutoEmail(payload) {
    const endpoint = `https://formsubmit.co/ajax/${BRAND_EMAIL}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        name: payload.name || "Website Visitor",
        email: payload.email,
        phone: payload.phone,
        selected_services: payload.servicesText,
        paid_consultation: quoteState.includeConsultation ? "Yes (£5)" : "No",
        estimated_starting_total: `£${payload.total} (varies by project complexity)`,
        preferred_time: payload.consultTime || "Flexible",
        message: payload.notes || "No extra notes provided.",
        _subject: `New Grace Web Enquiry (From £${payload.total}) from ${payload.name || payload.email}`,
        _template: "table"
      })
    });

    if (!response.ok) {
      throw new Error("Email endpoint error");
    }
    return response.json();
  }

  function initBookingForm() {
    const form = document.getElementById("grace-booking-form");
    if (!form) return;

    const btnBoth = document.getElementById("submit-both-btn");
    const btnWhatsapp = document.getElementById("submit-whatsapp-btn");
    const btnEmail = document.getElementById("submit-email-btn");

    async function handleSubmission(mode) {
      if (!validateForm(form)) return;
      const payload = buildSubmissionPayload(form);
      const waUrl = getWhatsAppUrl(payload.message);
      const mailtoUrl = getMailtoUrl(payload);

      if (mode === "whatsapp") {
        window.open(waUrl, "_blank", "noopener");
        showFormFeedback(
          "success",
          `<strong>WhatsApp opened!</strong> Your selected services (starting from <strong>£${payload.total}</strong>) are pre-filled for <strong>+447533979613</strong>. <a href="${mailtoUrl}" style="text-decoration:underline;color:#93c5fd;">Also send via Email</a>`
        );
        return;
      }

      if (btnBoth) btnBoth.disabled = true;
      if (btnEmail) btnEmail.disabled = true;

      showFormFeedback(
        "success",
        `Sending your request (starting from <strong>£${payload.total}</strong>) to <strong>${BRAND_EMAIL}</strong>...`
      );

      let emailSent = false;
      try {
        await sendAutoEmail(payload);
        emailSent = true;
      } catch (_) {
        emailSent = false;
      } finally {
        if (btnBoth) btnBoth.disabled = false;
        if (btnEmail) btnEmail.disabled = false;
      }

      if (mode === "both") {
        window.open(waUrl, "_blank", "noopener");
      }

      if (emailSent) {
        showFormFeedback(
          "success",
          `<strong>Request sent to ${BRAND_EMAIL}!</strong> Starting total: <strong>£${payload.total}</strong>.<br>
          <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;color:#93c5fd;">Open pre-filled WhatsApp (+447533979613)</a>.`
        );
      } else {
        showFormFeedback(
          "success",
          `<strong>Order summary prepared (From £${payload.total})!</strong> Click below to complete delivery directly:<br>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.6rem;">
            <a class="btn btn-blue btn-sm" href="${waUrl}" target="_blank" rel="noopener">Send on WhatsApp</a>
            <a class="btn btn-outline-dark btn-sm" href="${mailtoUrl}">Open Email App (${BRAND_EMAIL})</a>
          </div>`
        );
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      handleSubmission("both");
    });

    if (btnWhatsapp) {
      btnWhatsapp.addEventListener("click", function () {
        handleSubmission("whatsapp");
      });
    }

    if (btnEmail) {
      btnEmail.addEventListener("click", function () {
        handleSubmission("email");
      });
    }
  }

  /* --------------------------------------------------------------------------
     Portfolio Filtering & Live Interactive Sample Modal (Iframe + Full Tab)
     -------------------------------------------------------------------------- */
  function initPortfolio() {
    const filterBtns = document.querySelectorAll("[data-filter]");
    const sampleCards = document.querySelectorAll("[data-category]");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        sampleCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.style.display = show ? "flex" : "none";
        });
      });
    });

    const modal = document.getElementById("sample-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const modalTitle = document.getElementById("modal-sample-title");
    const modalCategory = document.getElementById("modal-sample-category");
    const modalMetric = document.getElementById("modal-sample-metric");
    const modalSummary = document.getElementById("modal-sample-summary");
    const modalList = document.getElementById("modal-sample-deliverables");
    const modalOrderBtn = document.getElementById("modal-order-similar");
    const modalIframe = document.getElementById("modal-sample-iframe");
    const modalOpenFull = document.getElementById("modal-open-full");
    const deviceBtns = document.querySelectorAll("[data-device-view]");

    let activeSampleKey = null;

    document.querySelectorAll("[data-sample-open]").forEach((btn) => {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-sample-open");
        const sample = SAMPLES[key];
        if (!sample || !modal) return;
        activeSampleKey = key;

        if (modalTitle) modalTitle.textContent = sample.title;
        if (modalCategory) modalCategory.textContent = sample.category;
        if (modalMetric) modalMetric.textContent = sample.metric;
        if (modalSummary) modalSummary.textContent = sample.summary;
        if (modalIframe) {
          modalIframe.src = sample.url;
          modalIframe.classList.remove("mobile-view");
        }
        if (modalOpenFull) {
          modalOpenFull.href = sample.url;
        }
        deviceBtns.forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-device-view") === "desktop");
        });
        if (modalList) {
          modalList.innerHTML = sample.deliverables
            .map((item) => `<li>✓ ${item}</li>`)
            .join("");
        }

        modal.classList.add("open");
      });
    });

    deviceBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const mode = btn.getAttribute("data-device-view");
        deviceBtns.forEach((b) => b.classList.toggle("active", b === btn));
        if (modalIframe) {
          modalIframe.classList.toggle("mobile-view", mode === "mobile");
        }
      });
    });

    function closeModal() {
      if (modal) modal.classList.remove("open");
      if (modalIframe) modalIframe.src = "about:blank";
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }

    if (modalOrderBtn) {
      modalOrderBtn.addEventListener("click", function () {
        const sample = SAMPLES[activeSampleKey];
        if (sample) {
          quoteState.selectedServices = [...sample.services];
          quoteState.includeConsultation = true;
          saveState(quoteState);
        }
        closeModal();
        const builder = document.getElementById("service-builder");
        if (builder) {
          syncBuilderUI();
          builder.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = "services.html#service-builder";
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     Responsive Laptop & Tablet Mockup Iframe Scaler
     -------------------------------------------------------------------------- */
  function initMockupScalers() {
    const frames = document.querySelectorAll(".laptop-screen, .tablet-screen");
    if (!frames.length) return;

    function scaleFrame(container) {
      const iframe = container.querySelector(".mockup-iframe-scaler");
      if (!iframe) return;
      const isTablet = container.classList.contains("tablet-screen");
      const virtualW = isTablet ? 640 : 1024;
      const virtualH = isTablet ? 853 : 640;
      const rect = container.getBoundingClientRect();
      if (!rect.width) return;
      const scale = rect.width / virtualW;

      iframe.style.width = `${virtualW}px`;
      iframe.style.height = `${virtualH}px`;
      iframe.style.transform = `scale(${scale})`;
    }

    function updateAll() {
      frames.forEach(scaleFrame);
    }

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(updateAll);
      frames.forEach((f) => ro.observe(f));
    }
    window.addEventListener("resize", updateAll);
    updateAll();
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initNavigationAndScrollProgress();
    initScrollEffects();
    initAutomationTextDisplays();
    initHeroBrowserVideo();
    initMockupScalers();
    initServiceBuilder();
    initBookingForm();
    initPortfolio();
  });
})();
