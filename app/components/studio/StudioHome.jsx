"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { StudioFooter, StudioHeader } from "./StudioChrome";

const REPO_URL = "https://github.com/hisyaamk/baseec";

const KEYS = ["s", "h", "i", "p"];

const KEY_MESSAGES = {
  s: "Software that earns its place in the business.",
  h: "Human questions before the dashboard.",
  i: "Ideas get a blueprint before they get code.",
  p: "Products shipped with the people who use them.",
};

const TIMELINE = [
  {
    hash: "6e2d7ac",
    date: "24 Aug 2021",
    datetime: "2021-08-24T14:02:07+07:00",
    title: "A landing page. A place to start.",
    body: "The first landing page, built before the venture had a proper home.",
  },
  {
    hash: "3822303",
    date: "10 Sep 2021",
    datetime: "2021-09-10T18:19:51+07:00",
    title: "A README, checked in.",
    body: "The repository gets a front door and a short introduction.",
  },
  {
    hash: "6e6bd78",
    date: "27 Sep 2023",
    datetime: "2023-09-27T13:26:34+07:00",
    title: "The README moves on.",
    body: "Notes on the stack, the setup, and how to run the project.",
  },
  {
    hash: "5620155",
    date: "4 Apr 2026",
    datetime: "2026-04-04T22:21:13+07:00",
    title: "A home for the work.",
    body: "One page for software, design, and data, with the cases kept close.",
  },
];

const STEPS = [
  {
    index: "01",
    title: "Brief and blueprint",
    detail:
      "A 1-3 day briefing aligns the objective, scope, and success metrics. Then we define the UX, technical approach, and rollout priorities.",
    preview: "preview-open",
    alt: "Calcura access screen detail with the product description and release note.",
  },
  {
    index: "02",
    title: "Build in sprints",
    detail:
      "Weeks 2 to 5. Weekly updates keep decisions sharp and the work visible, with working software at the end of each sprint.",
    preview: "preview-connect",
    alt: "Calcura sign-in form with username, password, and Google login.",
  },
  {
    index: "03",
    title: "Launch and handover",
    detail:
      "The final week. You receive production-ready assets, documentation, and support for the first weeks after launch.",
    preview: "preview-review",
    alt: "Calcura access screen shown in full.",
  },
];

const CALLOUTS = [
  {
    number: "1",
    title: "Point of care",
    body: "Calcura is designed for healthcare professionals in the moment of care, not for retrospective reporting.",
  },
  {
    number: "2",
    title: "Fast by default",
    body: "A medical calculator should not make people wait. Speed is part of the product, not a bonus.",
  },
  {
    number: "3",
    title: "Comprehensive",
    body: "A broad set of medical calculations collected in one focused tool.",
  },
];

const POPOVER_THEN = [TIMELINE[0], TIMELINE[1]];
const POPOVER_NOW = [TIMELINE[1], TIMELINE[3]];

