/* ==========================================================================
   Bhandariya — Interactive Logic & Lead Capture
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky Header Scroll Shadow + Scroll Progress Bar
  const header = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const handleScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Subtle Hero Visual Pointer Tilt (desktop only)
  const heroFrame = document.querySelector(".hero-image-frame");
  if (heroFrame && window.matchMedia("(pointer: fine)").matches) {
    heroFrame.addEventListener("mousemove", (e) => {
      const r = heroFrame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroFrame.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateY(-2px)`;
    });
    heroFrame.addEventListener("mouseleave", () => {
      heroFrame.style.transform = "";
    });
  }

  // 2. Mobile Navigation Drawer
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Scroll Reveal Animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  };

  // 4. Service Quote Quick-Select
  const serviceSelect = document.getElementById("client-service");
  document.querySelectorAll(".service-select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const svc = btn.getAttribute("data-service");
      if (serviceSelect && svc) {
        serviceSelect.value = svc;
      }
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("client-name")?.focus(), 450);
    });
  });

  // 5. Portfolio Category Filtering
  const filterTabs = document.querySelectorAll(".filter-tab");
  const workCards = document.querySelectorAll(".work-card");
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.getAttribute("data-filter");
      workCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 6. Case Study Modal
  const caseData = {
    "shopify-cod": {
      category: "AI Voice Agent · Freelance Delivery",
      title: "Shopify COD Calling Agent",
      image: "assets/proj-shopify-cod.jpg",
      metrics: [
        { val: "LIVE", label: "Running in production" },
        { val: "Shopify", label: "Webhook order sync" },
        { val: "Real-Time", label: "Automated voice verify" }
      ],
      challenge:
        "Challenge: E-commerce stores using Cash-on-Delivery (COD) lose time and shipping costs chasing manual order confirmations over the phone.",
      solution:
        "Solution: Built and deployed a live AI Calling Agent that captures COD order events from Shopify, places automated outbound verification calls, confirms order intent live, and syncs outcomes directly back into the store workflow."
    },
    "bgmi-predictor": {
      category: "Custom Tool · Machine Learning + Flask",
      title: "BGMI Win Predictor",
      image: "assets/proj-bgmi-predictor.jpg",
      repo: "https://github.com/HARSHHIRPARA1252/Adst_final_project",
      metrics: [
        { val: "1,056", label: "BMSD team-match rows" },
        { val: "0.0585", label: "Holdout Brier score" },
        { val: "2.7640", label: "Conditional log loss" }
      ],
      challenge:
        "Challenge: Earlier training code calibrated on its evaluation set and mixed incomplete match CSVs, causing biased WWCD win probabilities.",
      solution:
        "Solution: Audited all 66 BMSD, 18 BGIS, and 18 BMPS matches, removed overlapping/incomplete records, and retrained a calibrated Random Forest using a strict 6-match chronological holdout with expanding whole-match folds."
    },
    "quiz-portal": {
      category: "Web Development · Full-Stack Platform",
      title: "Online Quiz Portal",
      image: "assets/proj-quiz-portal.jpg",
      repo: "https://github.com/HARSHHIRPARA1252/ONLINEQUIZPORTAL",
      metrics: [
        { val: "+4 / -1", label: "Negative-marking logic" },
        { val: "5 min", label: "Brute-force lockout" },
        { val: "SQLite3", label: "Relational backend" }
      ],
      challenge:
        "Challenge: Creating a secure, role-based assessment system that prevents cheating retries and automates grading for educators.",
      solution:
        "Solution: Built a full-stack Flask, Jinja2, and SQLite platform featuring Werkzeug password hashing, 5-minute login lockouts, automated +4/-1/0 scoring with A–Fail grades, and a live teacher dashboard."
    },
    "gitcommit-suite": {
      category: "Custom Tool · Python Automation",
      title: "GitCommit Suite",
      image: "assets/proj-gitcommit-suite.jpg",
      repo: "https://github.com/HARSHHIRPARA1252/python-capstone-project",
      metrics: [
        { val: "CLI + GUI", label: "Dual interface" },
        { val: "12+ Ops", label: "Automated Git actions" },
        { val: "Multi-Repo", label: "CSV registry tracking" }
      ],
      challenge:
        "Challenge: Managing daily status checks, staging, commits, and syncs across multiple Git repositories manually is repetitive and error-prone.",
      solution:
        "Solution: Created a Python automation suite with both CLI and GUI controllers backed by a CSV registry, wrapping Git Bash commands for status inspection, staging, auto-commits, pull/push sync, and history logs."
    },
    bloodconnect: {
      category: "Web Development · Healthcare App",
      title: "BloodConnect 360",
      image: "assets/proj-bloodconnect-360.jpg",
      repo: "https://github.com/HARSHHIRPARA1252/capstone_fft_project",
      metrics: [
        { val: "Group/City", label: "Live donor filtering" },
        { val: "6+ Views", label: "Responsive multi-page" },
        { val: "Fast UI", label: "HTML/CSS/JS + Node" }
      ],
      challenge:
        "Challenge: Urgent blood requests require fast discovery of matching, available donors without navigating clunky directories.",
      solution:
        "Solution: Designed and deployed a responsive multi-page emergency blood donor finder and request management app with filtering by blood group, city, and availability plus donor registration and request dashboards."
    },
    sooctcolon: {
      category: "Digital Marketing · Client Work",
      title: "Softcolon",
      image: "assets/proj-sooctcolon.jpg",
      metrics: [
        { val: "SEO", label: "Search visibility" },
        { val: "Ads", label: "Audience targeting" },
        { val: "Tracking", label: "Campaign analytics" }
      ],
      challenge:
        "Challenge: Building consistent digital visibility and reaching the right audience without wasting budget on broad, untargeted campaigns.",
      solution:
        "Solution: Executed focused digital marketing for Softcolon covering audience segmentation, SEO fundamentals, social/ad creatives, and performance tracking aimed at steady, qualified growth."
    },
    tinitoy: {
      category: "Web Dev · Marketing & Ads · Client: Darshan Dhameliya",
      title: "tinitoy.com",
      image: "assets/marketing.jpg",
      liveUrl: "https://tinitoy.com",
      metrics: [
        { val: "Full Web", label: "Custom storefront" },
        { val: "Ads + SEO", label: "Paid & organic growth" },
        { val: "Brand Copy", label: "Content & messaging" }
      ],
      challenge:
        "Challenge: Launching tinitoy.com with a complete online presence that looks trustworthy, communicates the brand clearly, and attracts ready-to-buy customers.",
      solution:
        "Solution: Built the tinitoy.com website end-to-end for client Darshan Dhameliya along with brand writing, digital marketing, and paid ad campaigns tailored for reach and conversions."
    }
  };

  const modal = document.getElementById("case-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCta = document.getElementById("modal-cta");
  const modalLiveLink = document.getElementById("modal-live-link");
  const modalRepoLink = document.getElementById("modal-repo-link");

  const openModal = (key) => {
    const data = caseData[key];
    if (!data) return;
    document.getElementById("modal-category").textContent = data.category;
    document.getElementById("modal-title").textContent = data.title;
    const img = document.getElementById("modal-image");
    img.src = data.image;
    img.alt = data.title;
    document.getElementById("modal-challenge").textContent = data.challenge;
    document.getElementById("modal-solution").textContent = data.solution;
    document.getElementById("modal-metrics").innerHTML = data.metrics
      .map(
        (m) => `
        <div>
          <div class="modal-metric-val">${m.val}</div>
          <div class="modal-metric-label">${m.label}</div>
        </div>`
      )
      .join("");
    if (modalLiveLink) {
      if (data.liveUrl) {
        modalLiveLink.href = data.liveUrl;
        modalLiveLink.textContent = `Visit ${data.title} ↗`;
        modalLiveLink.style.display = "inline-flex";
      } else {
        modalLiveLink.style.display = "none";
      }
    }
    if (modalRepoLink) {
      if (data.repo) {
        modalRepoLink.href = data.repo;
        modalRepoLink.style.display = "inline-flex";
      } else {
        modalRepoLink.style.display = "none";
      }
    }
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  workCards.forEach((card) => {
    card.addEventListener("click", () => {
      openModal(card.getAttribute("data-case"));
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modalCta?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // 7. Interactive Project Estimator
  const estServices = document.querySelectorAll("#est-services .chip");
  const estTimelines = document.querySelectorAll("#est-timeline .chip");
  const estCurrencies = document.querySelectorAll("#est-currency .chip");
  const estOutput = document.getElementById("est-output");
  const estNote = document.getElementById("est-note");
  const estApplyBtn = document.getElementById("est-apply-btn");

  const INR_RATE = 85;
  let currentCurrency = "INR";

  const updateEstimate = () => {
    let min = 0;
    let max = 0;
    const names = [];
    estServices.forEach((chip) => {
      if (chip.classList.contains("selected")) {
        min += Number(chip.dataset.min);
        max += Number(chip.dataset.max);
        names.push(chip.textContent.trim());
      }
    });

    const activeTimeline = document.querySelector("#est-timeline .chip.selected");
    const mult = activeTimeline ? Number(activeTimeline.dataset.mult) : 1;
    const tLabel = activeTimeline ? activeTimeline.dataset.label : "Standard";

    if (names.length === 0) {
      estOutput.textContent = "Select a service";
      estNote.textContent = "Pick at least one capability above to calculate a ballpark range.";
      return;
    }

    if (currentCurrency === "INR") {
      const totalMin = Math.round((min * mult * INR_RATE) / 5000) * 5000;
      const totalMax = Math.round((max * mult * INR_RATE) / 5000) * 5000;
      estOutput.textContent = `₹${totalMin.toLocaleString("en-IN")} – ₹${totalMax.toLocaleString("en-IN")}`;
    } else {
      const totalMin = Math.round((min * mult) / 50) * 50;
      const totalMax = Math.round((max * mult) / 50) * 50;
      estOutput.textContent = `$${totalMin.toLocaleString("en-US")} – $${totalMax.toLocaleString("en-US")}`;
    }
    estNote.textContent = `Includes ${names.join(" + ")} on a ${tLabel} schedule. Final quote is locked after a free discovery call.`;
  };

  estCurrencies.forEach((chip) => {
    chip.addEventListener("click", () => {
      estCurrencies.forEach((c) => c.classList.remove("selected"));
      chip.classList.add("selected");
      currentCurrency = chip.dataset.curr || "INR";
      updateEstimate();
    });
  });

  estServices.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("selected");
      // Ensure at least one remains selected
      const anySelected = Array.from(estServices).some((c) => c.classList.contains("selected"));
      if (!anySelected) chip.classList.add("selected");
      updateEstimate();
    });
  });

  estTimelines.forEach((chip) => {
    chip.addEventListener("click", () => {
      estTimelines.forEach((c) => c.classList.remove("selected"));
      chip.classList.add("selected");
      updateEstimate();
    });
  });

  estApplyBtn?.addEventListener("click", () => {
    const selected = Array.from(estServices)
      .filter((c) => c.classList.contains("selected"))
      .map((c) => c.textContent.trim());
    const activeTimeline = document.querySelector("#est-timeline .chip.selected");
    const briefEl = document.getElementById("client-brief");
    const range = estOutput.textContent;

    if (serviceSelect) {
      if (selected.length > 1) serviceSelect.value = "Full Package";
      else if (selected[0]?.includes("Voice")) serviceSelect.value = "AI Voice Agent";
      else if (selected[0]?.includes("Tool")) serviceSelect.value = "Custom Tools";
      else if (selected[0]?.includes("Web")) serviceSelect.value = "Web Development";
      else if (selected[0]?.includes("Marketing")) serviceSelect.value = "Digital Marketing";
    }

    if (briefEl) {
      briefEl.value = `Interested in: ${selected.join(", ")}.\nTimeline: ${activeTimeline?.dataset.label || "Standard"}.\nEstimated budget from calculator: ${range}.\n\nProject goals: `;
    }

    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    showToast("Estimate added to your inquiry form");
    setTimeout(() => document.getElementById("client-name")?.focus(), 450);
  });

  updateEstimate();

  // 8. FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const content = item.querySelector(".faq-content");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-content").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });

  // 9. Copy to Clipboard
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  // 10. Lead Form Validation & Submission
  const form = document.getElementById("lead-form");
  const successBox = document.getElementById("form-success");
  const resetBtn = document.getElementById("reset-form-btn");

  const clearErrors = () => {
    ["err-name", "err-email", "err-brief"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    });
  };

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors();

    const name = document.getElementById("client-name").value.trim();
    const email = document.getElementById("client-email").value.trim();
    const service = document.getElementById("client-service").value;
    const budget = document.getElementById("client-budget").value;
    const brief = document.getElementById("client-brief").value.trim();

    let valid = true;
    if (name.length < 2) {
      document.getElementById("err-name").textContent = "Please enter your name.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("err-email").textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (brief.length < 10) {
      document.getElementById("err-brief").textContent = "Please share a quick sentence about your project.";
      valid = false;
    }
    if (!valid) return;

    const payload = { name, email, service, budget, brief, timestamp: new Date().toISOString() };

    const submitBtn = document.getElementById("submit-lead-btn");
    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch {
      // Fall back silently to localStorage if offline
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }

    // Also save locally as backup
    const leads = JSON.parse(localStorage.getItem("bhandariya_leads") || "[]");
    leads.push(payload);
    localStorage.setItem("bhandariya_leads", JSON.stringify(leads));

    document.getElementById("success-name").textContent = name.split(" ")[0];
    document.getElementById("success-service").textContent = service;
    document.getElementById("success-email").textContent = email;

    form.style.display = "none";
    successBox.classList.add("visible");
    showToast("Inquiry submitted successfully");
  });

  resetBtn?.addEventListener("click", () => {
    form.reset();
    clearErrors();
    successBox.classList.remove("visible");
    form.style.display = "";
  });
});
