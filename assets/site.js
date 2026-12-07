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
      const menuName = menuBtn.dataset.menuName || "메뉴";
      menuBtn.setAttribute("aria-label", menuName + (isOpen ? " 열기" : " 닫기"));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        document.body.classList.remove("menu-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", (menuBtn.dataset.menuName || "메뉴") + " 열기");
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

  const COURSE_OPTIONS = {
    oneday: { source: "course_oneday_202612", label: "주말 원데이", product: "주말 원데이 · 1인 50만 원 · 10:00~18:00 · 영등포시장역", dates: ["12/19(토)", "12/20(일)"] },
    membership: { source: "course_thursday_202612", label: "목요일 멤버십", product: "목요일 멤버십 · 30만 원 · 4회 · 매봉역", dates: null, needsPrior: true },
  };

  document.querySelectorAll("[data-course-apply]").forEach((form) => {
    const dates = form.querySelector("[data-course-dates]");
    const note = form.querySelector("[data-membership-note]");
    const sync = () => {
      const picked = form.querySelector("input[name='course']:checked");
      const oneday = picked && picked.value === "oneday";
      const membership = picked && picked.value === "membership";
      if (dates) {
        dates.classList.toggle("hidden", !oneday);
        dates.disabled = !oneday;
      }
      if (note) note.classList.toggle("hidden", !membership);
      form.querySelectorAll("[data-membership-only]").forEach((box) => {
        box.classList.toggle("hidden", !membership);
        box.querySelectorAll("input, textarea").forEach((field) => { field.disabled = !membership; });
      });
    };
    // 730: 선택 동의를 해야 선택 항목을 적을 수 있고, 동의를 끄면 적은 값은 보내지 않는다.
    const optionalConsent = form.querySelector("[data-optional-consent]");
    const optionalFields = form.querySelector("[data-optional-fields]");
    const syncOther = () => {
      form.querySelectorAll("[data-other-toggle]").forEach((select) => {
        const other = form.querySelector(`#${select.dataset.otherToggle}`);
        if (!other) return;
        const show = select.value === "other" && !select.disabled && !(optionalFields && optionalFields.disabled);
        other.classList.toggle("hidden", !show);
        other.disabled = !show;
      });
    };
    const syncOptional = () => {
      if (optionalFields) optionalFields.disabled = !(optionalConsent && optionalConsent.checked);
      syncOther();
    };
    if (optionalConsent) optionalConsent.addEventListener("change", syncOptional);
    form.querySelectorAll("[data-other-toggle]").forEach((select) => select.addEventListener("change", syncOther));
    form.addEventListener("reset", () => window.setTimeout(syncOptional, 0));
    syncOptional();
    form.querySelectorAll("input[name='course']").forEach((input) => input.addEventListener("change", sync));
    form.addEventListener("reset", () => window.setTimeout(sync, 0));
    document.querySelectorAll("[data-course-pick]").forEach((link) => {
      link.addEventListener("click", () => {
        const input = form.querySelector(`input[name='course'][value='${link.dataset.coursePick}']`);
        if (input) input.checked = true;
        sync();
      });
    });
    sync();
  });

  const formPayload = (form) => {
    const payload = Object.fromEntries(new FormData(form).entries());
    if (payload.product_interest === "AI 자동화 실습 강의" ||
        ["AI 자동화 제작 4주반 수요", "사이드 프로젝트 구현반 대기"].includes(payload.topic)) {
      throw new Error("강의 문의는 카카오톡 1:1 안내를 이용해 주세요.");
    }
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
    if (form.hasAttribute("data-course-apply")) {
      const course = COURSE_OPTIONS[payload.course];
      if (!course) throw new Error("과정을 선택해주세요.");
      const date = course.dates ? String(payload.course_date || "") : "";
      if (course.dates && !course.dates.includes(date)) throw new Error("원데이 날짜를 선택해주세요.");
      const want = String(payload.course_want || "").trim();
      const assets = String(payload.course_assets || "").trim();
      const prior = course.needsPrior ? String(payload.course_prior || "").trim() : "";
      if (course.needsPrior && !prior) throw new Error("멤버십은 수강 경험자 전용입니다. 이전에 참여한 강의·회차를 적어주세요.");
      if (!want) throw new Error("만들고 싶은 것을 적어주세요.");
      if (!assets) throw new Error("가지고 계신 자료·도구를 적어주세요. 없으면 '없음'이라고 적어주세요.");
      if (!String(payload.name || "").trim()) throw new Error("이름을 입력해주세요.");
      if (String(payload.phone || "").replace(/[^\d]/g, "").length < 9) throw new Error("연락 가능한 전화번호를 입력해주세요.");
      payload.source = course.source;
      payload.topic = date ? `${course.label} · ${date}` : course.label;
      payload.product_interest = course.product;
      payload.message = [
        `[강의 신청] ${course.product}`,
        date ? `희망 날짜: ${date}` : "시작일: 신청 확인 후 개별 안내",
        prior ? `이전 참여: ${prior.slice(0, 200)}` : "",
        `만들고 싶은 것: ${want.slice(0, 800)}`,
        `가지고 있는 자료·도구: ${assets.slice(0, 800)}`,
      ].filter(Boolean).join("\n");
      // 730: 필수·선택·광고 동의를 따로 보낸다. 선택 동의가 없으면 선택 항목은 보내지 않는다.
      if (String(payload.consent_age14 || "") !== "true") throw new Error("만 14세 이상만 온라인으로 신청할 수 있습니다. 14세 미만은 문의 채널로 연락해 주세요.");
      payload.consent_version = "course-apply-2026-12-v1";
      payload.consent_age14 = true;
      payload.consent_optional = String(payload.consent_optional || "") === "true";
      const optionalKeys = ["job", "job_other", "ai_level", "purpose_note", "referral", "referral_other"];
      if (payload.consent_optional) {
        payload.purposes = new FormData(form).getAll("purposes");
        optionalKeys.forEach((key) => { if (payload[key] === "") delete payload[key]; });
      } else {
        optionalKeys.forEach((key) => delete payload[key]);
        delete payload.purposes;
      }
      payload.marketing_sms = String(payload.marketing_sms || "") === "true";
      payload.marketing_kakao = String(payload.marketing_kakao || "") === "true";
      delete payload.course;
      delete payload.course_prior;
      delete payload.course_date;
      delete payload.course_want;
      delete payload.course_assets;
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
        showFormMessage(form, "[data-success]", form.dataset.successMessage || data.message || "상담 신청이 접수되었습니다. 확인 후 연락드리겠습니다.");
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