function CursorArrow() {
  return (
    <svg viewBox="0 0 27 30" aria-hidden="true" focusable="false">
      <path
        d="M3.2 2.4 24 14.7l-9.1 2.1-3.5 9.6L3.2 2.4Z"
        fill="currentColor"
        stroke="#fff"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BrowserArt() {
  return (
    <svg className="study-vector" viewBox="0 0 194 111" fill="none" aria-hidden="true" focusable="false">
      <g transform="rotate(3 97 55.5)">
        <rect x="1" y="5" width="192" height="105" rx="11" fill="#fff" stroke="#e2e2de" />
        <rect x="1" y="5" width="192" height="21" rx="10" fill="#f8f8f6" />
        <circle cx="12" cy="18" r="2" fill="#e6b5a8" />
        <circle cx="20" cy="18" r="2" fill="#e6d6b0" />
        <circle cx="28" cy="18" r="2" fill="#b5dac7" />
        <rect x="52" y="15" width="74" height="5" rx="2.5" fill="#e3e3df" />
        <rect x="12" y="37" width="79" height="54" rx="5" fill="#f1f1ef" />
        <rect x="19" y="46" width="29" height="5" rx="2.5" fill="#c7c7c3" />
        <rect x="19" y="58" width="60" height="4" rx="2" fill="#d8d8d4" />
        <rect x="19" y="68" width="44" height="4" rx="2" fill="#e0e0dc" />
        <rect x="20" y="79" width="30" height="7" rx="3.5" fill="#9baa96" />
        <rect x="100" y="38" width="72" height="5" rx="2.5" fill="#ccccca" />
        <rect x="101" y="51" width="64" height="4" rx="2" fill="#e1e1dd" />
        <rect x="101" y="60" width="52" height="4" rx="2" fill="#e8e8e4" />
        <rect x="102" y="74" width="56" height="14" rx="7" fill="#8e8cff" />
        <text x="121" y="84.5" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="9" fill="#1d1d1f">
          Web
        </text>
      </g>
    </svg>
  );
}

function CodeArt() {
  return (
    <svg className="study-vector" viewBox="0 0 184 104" fill="none" aria-hidden="true" focusable="false">
      <g transform="rotate(-2 92 52)">
        <rect x="1" y="3" width="182" height="98" rx="11" fill="#fff" stroke="#e2e2de" />
        <rect x="5" y="7" width="39" height="86" rx="6" fill="#f0f0ee" />
        <circle cx="19" cy="17" r="3.5" fill="#3bb273" />
        <rect x="15" y="29" width="24" height="5" rx="2.5" fill="#cccfcb" />
        <rect x="14" y="40" width="18" height="4" rx="2" fill="#d7d7d2" />
        <rect x="14" y="50" width="22" height="4" rx="2" fill="#d7d7d2" />
        <rect x="14" y="60" width="17" height="4" rx="2" fill="#e0e0dd" />
        <rect x="59" y="20" width="77" height="5" rx="2.5" fill="#cacac6" />
        <rect x="58" y="36" width="49" height="39" rx="5" fill="#ededea" />
        <rect x="115" y="38" width="52" height="39" rx="5" fill="#f1f1ef" />
        <rect x="64" y="46" width="28" height="5" rx="2.5" fill="#cfcfcb" />
        <rect x="119" y="47" width="39" height="5" rx="2.5" fill="#d2d2cd" />
        <rect x="119" y="57" width="28" height="5" rx="2.5" fill="#dfdfdb" />
        <rect x="57" y="83" width="55" height="4" rx="2" fill="#e2e2de" />
        <rect x="119" y="85" width="42" height="4" rx="2" fill="#e2e2de" />
        <rect x="122" y="81" width="51" height="19" rx="9" fill="#ff7a59" />
        <text x="132" y="94" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="9" fill="#1d1d1f">
          Code
        </text>
      </g>
    </svg>
  );
}

function PhonesArt() {
  return (
    <svg className="study-vector" viewBox="0 0 157 150" fill="none" aria-hidden="true" focusable="false">
      <g transform="rotate(3 78.5 75)">
        <rect x="5" y="10" width="65" height="129" rx="13" fill="#fff" stroke="#d8d8d4" />
        <rect x="28" y="18" width="16" height="4" rx="2" fill="#d5d5d1" />
        <rect x="12" y="35" width="49" height="44" rx="6" fill="#f1f1ef" />
        <rect x="15" y="88" width="36" height="4" rx="2" fill="#cfcfcb" />
        <rect x="15" y="97" width="28" height="4" rx="2" fill="#e0e0dc" />
        <rect x="16" y="112" width="46" height="13" rx="6.5" fill="#ff7a59" />
        <rect x="75" y="16" width="70" height="127" rx="13" fill="#fff" stroke="#d8d8d4" />
        <rect x="100" y="22" width="16" height="4" rx="2" fill="#d5d5d1" />
        <rect x="83" y="41" width="54" height="50" rx="6" fill="#eff3ec" />
        <circle cx="106" cy="66" r="11" fill="#c9ddca" />
        <rect x="99" y="62" width="12" height="6" rx="3" fill="#85af92" />
        <rect x="88" y="101" width="43" height="4" rx="2" fill="#d2d7cf" />
        <rect x="87" y="117" width="52" height="14" rx="7" fill="#dfff5f" />
        <rect x="3" y="116" width="49" height="19" rx="9.5" fill="#dfff5f" />
        <text x="14" y="129" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="9" fill="#1d1d1f">
          Data
        </text>
      </g>
    </svg>
  );
}

function MiniTimeline({ items }) {
  return (
    <ol className="mini-timeline">
      {items.map((item) => (
        <li key={item.hash}>
          <code>{item.hash}</code>
          <span>{item.title}</span>
          <time dateTime={item.datetime}>{item.date}</time>
        </li>
      ))}
    </ol>
  );
}

export default function StudioHome({ projects = [], team = [], plans = [] }) {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyTab, setHistoryTab] = useState("then");
  const [pressedKey, setPressedKey] = useState("");
  const [note, setNote] = useState("One small venture. A lot of careful work.");
  const [activeNav, setActiveNav] = useState("work");
  const [caseProject, setCaseProject] = useState(null);

  const heroRef = useRef(null);
  const anchorRef = useRef(null);
  const triggerRef = useRef(null);
  const visitorRef = useRef(null);
  const studyRef = useRef(null);
  const dialogRef = useRef(null);
  const closeTimer = useRef(null);
  const pressTimer = useRef(null);
  const historyOpenRef = useRef(false);
  const caseOpenRef = useRef(false);
  const heroVisibleRef = useRef(true);
  const restoringFocus = useRef(false);

  const featureProject = projects[0] || null;
  const isCalcura = Boolean(featureProject) && /calc/i.test(featureProject.title);
  const teamLabel =
    team.length === 1
      ? "One person."
      : team.length === 2
        ? "Two people."
        : team.length === 3
          ? "Three people."
          : team.length > 3
            ? `${team.length} people.`
            : "A small team.";

  useEffect(() => {
    historyOpenRef.current = historyOpen;
  }, [historyOpen]);

  useEffect(() => {
    caseOpenRef.current = Boolean(caseProject);
  }, [caseProject]);

  useEffect(() => {
    heroRef.current?.classList.toggle("history-open", historyOpen);
  }, [historyOpen]);

  useEffect(() => {
    let lenis = null;
    let cancelled = false;
    let generation = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");

    const setup = async () => {
      const current = ++generation;
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      if (reduced.matches || !fine.matches) return;
      const { default: Lenis } = await import("lenis");
      if (cancelled || current !== generation) return;
      lenis = new Lenis({
        autoRaf: true,
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        prevent: (node) => Boolean(node.closest?.(".commit-popover")),
      });
    };

    setup();
    reduced.addEventListener("change", setup);
    fine.addEventListener("change", setup);
    return () => {
      cancelled = true;
      reduced.removeEventListener("change", setup);
      fine.removeEventListener("change", setup);
      lenis?.destroy();
    };
  }, []);

  const closeHistory = useCallback((restoreFocus = false) => {
    clearTimeout(closeTimer.current);
    setHistoryOpen(false);
    if (restoreFocus) {
      restoringFocus.current = true;
      triggerRef.current?.focus({ preventScroll: true });
      restoringFocus.current = false;
    }
  }, []);

  const openHistory = useCallback(() => {
    clearTimeout(closeTimer.current);
    setHistoryOpen(true);
  }, []);

  useEffect(() => {
    if (!historyOpen) return;
    const onPointerDown = (event) => {
      if (anchorRef.current && !anchorRef.current.contains(event.target)) {
        closeHistory();
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeHistory(true);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [historyOpen, closeHistory]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        heroVisibleRef.current = entry.isIntersecting;
        hero.classList.toggle("motion-paused", !entry.isIntersecting || document.hidden);
        if (entry.isIntersecting) setActiveNav("work");
      },
      { threshold: 0 },
    );
    observer.observe(hero);
    const onVisibility = () => {
      hero.classList.toggle("motion-paused", document.hidden || !heroVisibleRef.current);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll(".bs .bs-reveal");
    if (!revealItems.length) return;
    if (typeof IntersectionObserver === "undefined") {
      revealItems.forEach((item) => item.classList.add("is-revealed"));
      return;
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .slice(0, 6)
          .forEach((entry, index) => {
            if (!reduced.matches) {
              entry.target.style.animationDelay = `${index * 45}ms`;
              entry.target.classList.add("is-revealed");
            }
            observer.unobserve(entry.target);
          });
      },
      { threshold: 0.12 },
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        }
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
    );
    ["work", "services", "studio", "pricing"].forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const pressKey = useCallback((key) => {
    setPressedKey(key);
    setNote(KEY_MESSAGES[key]);
    clearTimeout(pressTimer.current);
    pressTimer.current = setTimeout(() => setPressedKey(""), 180);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.repeat ||
        historyOpenRef.current ||
        caseOpenRef.current
      ) {
        return;
      }
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('input,textarea,select,[contenteditable="true"],[role="tab"]')
      ) {
        return;
      }
      const key = KEYS.find((item) => item === event.key.toLowerCase());
      if (key) {
        event.preventDefault();
        pressKey(key);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [pressKey]);

  useEffect(() => {
    const hero = heroRef.current;
    const visitor = visitorRef.current;
    if (!hero || !visitor) return;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const wide = matchMedia("(min-width: 601px)");
    let idleTimer;
    let lastPointer = null;
    let frame = 0;
    let target = null;
    let position = null;
    let pointerTime = 0;

    const releasePointer = () => {
      clearTimeout(idleTimer);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      visitor.classList.remove("pointer-joined");
      visitor.style.removeProperty("--cursor-pointer-x");
      visitor.style.removeProperty("--cursor-pointer-y");
      target = null;
      position = null;
      pointerTime = 0;
      lastPointer = null;
    };

    const followPointer = (time) => {
      if (!target || !position) return;
      const elapsed = pointerTime ? Math.min(time - pointerTime, 64) : 16;
      const blend = 1 - Math.exp(-elapsed / 85);
      pointerTime = time;
      position.x += (target.x - position.x) * blend;
      position.y += (target.y - position.y) * blend;
      const drift = new DOMMatrixReadOnly(getComputedStyle(visitor).transform);
      const x = position.x - visitor.offsetLeft - drift.e;
      const y = position.y - visitor.offsetTop - drift.f;
      visitor.style.setProperty("--cursor-pointer-x", `${x}px`);
      visitor.style.setProperty("--cursor-pointer-y", `${y}px`);
      frame = requestAnimationFrame(followPointer);
    };

    const onPointerMove = (event) => {
      if (
        event.pointerType !== "mouse" ||
        !finePointer.matches ||
        !heroVisibleRef.current ||
        document.hidden ||
        reducedMotion.matches ||
        !wide.matches ||
        historyOpenRef.current ||
        caseOpenRef.current
      ) {
        return;
      }
      const now = performance.now();
      if (lastPointer) {
        const speed =
          Math.hypot(event.clientX - lastPointer.x, event.clientY - lastPointer.y) /
          Math.max(now - lastPointer.time, 1);
        if (speed > 1.8) {
          releasePointer();
          return;
        }
      }
      lastPointer = { x: event.clientX, y: event.clientY, time: now };
      const bounds = hero.getBoundingClientRect();
      target = {
        x: Math.min(
          Math.max(10, event.clientX - bounds.left + 22),
          bounds.width - visitor.offsetWidth - 10,
        ),
        y: Math.min(
          Math.max(10, event.clientY - bounds.top + 16),
          bounds.height - visitor.offsetHeight - 10,
        ),
      };
      if (!frame) {
        const current = visitor.getBoundingClientRect();
        position = { x: current.left - bounds.left, y: current.top - bounds.top };
        visitor.classList.add("pointer-joined");
        frame = requestAnimationFrame(followPointer);
      }
      clearTimeout(idleTimer);
      idleTimer = setTimeout(releasePointer, 1200);
    };

    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", releasePointer);
    hero.addEventListener("pointercancel", releasePointer);
    finePointer.addEventListener("change", releasePointer);
    addEventListener("resize", releasePointer, { passive: true });
    return () => {
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", releasePointer);
      hero.removeEventListener("pointercancel", releasePointer);
      finePointer.removeEventListener("change", releasePointer);
      removeEventListener("resize", releasePointer);
      releasePointer();
    };
  }, []);

  useEffect(() => {
    const study = studyRef.current;
    if (!study) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const updateMotion = () => {
      study.classList.toggle(
        "study-running",
        visible && !document.hidden && !reducedMotion.matches,
      );
    };
    let observer;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        updateMotion();
      });
      observer.observe(study);
    }
    document.addEventListener("visibilitychange", updateMotion);
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", updateMotion);
      reducedMotion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    const study = studyRef.current;
    if (!study) return;
    const precisePointer = matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const cleanups = [...study.querySelectorAll(".study-art")].map((art) => {
      const surface = art.querySelector(".study-hover");
      if (!surface) return () => {};
      let frame = 0;
      const clear = () => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        ["--study-pointer-x", "--study-pointer-y", "--study-pointer-rotate"].forEach((name) =>
          surface.style.removeProperty(name),
        );
      };
      const onMove = (event) => {
        if (
          !precisePointer.matches ||
          reducedMotion.matches ||
          !study.classList.contains("study-running") ||
          event.pointerType === "touch"
        ) {
          return;
        }
        const rect = art.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
        const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          surface.style.setProperty("--study-pointer-x", `${(x * 5).toFixed(2)}px`);
          surface.style.setProperty("--study-pointer-y", `${(y * 4).toFixed(2)}px`);
          surface.style.setProperty("--study-pointer-rotate", `${(x * 1.5).toFixed(2)}deg`);
          frame = 0;
        });
      };
      art.addEventListener("pointermove", onMove, { passive: true });
      art.addEventListener("pointerleave", clear);
      return () => {
        art.removeEventListener("pointermove", onMove);
        art.removeEventListener("pointerleave", clear);
        clear();
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (caseProject && !dialog.open) {
      dialog.showModal();
    } else if (!caseProject && dialog.open) {
      dialog.close();
    }
  }, [caseProject]);

  const selectTab = (next, focus = false) => {
    setHistoryTab(next);
    if (focus) {
      requestAnimationFrame(() => document.getElementById(`bs-tab-${next}`)?.focus());
    }
  };

  const handleTabKeyDown = (event, index) => {
    const order = ["then", "now"];
    const actions = {
      ArrowRight: (index + 1) % order.length,
      ArrowLeft: (index + order.length - 1) % order.length,
      Home: 0,
      End: order.length - 1,
    };
    if (!(event.key in actions)) return;
    event.preventDefault();
    selectTab(order[actions[event.key]], true);
  };

  const caseType =
    caseProject?.type && caseProject.type.toLowerCase() !== "category"
      ? caseProject.type
      : "";

  return (
    <div className="bs" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <StudioHeader activeSection={activeNav} />

      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title" ref={heroRef}>
          <div className="hero-aura" aria-hidden="true" />

          <div
            className="commit-anchor"
            ref={anchorRef}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") openHistory();
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== "mouse") return;
              closeTimer.current = setTimeout(() => {
                if (!anchorRef.current?.contains(document.activeElement)) closeHistory();
              }, 180);
            }}
            onFocus={() => {
              if (!restoringFocus.current) openHistory();
            }}
            onBlur={(event) => {
              if (!anchorRef.current?.contains(event.relatedTarget)) {
                setTimeout(() => {
                  if (!anchorRef.current?.matches(":hover")) closeHistory();
                }, 0);
              }
            }}
          >
            <button
              className="commit-capsule"
              type="button"
              aria-expanded={historyOpen}
              aria-controls="commit-popover"
              id="commit-trigger"
              ref={triggerRef}
              onClick={() => {
                if (historyOpen) closeHistory();
                else openHistory();
              }}
            >
              <span className="commit-chip">
                <i aria-hidden="true" />
                First commit <span className="hash">6e2d7ac</span>
              </span>
              <span className="capsule-copy">A technology venture from Indonesia</span>
              <span className="capsule-arrow" aria-hidden="true">
                →
              </span>
            </button>

            <section
              className="commit-popover"
              id="commit-popover"
              aria-label="Baseec history"
              hidden={!historyOpen}
            >
              <header className="popover-header">
                <div>
                  <p className="popover-title">
                    {historyTab === "then" ? "Where it started" : "Where it is now"}
                  </p>
                  <p>Baseec / baseec-portal-app</p>
                </div>
                <button
                  className="icon-button popover-close"
                  type="button"
                  aria-label="Close Baseec history"
                  onClick={() => closeHistory(true)}
                >
                  ×
                </button>
              </header>

              <div className="history-tabs" role="tablist" aria-label="Then and now">
                <button
                  type="button"
                  role="tab"
                  aria-selected={historyTab === "then"}
                  aria-controls="bs-history-then"
                  id="bs-tab-then"
                  tabIndex={historyTab === "then" ? 0 : -1}
                  onClick={() => selectTab("then")}
                  onKeyDown={(event) => handleTabKeyDown(event, 0)}
                >
                  Then
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={historyTab === "now"}
                  aria-controls="bs-history-now"
                  id="bs-tab-now"
                  tabIndex={historyTab === "now" ? 0 : -1}
                  onClick={() => selectTab("now")}
                  onKeyDown={(event) => handleTabKeyDown(event, 1)}
                >
                  Now
                </button>
              </div>

              <div
                id="bs-history-then"
                className="history-panel"
                role="tabpanel"
                aria-labelledby="bs-tab-then"
                tabIndex={0}
                hidden={historyTab !== "then"}
              >
                <img
                  src="/img/legacy-home.png"
                  width="1440"
                  height="900"
                  alt="Screenshot of the original Baseec landing page, built in 2021."
                  decoding="async"
                  loading="lazy"
                />
                <MiniTimeline items={POPOVER_THEN} />
                <a className="text-link" href={`${REPO_URL}/commit/6e2d7ac`}>
                  See the first commit <span aria-hidden="true">↗</span>
                </a>
                <span className="history-date">24 Aug 2021</span>
              </div>

              <div
                id="bs-history-now"
                className="history-panel"
                role="tabpanel"
                aria-labelledby="bs-tab-now"
                tabIndex={0}
                hidden={historyTab !== "now"}
              >
                <img
                  src="/img/revamp-home.png"
                  width="1440"
                  height="900"
                  alt="Screenshot of the 2026 Baseec revamp, with the Start Shipping headline and keycaps."
                  decoding="async"
                  loading="lazy"
                />
                <MiniTimeline items={POPOVER_NOW} />
                <a className="text-link" href="#work">
                  See the featured work <span aria-hidden="true">↓</span>
                </a>
                <span className="history-date">2026</span>
              </div>
            </section>
          </div>

          <div className="hero-main">
            <h1 id="hero-title">
              <span className="dev">Start</span>
              <span className="welcome">Shipping.</span>
            </h1>

            <div className="keycaps" aria-label="Play with the ship keys">
              {KEYS.map((key) => (
                <button
                  key={key}
                  className={`key${pressedKey === key ? " pressed" : ""}`}
                  type="button"
                  onClick={() => pressKey(key)}
                  aria-label={`Press ${key} key`}
                >
                  {key}
                </button>
              ))}
            </div>

            <p className="hero-sub">
              A small technology venture for <strong>software, design,</strong>{" "}
              <br />
              and data that earns its place.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#work">
                See the work <span aria-hidden="true">↓</span>
              </a>
              <a className="button secondary email" href="mailto:baseecbase@gmail.com">
                baseecbase@gmail.com
              </a>
            </div>

            <p className="key-note" aria-live="polite" aria-atomic="true">
              {note}
            </p>
          </div>

          <div className="artifact editor-art" aria-hidden="true">
            <div className="mini-editor">
              <div className="mini-editor-bar">
                <i />
                <i />
                <i />
                <span>product.tsx</span>
              </div>
              <pre>
                <code>
                  <b>export</b> <b>const</b> ship = (idea) =&gt; <i>build</i>(idea);
                </code>
              </pre>
              <div className="mini-editor-foot">
                <span>main · passing</span>
                <span className="mini-run">Build</span>
              </div>
            </div>
          </div>

          <div className="artifact comment-art" aria-hidden="true">
            <div className="comment">
              <span className="avatar owner">K</span>
              <div>
                <strong>
                  Khusnul <small>2m</small>
                </strong>
                <p>Can the result panel feel a little lighter?</p>
              </div>
            </div>
            <div className="comment reply">
              <span className="avatar agent">S</span>
              <div>
                <strong>Sultan · build</strong>
                <p>Essentials only. Units kept. ✓</p>
              </div>
            </div>
            <span className="resolve-label">Resolve</span>
          </div>

          <div className="artifact sticky-art" aria-hidden="true">
            <p>
              Ship something
              <br />
              worth using →
            </p>
            <span>#001 · craft first</span>
          </div>

          <div className="artifact skeleton-art" aria-hidden="true">
            <div className="skeleton-profile">
              <i />
              <div>
                <b />
                <b />
              </div>
            </div>
            <div className="skeleton-preview shimmer" />
            <div className="skeleton-lines">
              <i />
              <i />
            </div>
            <div className="skeleton-status">
              <span>
                <i />
                Rendering {featureProject?.title || "the product"}
              </span>
              <span>preview</span>
            </div>
          </div>

          <div className="presence-cursors" aria-hidden="true">
            <span className="cursor cursor-agent">
              <CursorArrow />
              <span>khusnul · design</span>
            </span>
            <span className="cursor cursor-codex">
              <CursorArrow />
              <span>sultan · data</span>
            </span>
            <span className="cursor cursor-owner">
              <CursorArrow />
              <span>baseec</span>
            </span>
            <span className="cursor cursor-you" ref={visitorRef}>
              <CursorArrow />
              <span>you</span>
            </span>
          </div>

          <div className="hero-bottom">
            <a href="#work">
              Scroll <span aria-hidden="true">↓</span>
            </a>
            <p>Serious about craft. Not so serious about everything else.</p>
          </div>
        </section>

        <section className="product section wrap" id="work" aria-labelledby="product-title">
          <div className="product-heading bs-reveal">
            <div>
              <p className="eyebrow">
                02 · {featureProject?.title || "Selected work"}
              </p>
              <h2 id="product-title">
                {isCalcura
                  ? "One calculator for the point of care."
                  : featureProject
                    ? "Work built for the people who use it."
                    : "Selected work is on the way."}
              </h2>
            </div>
            <p className="section-lede">
              {featureProject?.detail ||
                "New case studies will be published here when they are ready."}
            </p>
          </div>

          {featureProject?.image ? (
            <figure className="product-frame bs-reveal">
              <button
                className="product-link"
                type="button"
                aria-haspopup="dialog"
                onClick={() => setCaseProject(featureProject)}
              >
                <img
                  src={featureProject.image}
                  width="1917"
                  height="1028"
                  alt={`${featureProject.title} case study preview.`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="zoom-hint">
                  Open case study <span aria-hidden="true">↗</span>
                </span>
              </button>
              <figcaption className="sr-only">
                {featureProject.title} case study preview.
              </figcaption>
            </figure>
          ) : featureProject ? (
            <button className="text-link cms-case-link" type="button" aria-haspopup="dialog" onClick={() => setCaseProject(featureProject)}>
              Open {featureProject.title} <span aria-hidden="true">↗</span>
            </button>
          ) : null}

          {projects.length > 1 && (
            <ul className="cms-work-list" aria-label="More projects">
              {projects.slice(1).map((project, index) => (
                <li key={index}>
                  <button type="button" aria-haspopup="dialog" className="cms-work-item" onClick={() => setCaseProject(project)}>
                    {project.image && <img src={project.image} alt="" width="112" height="72" loading="lazy" decoding="async" />}
                    <span>
                      <strong>{project.title}</strong>
                      {project.type && <small>{project.type}</small>}
                    </span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <p className="community-discovery">
            <a className="text-link" href="/contact">
              Contact the Team <span aria-hidden="true">↗</span>
            </a>
          </p>

          {isCalcura ? (
            <div className="product-callouts">
              {CALLOUTS.map((callout) => (
                <article className="bs-reveal" key={callout.title}>
                  <span className="callout-number">{callout.number}</span>
                  <div>
                    <h3>{callout.title}</h3>
                    <p>{callout.body}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </section>

        <section className="how section wrap" id="services" aria-labelledby="how-title">
          <div className="section-heading bs-reveal">
            <p className="eyebrow">How we work</p>
            <h2 id="how-title">
              Share the brief.
              <br />
              Build in sprints.
              <br />
              Hand it over.
            </h2>
            <p className="section-lede">Simple, fast, and clear from first call to final delivery.</p>
          </div>

          <div className="steps">
            {STEPS.map((step) => (
              <article className="step bs-reveal" key={step.index}>
                <div
                  className={`step-preview ${isCalcura ? step.preview : "preview-plain"}`}
                >
                  <img
                    src={featureProject?.image || "/img/Project-1.png"}
                    width="1917"
                    height="1028"
                    alt={
                      isCalcura
                        ? step.alt
                        : `${featureProject?.title || "Project"} interface preview.`
                    }
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="step-copy">
                  <span className="step-index">{step.index}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="history section wrap" id="built-in-the-open" aria-labelledby="timeline-title">
          <div className="history-intro bs-reveal">
            <p className="eyebrow">Built in the open</p>
            <h2 id="timeline-title">
              It started with
              <br />
              an empty folder.
            </h2>
            <p className="section-lede">
              A landing page, some experiments,
              <br />
              then a studio.
            </p>
            <a className="text-link" href={REPO_URL}>
              Follow the source <span aria-hidden="true">↗</span>
            </a>
          </div>

          <ol className="timeline">
            {TIMELINE.map((item) => (
              <li className="bs-reveal" key={item.hash}>
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-meta">
                  <time dateTime={item.datetime}>{item.date}</time>
                  <a href={`${REPO_URL}/commit/${item.hash}`}>
                    <code>{item.hash}</code>
                    <span className="sr-only"> {item.title} on GitHub</span> ↗
                  </a>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="studio section wrap" id="studio" aria-labelledby="studio-title">
          <div className="studio-heading bs-reveal">
            <p className="eyebrow">A small studio</p>
            <h2 id="studio-title">
              {teamLabel}
              <br />
              One standard.
            </h2>
          </div>
          <div className="studio-body bs-reveal">
            <p className="studio-intro">
              We&apos;re Baseec. We build thoughtful software, interfaces, and data
              systems, and we stay close to the work after launch.
            </p>
            <div className="principles">
              {team.map((member, index) => (
                <div className="cms-team-member" key={index}>
                  {member.image && <img src={member.image} alt="" width="48" height="48" loading="lazy" decoding="async" />}
                  <p>
                    <strong>{member.name}</strong>
                    {member.role && <span>{member.role}</span>}
                  </p>
                </div>
              ))}
            </div>
            <a className="text-link" href="mailto:baseecbase@gmail.com">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="section wrap cms-pricing" id="pricing" aria-labelledby="pricing-title">
          <h2 id="pricing-title">Pricing Plans</h2>
          {plans.length ? (
            <ul className="cms-pricing-grid">
              {plans.map((plan, index) => (
                <li key={index} className={plan.highlight ? "cms-plan-highlight" : undefined}>
                  <h3>{plan.title}</h3>
                  {plan.description && <p>{plan.description}</p>}
                  {plan.range && <strong>{plan.range}</strong>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="section-lede">Get in touch for project pricing.</p>
          )}
          <a className="text-link" href="/contact">Discuss Your Project <span aria-hidden="true">↗</span></a>
        </section>

        <section className="motion-study" id="what-we-make" aria-labelledby="make-title" ref={studyRef}>
          <div className="study-composition">
            <h2 id="make-title">
              <span className="study-intro">
                <span className="study-opening">
                  <span className="study-independent">A venture</span> for
                </span>{" "}
                <span className="study-crafting">building </span>
              </span>
              <span className="study-websites">websites,</span>
              <span className="study-software">software, and</span>
              <span className="study-apps">data.</span>
            </h2>

            <div className="study-art study-browser" aria-hidden="true">
              <div className="study-hover">
                <BrowserArt />
              </div>
            </div>
            <div className="study-art study-tool" aria-hidden="true">
              <div className="study-hover">
                <CodeArt />
              </div>
            </div>
            <div className="study-art study-phones" aria-hidden="true">
              <div className="study-hover">
                <PhonesArt />
              </div>
            </div>

            <p className="study-description">
              Thoughtful digital things, designed with intention
              <span className="study-description-end"> and built to last</span>.
            </p>
          </div>
        </section>

        <section className="invitation section wrap" id="say-hello" aria-labelledby="invitation-title">
          <div className="invitation-inner bs-reveal">
            <span className="invitation-label">
              <i aria-hidden="true" />
              Baseec · open for projects
            </span>
            <h2 id="invitation-title">
              Let&apos;s build something{" "}
              <br />
              worth using.
            </h2>
            <p>
              Tell us what you have in mind.
              <br />
              We&apos;ll reply with a clear plan.
            </p>
            <a className="button primary" href="mailto:baseecbase@gmail.com">
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <a className="invitation-email" href="mailto:baseecbase@gmail.com">
              baseecbase@gmail.com
            </a>
          </div>
        </section>
      </main>

      <StudioFooter />

      <dialog
        className="case-dialog"
        ref={dialogRef}
        aria-labelledby={caseProject ? "case-title" : undefined}
        onClose={() => setCaseProject(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setCaseProject(null);
        }}
      >
        {caseProject ? (
          <div className="case-dialog-inner">
            <div className="case-dialog-head">
              {caseType ? <p>{caseType}</p> : <span aria-hidden="true" />}
              <button
                className="icon-button"
                type="button"
                aria-label="Close case study"
                onClick={() => setCaseProject(null)}
              >
                ×
              </button>
            </div>
            {caseProject.image && (
              <img src={caseProject.image} width="1917" height="1028" alt={`${caseProject.title} screenshot.`} />
            )}
            <h2 id="case-title">{caseProject.title}</h2>
            <p>{caseProject.detail}</p>
            <p className="case-open-link">
              <a className="text-link" href="mailto:baseecbase@gmail.com?subject=Project%20enquiry">
                Talk about a similar project <span aria-hidden="true">↗</span>
              </a>
            </p>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
