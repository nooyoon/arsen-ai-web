(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = !mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden");
      document.body.classList.toggle("menu-open", !isOpen);
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
      menuBtn.setAttribute("aria-label", isOpen ? "메뉴 열기" : "메뉴 닫기");
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        document.body.classList.remove("menu-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "메뉴 열기");
      });
    });
  }

  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a[href]").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href === current || (current === "" && href === "index.html")) {
      link.setAttribute("aria-current", "page");
    }
  });

  const cohortFields = document.querySelectorAll("[data-cohort-field], [data-cohort-apply], [data-cohort-link]");
  if (cohortFields.length) {
    const isLocalPreview = ["127.0.0.1", "localhost"].includes(window.location.hostname);
    const memberSystemUrl = isLocalPreview ? "http://127.0.0.1:8124" : "https://apply.arsen-ai.com";
    const applicationUrl = `${memberSystemUrl}/frontend/join-full.html`;
    const setField = (name, value) => {
      document.querySelectorAll(`[data-cohort-field="${name}"]`).forEach((element) => {
        element.textContent = value;
      });
    };
    const setApplications = (label, href = "") => {
      document.querySelectorAll("[data-cohort-apply], [data-cohort-link]").forEach((link) => {
        if (link.hasAttribute("data-cohort-apply")) link.textContent = label;
        link.dataset.cohortState = href ? "ready" : "unavailable";
        if (href) {
          link.href = href;
          link.removeAttribute("aria-disabled");
          link.style.pointerEvents = "";
          link.style.opacity = "";
        } else {
          link.removeAttribute("href");
          link.setAttribute("aria-disabled", "true");
          link.style.pointerEvents = "none";
          link.style.opacity = "0.58";
        }
      });
    };
    const priceText = (value) => `${Number(value || 0).toLocaleString("ko-KR")}원`;
    const dateText = (value) => {
      if (!value) return "";
      const date = new Date(value);
      return Number.isNaN(date.getTime())
        ? String(value)
        : date.toLocaleDateString("ko-KR", { month: "long", day: "numeric" });
    };
    const showWaiting = () => {
      setApplications("대기 신청", applicationUrl);
      setField("heading", "다음 기수를 준비하고 있습니다.");
      setField("chip", "초급 · 다음 기수 준비 중");
      setField("summary", "일정이 공개되기 전에는 대기 신청으로 접수되며, 확정 기수로 표시되지 않습니다.");
      setField("capacity-price", "일정 · 장소 · 정원 · 가격 준비 중");
      setField("price", "모집 준비 중");
    };
    const showUnavailable = () => {
      setApplications("모집 확인 중");
      setField("heading", "모집 정보를 확인하지 못했습니다.");
      setField("chip", "모집 상태 확인 필요");
      setField("summary", "오래된 기수로 잘못 접수되지 않도록 신청을 잠시 중지했습니다. 잠시 후 다시 확인해 주세요.");
      setField("capacity-price", "모집 정보를 불러오지 못했습니다.");
      setField("price", "확인 중");
    };

    fetch(`${memberSystemUrl}/cohorts`, { headers: { Accept: "application/json" } })
      .then((response) => {
        if (!response.ok) throw new Error("cohort lookup failed");
        return response.json();
      })
      .then((payload) => {
        const cohorts = Array.isArray(payload?.data) ? payload.data : [];
        const cohort = cohorts.find((row) => row?.status === "recruiting") || cohorts[0];
        if (!cohort) {
          showWaiting();
          return;
        }
        const number = Number(cohort.cohort_number || 0);
        const label = number > 0 ? `${number}기` : "현재 기수";
        const isFull = cohort.status === "full" || Number(cohort.remaining_capacity || 0) <= 0;
        const query = new URLSearchParams({ cohort: String(cohort.id) });
        if (isFull) query.set("waitlist", "1");
        setApplications(`${label} ${isFull ? "대기 신청" : "신청하기"}`, `${applicationUrl}?${query}`);
        setField("heading", `${label} 초급 4주반${isFull ? "은 대기 접수 중입니다." : "을 모집합니다."}`);
        setField("chip", `초급 · ${label} ${isFull ? "대기" : "모집"}`);
        const dates = [dateText(cohort.starts_on), dateText(cohort.ends_on)].filter(Boolean).join(" - ");
        const details = [
          `정원 ${Number(cohort.capacity_max || 0).toLocaleString("ko-KR")}명`,
          priceText(cohort.price_krw),
          cohort.location,
          dates,
        ].filter(Boolean);
        setField("summary", cohort.summary || (isFull ? "현재 정원이 마감되어 대기 신청으로 접수됩니다." : "공개된 일정과 장소를 확인한 뒤 신청해 주세요."));
        setField("capacity-price", details.join(" · "));
        setField("price", priceText(cohort.price_krw));
      })
      .catch(showUnavailable);
  }

  if (!prefersReduced && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => revealObserver.observe(el));
    window.setTimeout(() => {
      document.querySelectorAll("[data-animate]:not(.is-visible)").forEach((el) => {
        el.classList.add("is-visible");
        revealObserver.unobserve(el);
      });
    }, 2500);
  } else {
    document.querySelectorAll("[data-animate]").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  }

  if (!prefersReduced && "IntersectionObserver" in window) {
    const startCount = (el) => {
      const target = parseInt(el.getAttribute("data-count") || "0", 10);
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 1200;
      const started = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - started) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setTimeout(() => startCount(entry.target), 420);
          countObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));
  }

  document.querySelectorAll("[data-faq-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });
  });

  document.querySelectorAll("a[href^='#']").forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
      const id = this.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
    });
  });

  const showFormMessage = (form, selector, message) => {
    const target = form.querySelector(selector);
    if (!target) return;
    if (message) target.textContent = message;
    target.classList.remove("hidden");
  };

  const hideFormMessage = (form, selector) => {
    const target = form.querySelector(selector);
    if (target) target.classList.add("hidden");
  };

  const formPayload = (form) => {
    const payload = Object.fromEntries(new FormData(form).entries());
    if (form.dataset.source) payload.source = form.dataset.source;
    if (form.dataset.topic) payload.topic = form.dataset.topic;
    if (form.dataset.productInterest) payload.product_interest = form.dataset.productInterest;
    const contact = String(payload.contact || "").trim();
    if (contact) {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
      const digits = contact.replace(/[^\d]/g, "");
      if (payload.source === "home_newsletter") {
        payload.phone = contact;
        payload.contact_type = "phone";
        payload.topic = `${payload.topic || "소식 받기"} · 번호`;
        payload.product_interest = "메인 소식 받기 · 번호";
      } else if (isEmail) {
        payload.email = contact;
        payload.contact_type = "email";
      } else if (digits.length >= 7) {
        payload.phone = contact;
        payload.contact_type = "phone";
      }
    }
    payload.page_url = window.location.href;
    payload.referrer = document.referrer || "";
    payload.consent_privacy = String(payload.consent_privacy || "").toLowerCase() === "true";
    return payload;
  };

  document.querySelectorAll("[data-consultation-form]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const button = form.querySelector("button[type='submit']");
      const original = button ? button.textContent : "";
      hideFormMessage(form, "[data-success]");
      hideFormMessage(form, "[data-error]");
      if (button) {
        button.disabled = true;
        button.textContent = "접수 중...";
      }
      try {
        const endpoint = form.dataset.endpoint || "https://apply.arsen-ai.com/api/consultations";
        const payload = formPayload(form);
        if (!payload.consent_privacy) throw new Error("개인정보 수집·이용 동의가 필요합니다.");
        if (form.dataset.source === "home_newsletter") {
          if (String(payload.consent_marketing || "").toLowerCase() !== "true") {
            throw new Error("광고성 소식 수신 동의가 필요합니다.");
          }
          const name = String(payload.name || "").trim();
          const digits = String(payload.phone || payload.contact || "").replace(/[^\d]/g, "");
          if (!name) throw new Error("이름을 입력해주세요.");
          if (digits.length < 7) throw new Error("전화번호를 입력해주세요.");
        }
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.ok === false) {
          throw new Error(data.detail || data.message || "상담 접수에 실패했습니다.");
        }
        showFormMessage(form, "[data-success]", data.message || "상담 신청이 접수되었습니다. 확인 후 연락드리겠습니다.");
        form.reset();
      } catch (error) {
        showFormMessage(form, "[data-error]", error.message || "상담 접수 중 오류가 발생했습니다.");
      } finally {
        if (button) {
          button.textContent = original;
          button.disabled = false;
        }
      }
    });
  });

})();
