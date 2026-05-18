(function () {
  "use strict";

  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMobile = document.querySelector("[data-nav-mobile]");

  if (navToggle && navMobile) {
    navToggle.addEventListener("click", () => {
      const open = navMobile.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll(".search-widget__tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const group = tab.closest(".search-widget__tabs");
      group.querySelectorAll(".search-widget__tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
    });
  });

  document.querySelectorAll("[data-counter]").forEach((wrap) => {
    const input = wrap.querySelector('input[type="hidden"]');
    const display = wrap.querySelector("[data-counter-value]");
    const min = Number(wrap.dataset.min ?? 0);
    const max = Number(wrap.dataset.max ?? 9);

    const setValue = (next) => {
      const v = Math.min(max, Math.max(min, next));
      input.value = String(v);
      display.textContent = String(v);
    };

    wrap.querySelector("[data-counter-minus]")?.addEventListener("click", () => {
      setValue(Number(input.value) - 1);
    });
    wrap.querySelector("[data-counter-plus]")?.addEventListener("click", () => {
      setValue(Number(input.value) + 1);
    });
  });

  const validateField = (field) => {
    const input = field.querySelector("input, select, textarea");
    const msg = field.querySelector(".field__error");
    if (!input || !msg) return true;

    let valid = true;
    let text = "";

    if (input.required && !input.value.trim()) {
      valid = false;
      text = msg.dataset.required || "This field is required.";
    } else if (input.type === "email" && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      valid = false;
      text = "Please enter a valid email address.";
    } else if (input.type === "date" && input.value && input.dataset.pastOk !== "true") {
      const chosen = new Date(input.value + "T12:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        valid = false;
        text = "Please enter a valid date — your travel date cannot be in the past.";
      }
    } else if (input.dataset.match) {
      const other = document.querySelector(input.dataset.match);
      if (other && input.value !== other.value) {
        valid = false;
        text = msg.dataset.mismatch || "These fields do not match.";
      }
    } else if (input.pattern && input.value) {
      const re = new RegExp(input.pattern);
      if (!re.test(input.value)) {
        valid = false;
        text = msg.dataset.pattern || "Please check this value and try again.";
      }
    }

    field.classList.toggle("is-error", !valid);
    msg.textContent = text;
    input.setAttribute("aria-invalid", valid ? "false" : "true");
    return valid;
  };

  document.querySelectorAll("[data-validate]").forEach((form) => {
    form.querySelectorAll("input, select, textarea").forEach((input) => {
      input.addEventListener("blur", () => validateField(input.closest(".field")));
    });

    form.addEventListener("submit", (e) => {
      let ok = true;
      form.querySelectorAll(".field").forEach((field) => {
        if (!validateField(field)) ok = false;
      });
      if (!ok) {
        e.preventDefault();
        const first = form.querySelector(".field.is-error input, .field.is-error select");
        first?.focus();
      }
    });
  });

  document.querySelectorAll("[data-filter]").forEach((bar) => {
    const grid = document.querySelector(bar.dataset.filter);
    if (!grid) return;

    bar.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;

      bar.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");

      const region = chip.dataset.region;
      grid.querySelectorAll("[data-region]").forEach((card) => {
        const show = region === "all" || card.dataset.region === region;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  const booking = document.querySelector("[data-booking]");
  if (booking) {
    const panels = booking.querySelectorAll(".booking-step");
    const progressSteps = booking.querySelectorAll(".booking-progress__step");
    const label = booking.querySelector("[data-step-label]");
    let current = 0;

    const titles = [
      "Step 1 of 4 — Search",
      "Step 2 of 4 — Select Flight",
      "Step 3 of 4 — Passenger Details",
      "Step 4 of 4 — Payment",
    ];

    const showStep = (index) => {
      current = index;
      panels.forEach((p, i) => p.classList.toggle("is-active", i === index));
      progressSteps.forEach((s, i) => {
        s.classList.toggle("is-current", i === index);
        s.classList.toggle("is-complete", i < index);
      });
      if (label) label.textContent = titles[index];
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    booking.querySelectorAll("[data-next-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const form = btn.closest(".booking-step")?.querySelector("[data-validate]");
        if (form) {
          let ok = true;
          form.querySelectorAll(".field").forEach((f) => {
            if (!validateField(f)) ok = false;
          });
          if (!ok) return;
        }
        if (current < panels.length - 1) showStep(current + 1);
      });
    });

    booking.querySelectorAll("[data-prev-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (current > 0) showStep(current - 1);
      });
    });

    showStep(0);
  }
})();
