/* Interactive moon */
const moon = document.getElementById("moon");

if (moon) {
  let isMoonDragging = false;
  let moonStartX = 0;
  let moonStartY = 0;
  let rotateX = 0;
  let rotateY = 0;

  moon.addEventListener("mousedown", (e) => {
    isMoonDragging = true;
    moonStartX = e.clientX;
    moonStartY = e.clientY;
    moon.style.cursor = "grabbing";
  });

  window.addEventListener("mousemove", (e) => {
    if (!isMoonDragging) return;

    const dx = e.clientX - moonStartX;
    const dy = e.clientY - moonStartY;

    rotateY += dx * 0.08;
    rotateX -= dy * 0.08;

    moon.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    moonStartX = e.clientX;
    moonStartY = e.clientY;
  });

  window.addEventListener("mouseup", () => {
    isMoonDragging = false;
    moon.style.cursor = "grab";
  });

  moon.addEventListener("mousemove", (e) => {
    if (isMoonDragging) return;

    const rect = moon.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    moon.style.transform = `rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
  });

  moon.addEventListener("mouseleave", () => {
    if (!isMoonDragging) {
      moon.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  });
}

/* Explore Personality draggable canvas */
const canvas = document.getElementById("dragCanvas");
const resetBtn = document.getElementById("resetBtn");

if (canvas && resetBtn) {
  let isDragging = false;
  let startMouseX = 0;
  let startMouseY = 0;
  let moveX = 0;
  let moveY = 0;

  function updateCanvas() {
    canvas.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
  }

  function getBounds() {
    let maxX, maxY;
    if (window.innerWidth < 480) {
      maxX = 600;
      maxY = 550;
    } else if (window.innerWidth < 768) {
      maxX = 900;
      maxY = 850;
    } else {
      maxX = 1200;
      maxY = 950;
    }

    return {
      minX: -maxX,
      maxX: maxX,
      minY: -maxY,
      maxY: maxY
    };
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  canvas.addEventListener("pointerdown", function (e) {
    isDragging = true;
    startMouseX = e.clientX - moveX;
    startMouseY = e.clientY - moveY;
    canvas.style.transition = "none";
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", function (e) {
    if (!isDragging) return;

    const bounds = getBounds();

    moveX = clamp(e.clientX - startMouseX, bounds.minX, bounds.maxX);
    moveY = clamp(e.clientY - startMouseY, bounds.minY, bounds.maxY);

    updateCanvas();
  });

  canvas.addEventListener("pointerup", function (e) {
    isDragging = false;
    canvas.style.transition = "transform 0.15s ease-out";
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch {}
  });

  canvas.addEventListener("pointercancel", function () {
    isDragging = false;
    canvas.style.transition = "transform 0.15s ease-out";
  });

  resetBtn.addEventListener("click", function () {
    moveX = 0;
    moveY = 0;
    canvas.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
    updateCanvas();
  });

  updateCanvas();
}

/* Skills tooltip */
const tooltip = document.getElementById("skillTooltip");
const bubbles = document.querySelectorAll(".skill-bubble");

if (tooltip && bubbles.length) {
  bubbles.forEach((bubble) => {
    bubble.addEventListener("mousemove", (e) => {
      tooltip.textContent = bubble.dataset.tip;
      tooltip.style.left = `${e.clientX + 16}px`;
      tooltip.style.top = `${e.clientY + 16}px`;
      tooltip.style.opacity = "1";
      tooltip.style.transform = "translateY(0)";
    });

    bubble.addEventListener("mouseleave", () => {
      tooltip.style.opacity = "0";
      tooltip.style.transform = "translateY(8px)";
    });
  });
}

/* Reveal animation on scroll */
const revealItems = document.querySelectorAll(
  ".project-card, .experience-card, .win-card, .stats-grid div, .about-copy, .photo-stack"
);

revealItems.forEach((item) => item.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item) => revealObserver.observe(item));

/* Projects horizontal scroll on vertical page scroll */

const projectsSection = document.querySelector(".projects-horizontal-section");
const projectsTrack = document.getElementById("projectsTrack");

function handleProjectsHorizontalScroll() {
  if (!projectsSection || !projectsTrack) return;

  if (window.innerWidth <= 768) {
    projectsTrack.style.transform = "translateX(0px)";
    return;
  }

  const sectionTop = projectsSection.offsetTop;
  const sectionHeight = projectsSection.offsetHeight;
  const viewportHeight = window.innerHeight;

  const scrollStart = sectionTop;
  const scrollEnd = sectionTop + sectionHeight - viewportHeight;

  const currentScroll = window.scrollY;

  let progress = (currentScroll - scrollStart) / (scrollEnd - scrollStart);
  progress = Math.max(0, Math.min(1, progress));

  const trackWidth = projectsTrack.scrollWidth;
  const windowWidth = window.innerWidth;

  const maxTranslate = trackWidth - windowWidth + windowWidth * 0.12;

  projectsTrack.style.transform = `translateX(${-progress * maxTranslate}px)`;
}

window.addEventListener("scroll", handleProjectsHorizontalScroll);
window.addEventListener("resize", handleProjectsHorizontalScroll);
handleProjectsHorizontalScroll();

/* Skills filter buttons */

const skillButtons = document.querySelectorAll(".skills-filter-btn");
const softwareSkills = document.querySelectorAll(".software-skill");
const designSkills = document.querySelectorAll(".design-skill");

function updateSkills(filter) {
  if (filter === "software") {
    softwareSkills.forEach(skill => skill.classList.remove("skill-hidden"));
    designSkills.forEach(skill => skill.classList.add("skill-hidden"));
  }

  if (filter === "design") {
    designSkills.forEach(skill => skill.classList.remove("skill-hidden"));
    softwareSkills.forEach(skill => skill.classList.add("skill-hidden"));
  }
}

skillButtons.forEach(button => {
  button.addEventListener("click", () => {
    skillButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");
    updateSkills(filter);
  });
});

/* default state */
updateSkills("software");

/* Bubble roaming animation */
(function () {
  var container = document.querySelector(".skills-bubbles-area");
  var bubbles = document.querySelectorAll(".skill-bubble-new");
  if (!container || !bubbles.length) return;

  var state = {};
  var animId = null;

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function init() {
    var rect = container.getBoundingClientRect();
    var w = rect.width;
    var h = rect.height;

    bubbles.forEach(function (bubble) {
      var cs = getComputedStyle(bubble);
      var left = parseFloat(cs.left);
      var top = parseFloat(cs.top);

      if (isNaN(left) || (left === 0 && cs.right && cs.right !== "auto" && parseFloat(cs.right) > 0)) {
        left = w - parseFloat(cs.right) - bubble.offsetWidth;
      }
      if (isNaN(top)) top = 0;

      var size = bubble.offsetWidth || 110;
      var speed = rand(0.3, 0.9);
      var angle = rand(0, Math.PI * 2);

      state[bubble.dataset.index || (bubble.dataset.index = Object.keys(state).length)] = {
        x: left,
        y: top,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: size,
        el: bubble,
        stopped: false,
      };

      bubble.style.left = left + "px";
      bubble.style.top = top + "px";
      bubble.style.right = "auto";
    });
  }

  function tick() {
    var rect = container.getBoundingClientRect();
    var w = rect.width;
    var h = rect.height;

    var keys = Object.keys(state);

    keys.forEach(function (key) {
      var s = state[key];
      var el = s.el;
      if (s.stopped) return;
      if (el.classList.contains("skill-hidden")) return;

      s.x += s.vx;
      s.y += s.vy;

      if (s.x < 0) { s.x = 0; s.vx *= -1; }
      if (s.x > w - s.size) { s.x = w - s.size; s.vx *= -1; }
      if (s.y < 0) { s.y = 0; s.vy *= -1; }
      if (s.y > h - s.size) { s.y = h - s.size; s.vy *= -1; }
    });

    for (var i = 0; i < keys.length; i++) {
      for (var j = i + 1; j < keys.length; j++) {
        var a = state[keys[i]];
        var b = state[keys[j]];
        if (a.el.classList.contains("skill-hidden") || b.el.classList.contains("skill-hidden")) continue;

        var dx = a.x - b.x;
        var dy = a.y - b.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var minDist = (a.size + b.size) / 2;

        if (dist < minDist && dist > 0) {
          var overlap = minDist - dist;
          var nx = dx / dist;
          var ny = dy / dist;

          a.x += nx * overlap / 2;
          a.y += ny * overlap / 2;
          b.x -= nx * overlap / 2;
          b.y -= ny * overlap / 2;

          var relVn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (relVn < 0) {
            a.vx -= relVn * nx;
            a.vy -= relVn * ny;
            b.vx += relVn * nx;
            b.vy += relVn * ny;
          }
        }
      }
    }

    keys.forEach(function (key) {
      var s = state[key];
      if (s.el.classList.contains("skill-hidden")) return;
      if (s.x < 0) s.x = 0;
      if (s.x > w - s.size) s.x = w - s.size;
      if (s.y < 0) s.y = 0;
      if (s.y > h - s.size) s.y = h - s.size;
      s.el.style.left = s.x + "px";
      s.el.style.top = s.y + "px";
    });

    animId = requestAnimationFrame(tick);
  }

  bubbles.forEach(function (bubble) {
    bubble.addEventListener("mouseenter", function () {
      for (var key in state) {
        if (state[key].el === bubble) {
          state[key].stopped = true;
          break;
        }
      }
    });
    bubble.addEventListener("mouseleave", function () {
      for (var key in state) {
        if (state[key].el === bubble) {
          var s = state[key];
          s.stopped = false;
          var speed = rand(0.3, 0.9);
          var angle = rand(0, Math.PI * 2);
          s.vx = Math.cos(angle) * speed;
          s.vy = Math.sin(angle) * speed;
          break;
        }
      }
    });
  });

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(init, 200);
  });

  init();
  tick();
})();

/* Hero mouse parallax (giant text drifts opposite, person follows subtly) */
(function () {
  var hero = document.querySelector(".hero");
  var giant = document.querySelector(".hero-giant");
  if (!hero || !giant) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

  function render() {
    cx += (tx - cx) * 0.06;
    cy += (ty - cy) * 0.06;
    hero.style.setProperty("--gpx", (-cx * 26).toFixed(2) + "px");
    hero.style.setProperty("--gpy", (-cy * 18).toFixed(2) + "px");
    hero.style.setProperty("--ppx", (cx * 16).toFixed(2) + "px");
    hero.style.setProperty("--ppy", (cy * 10).toFixed(2) + "px");
    if (Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005) {
      raf = requestAnimationFrame(render);
    } else {
      raf = null;
    }
  }

  hero.addEventListener("mousemove", function (e) {
    var r = hero.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5;
    ty = (e.clientY - r.top) / r.height - 0.5;
    if (!raf) raf = requestAnimationFrame(render);
  });

  hero.addEventListener("mouseleave", function () {
    tx = 0; ty = 0;
    if (!raf) raf = requestAnimationFrame(render);
  });
})();

/* Hero-left text FX: letter wave on name + typewriter role */
(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Split hero name into hoverable letters (keeps <br> breaks) */
  var nameEl = document.querySelector(".hero-name");
  if (nameEl) {
    var frag = document.createDocumentFragment();
    var letterIndex = 0;
    Array.from(nameEl.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        Array.from(node.textContent).forEach(function (ch) {
          var s = document.createElement("span");
          s.className = "hl";
          s.textContent = ch === " " ? " " : ch;
          s.style.transitionDelay = (letterIndex * 28) + "ms";
          letterIndex++;
          frag.appendChild(s);
        });
      } else {
        frag.appendChild(node.cloneNode(false));
      }
    });
    nameEl.innerHTML = "";
    nameEl.appendChild(frag);

    /* auto wave every 6s so visitors discover the hover effect */
    if (!reduceMotion) {
      var letters = nameEl.querySelectorAll(".hl").length;
      setInterval(function () {
        nameEl.classList.add("waving");
        setTimeout(function () {
          nameEl.classList.remove("waving");
        }, letters * 28 + 450);
      }, 6000);
    }
  }

  /* 2. Typewriter for the role lines */
  var roleEl = document.querySelector(".hero-role");
  if (roleEl) {
    var lines = ["Software Engineer &", "UI/UX Creator"];
    if (reduceMotion) {
      roleEl.innerHTML = "Software Engineer &amp;<br>UI/UX Creator";
      return;
    }
    roleEl.innerHTML = "";
    var caret = document.createElement("span");
    caret.className = "type-caret";
    var li = 0, ci = 0, currentLine = null;

    function newLine() {
      if (li > 0) roleEl.appendChild(document.createElement("br"));
      currentLine = document.createElement("span");
      roleEl.appendChild(currentLine);
      roleEl.appendChild(caret);
    }

    function type() {
      if (li >= lines.length) return; /* done — caret keeps blinking */
      if (!currentLine) newLine();
      if (ci < lines[li].length) {
        currentLine.textContent += lines[li][ci];
        ci++;
        setTimeout(type, 34 + Math.random() * 46);
      } else {
        li++; ci = 0; currentLine = null;
        setTimeout(type, 320);
      }
    }

    /* start after the splash lifts (or shortly after load if no splash) */
    var typingStarted = false;
    function startTyping() {
      if (typingStarted) return;
      typingStarted = true;
      setTimeout(type, 400);
    }
    window.addEventListener("hg:splash-done", startTyping);
    setTimeout(function () {
      if (!document.body.classList.contains("splashing")) startTyping();
    }, 1500);
  }
})();

/* Projects stack UX: reveal, progress pill, stuck-card depth */
(function () {
  var section = document.querySelector(".projects-stack-section");
  if (!section) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var allItems = Array.prototype.slice.call(section.querySelectorAll(".stack-item"));
  /* CTA card joins the deck but stays out of the 01–08 count */
  var items = allItems.filter(function (it) { return !it.querySelector(".stack-cta"); });
  if (!items.length) return;
  section.classList.add("js");

  /* card entrance */
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.querySelector(".stack-card").classList.add("in");
        reveal.unobserve(en.target);
      }
    });
  }, { threshold: 0.15 });
  allItems.forEach(function (it) { reveal.observe(it); });

  /* current card + progress pill */
  var pill = section.querySelector(".stack-progress");
  var count = pill && pill.querySelector(".stack-progress-count");
  var bar = pill && pill.querySelector(".stack-progress-bar > span");

  function pad(n) { return String(n).padStart(2, "0"); }

  var current = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var idx = items.indexOf(en.target);
      if (idx < 0) return;
      items.forEach(function (it) { it.classList.remove("current"); });
      allItems.forEach(function (it) { it.classList.remove("current"); });
      en.target.classList.add("current");
      if (count) count.textContent = pad(idx + 1) + " / " + pad(items.length);
      if (bar) bar.style.width = ((idx + 1) / items.length * 100) + "%";
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  items.forEach(function (it) { current.observe(it); });

  /* pill only visible while inside the section */
  if (pill && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      pill.classList.toggle("show", entries[0].isIntersecting);
    }, { threshold: 0.04 }).observe(section);
  }

  /* stuck cards shrink + dim slightly as the next one covers them */
  var ticking = false;
  function depth() {
    ticking = false;
    if (window.innerWidth <= 768) {
      allItems.forEach(function (it) {
        it.style.setProperty("--ss", 1);
        it.style.setProperty("--sb", 1);
      });
      return;
    }
    allItems.forEach(function (it, i) {
      var card = it.querySelector(".stack-card");
      if (!card || i === allItems.length - 1) {
        it.style.setProperty("--ss", 1);
        it.style.setProperty("--sb", 1);
        return;
      }
      var r = card.getBoundingClientRect();
      var nr = allItems[i + 1].getBoundingClientRect();
      var cover = Math.max(0, Math.min(1, (r.bottom - nr.top) / r.height));
      it.style.setProperty("--ss", (1 - cover * 0.05).toFixed(4));
      it.style.setProperty("--sb", (1 - cover * 0.18).toFixed(4));
    });
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(depth); }
  }, { passive: true });
  window.addEventListener("resize", depth);
  depth();
})();

/* Projects — index list with hover video preview + case-study dialog */
(function () {
  var section = document.getElementById("projects");
  if (!section || !section.classList.contains("work-section")) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 861px)");

  /* Project data — edit here to add/remove/reorder. Each project can also set
     `groups` (filter chips) and `award` (badge next to the name): see GROUPS / AWARDS below. */
  var PROJECTS = [
    {
      name: "ClauseWise", cat: "AI CONTRACT ANALYSIS",
      desc: "AI-powered contract risk analysis platform",
      tags: ["Web", "AI", "Contracts"],
      img: "assets/Clausewise.webp",
      video: "assets/videos/clause%20wise%20video.mp4",
      alt: "ClauseWise — AI-powered contract risk analysis platform preview",
      live: "https://clause-wise-org.vercel.app/",
      repo: "https://github.com/harshgahankar/ClauseWise",
      status: "live", context: null,
      features: [
        "Flags risky clauses with AI explanations",
        "Built for fast, readable contract reviews",
        "Live on Vercel · public repo"
      ]
    },
    {
      name: "SiteOps", cat: "MANAGEMENT APPLICATION",
      desc: "Smart construction site management system",
      tags: ["App", "Geofencing", "IoT"],
      img: "assets/siteops.webp",
      video: "assets/videos/siteops%20video.mp4",
      alt: "SiteOps — smart construction site management system preview",
      live: "https://site-ops-web.vercel.app/",
      repo: "https://github.com/harshgahankar/SiteOps",
      status: "live", context: "Built at HackFusion 2026 · SPIT × UMIT",
      sticker: "HACKFUSION",
      features: [
        "Worker & contractor dashboards",
        "Geofencing + face-recognition attendance",
        "Wage tracking built in"
      ]
    },
    {
      name: "Faillens AI", cat: "AI DEBUGGING AGENT",
      desc: "API failure detection & debugging agent",
      tags: ["API", "AI", "Debugging"],
      img: "assets/faillens.webp",
      video: "assets/videos/faillen%20ai%20video.mp4",
      alt: "Faillens AI — API failure detection and debugging agent preview",
      live: "https://faillensai.onrender.com/",
      repo: "https://github.com/DevSignerOmkar/faillensai",
      status: "live", context: null,
      features: [
        "Catches API failures in real time",
        "AI-assisted root-cause & debugging hints",
        "Live on Render · public repo"
      ]
    },
    {
      name: "SkillOrbit", cat: "AI RECRUITMENT PLATFORM",
      desc: "AI recruitment platform that ranks and explains candidate–job fit",
      tags: ["AI/ML", "Vector Search", "Recruitment"],
      img: "assets/SkillOrbit.webp",
      video: "assets/videos/skillorbit%20video.mp4",
      alt: "SkillOrbit — AI recruitment platform preview",
      live: "https://skilloribit.vercel.app/",
      repo: "https://github.com/harshgahankar/skilloribit",
      status: "live", context: null,
      features: [
        "Ranks candidates against job descriptions",
        "Explains every fit score with AI reasoning",
        "Vector search under the hood"
      ]
    },
    {
      name: "ThermaCity", cat: "CLIMATE ANALYTICS",
      desc: "Urban heat island analysis & mitigation planning tool for Mumbai, India",
      tags: ["AI/ML", "GIS", "Thermal"],
      img: "assets/ThermaCity.webp",
      video: "assets/videos/thermacity%20video.mp4",
      alt: "ThermaCity — urban heat island analysis tool for Mumbai preview",
      live: "https://heat-mitigation.vercel.app/",
      repo: "https://github.com/srushtidedaniya24-web/Heat-Mitigation",
      status: "live", context: null,
      features: [
        "Ward-level heat-island analysis for Mumbai",
        "Mitigation planning toolkit",
        "GIS-powered thermal maps"
      ]
    },
    {
      name: "Skillo", cat: "AI ASSESSMENT PLATFORM",
      desc: "AI-powered intelligent assessment & academic integrity platform",
      tags: ["AI/ML", "Integrity", "Assessment"],
      img: "assets/Skillo.webp",
      video: "assets/videos/skillo%20video.mp4",
      alt: "Skillo — AI-powered intelligent assessment and academic integrity platform preview",
      live: null,
      repo: "https://github.com/RutujaaaPathak/Skilio",
      status: "soon", context: null,
      features: [
        "AI-generated assessments in minutes",
        "Academic integrity checks baked in",
        "Source open on GitHub"
      ]
    },
    {
      name: "CyberResQ", cat: "CYBER SECURITY AWARENESS PLATFORM",
      desc: "Platform that educates users about cyber threats, crimes, and effective prevention measures.",
      tags: ["Web", "Cyber Safety", "Awareness"],
      img: "assets/CyberResQ.webp",
      video: "assets/videos/cyber%20resQ%20video.mp4",
      alt: "CyberResQ — Cyber Security Awareness Platform preview",
      live: "https://cyberresq.onrender.com/",
      repo: "https://github.com/DevSignerOmkar/CyberResQ",
      status: "live", context: "Top 10 — Microsoft × Shikunj Agentic AI Hackathon · team of 4",
      sticker: "TOP 10",
      features: [
        "Learn threats, crimes & prevention hands-on",
        "Interactive awareness modules",
        "Live on Render · public repo"
      ]
    },
    {
      name: "Civic Eye", cat: "REAL-TIME COMPUTER VISION FOR PUBLIC SAFETY",
      desc: "CivicEye uses real-time AI vision to detect and classify public safety incidents, enabling faster and more reliable emergency response.",
      tags: ["OpenCV", "YOLO", "Real Time"],
      img: "assets/CivicEye.webp",
      video: "assets/videos/civic-eye%20video.mp4",
      alt: "Civic Eye — Real-Time Computer Vision for Public Safety preview",
      live: null,
      repo: "https://github.com/harshgahankar/Civic-Eye",
      status: "code", context: "1st Runner-up — Aether HackConquest '26 · 36-hr hackathon",
      sticker: "RUNNER-UP",
      features: [
        "Real-time detection on live camera feeds",
        "YOLO + OpenCV incident classification",
        "Tested on real datasets"
      ]
    },
    {
      name: "Tryvelle", cat: "VIRTUAL TRY-ON STOREFRONT",
      desc: "Fashion storefront where you try clothes on with your live camera before buying",
      tags: ["Web", "AR Try-On", "E-commerce"],
      img: "assets/tryvelle.jpg", plain: true,
      video: "assets/videos/Tryvella%20video.mp4",
      alt: "Tryvelle — virtual try-on fashion storefront preview",
      live: "https://tryvelle.vercel.app/",
      repo: "https://github.com/harshgahankar/Tryvelle",
      status: "live", context: null,
      features: [
        "Live camera try-on that runs on your device — nothing uploaded",
        "Size chart on every style",
        "Bag saved on the device · live on Vercel"
      ]
    },
    {
      name: "Wanderer", cat: "AI TRAVEL COMPANION APP",
      desc: "Mobile travel companion that plans trips, captures memories and turns finished trips into travel diaries",
      tags: ["Flutter", "FastAPI", "AI"],
      img: "assets/Wanderer.webp", plain: true,
      video: "assets/videos/wanderer%20video.mp4",
      alt: "Wanderer — AI travel companion app home screen",
      live: null,
      repo: "https://github.com/Aanchal1496/wanderer",
      status: "soon", context: "Currently in development — Android first",
      features: [
        "Trips, day-by-day itinerary and expense tracking",
        "Photo memories in grid, timeline and map views",
        "Offline emergency details and a local culture guide",
        "AI itinerary, captions and trip stories (in progress)"
      ]
    }
  ];

  /* Filter chips. A project shows under every chip whose key is in its groups. */
  var FILTERS = [
    { key: "all", label: "All" },
    { key: "ai", label: "AI" },
    { key: "web", label: "Web" },
    { key: "vision", label: "Computer Vision" },
    { key: "progress", label: "In progress" }
  ];

  /* groups + award per project name (kept here so the data above stays readable) */
  var GROUPS = {
    "ClauseWise": ["ai", "web"],
    "SiteOps": ["web", "vision"],
    "Faillens AI": ["ai", "web"],
    "SkillOrbit": ["ai", "web"],
    "ThermaCity": ["ai", "web"],
    "Skillo": ["ai", "web"],
    "CyberResQ": ["web"],
    "Civic Eye": ["ai", "vision"],
    "Tryvelle": ["web", "vision"],
    "Wanderer": ["ai"]
  };
  var AWARDS = {
    "SiteOps": "HackFusion '26",
    "CyberResQ": "Top 10 · Microsoft",
    "Civic Eye": "1st Runner-up"
  };

  PROJECTS.forEach(function (p) {
    p.groups = (p.groups || GROUPS[p.name] || []).slice();
    if (p.status === "soon" && p.groups.indexOf("progress") < 0) p.groups.push("progress");
    if (!p.award && AWARDS[p.name]) p.award = AWARDS[p.name];
  });

  var STATUS = { live: "Live", soon: "In progress", code: "Source only" };

  var listEl = document.getElementById("workList");
  var filtersEl = document.getElementById("workFilters");
  var countEl = document.getElementById("workCount");
  var preview = document.getElementById("workPreview");
  var pvImg = document.getElementById("workPreviewImg");
  var pvVideo = document.getElementById("workPreviewVideo");
  var dialog = document.getElementById("workDialog");
  var dlgBody = document.getElementById("workDlgBody");
  var dlgInfo = document.getElementById("workDlgInfo");
  var dlgVideo = document.getElementById("workDlgVideo");
  var dlgCount = document.getElementById("workDlgCount");
  if (!listEl || !filtersEl || !preview || !dialog) return;

  var N = PROJECTS.length;
  var filter = "all";

  function pad(n) { return String(n).padStart(2, "0"); }
  function visible() {
    var out = [];
    PROJECTS.forEach(function (p, i) { if (filter === "all" || p.groups.indexOf(filter) >= 0) out.push(i); });
    return out;
  }

  /* ---------- render list + chips ---------- */
  listEl.innerHTML = PROJECTS.map(function (p, i) {
    return '<li class="work-item" data-i="' + i + '" style="--d:' + (0.05 + i * 0.05).toFixed(2) + 's">'
      + '<button type="button" class="work-row" aria-haspopup="dialog" aria-label="' + p.name + " — " + p.cat.toLowerCase() + '. Open case study">'
      + '<span class="work-num">' + pad(i + 1) + "</span>"
      + '<span class="work-thumb"><img src="' + p.img + '" alt="" loading="lazy" /></span>'
      + '<span class="work-name">' + p.name + (p.award ? '<em class="work-award">' + p.award + "</em>" : "") + "</span>"
      + '<span class="work-cat">' + p.cat + "</span>"
      + '<span class="work-stack">' + p.tags.join(" · ") + "</span>"
      + '<span class="work-status ' + p.status + '"><b></b>' + (STATUS[p.status] || "") + "</span>"
      + '<span class="work-arrow" aria-hidden="true">↗</span>'
      + "</button></li>";
  }).join("");
  var items = listEl.querySelectorAll(".work-item");

  filtersEl.innerHTML = FILTERS.map(function (f) {
    var n = f.key === "all" ? N : PROJECTS.filter(function (p) { return p.groups.indexOf(f.key) >= 0; }).length;
    if (!n) return "";
    return '<button type="button" class="work-chip" data-f="' + f.key + '" aria-pressed="' + (f.key === filter) + '">'
      + f.label + "<sup>" + pad(n) + "</sup></button>";
  }).join("");

  function applyFilter() {
    var vis = visible();
    items.forEach(function (li, i) {
      var on = vis.indexOf(i) >= 0;
      li.classList.toggle("is-out", !on);
      li.querySelector(".work-row").tabIndex = on ? 0 : -1;
      li.setAttribute("aria-hidden", on ? "false" : "true");
    });
    countEl.textContent = filter === "all"
      ? N + " projects"
      : "Showing " + vis.length + " of " + N;
    filtersEl.querySelectorAll(".work-chip").forEach(function (c) {
      c.setAttribute("aria-pressed", c.getAttribute("data-f") === filter ? "true" : "false");
    });
  }

  filtersEl.addEventListener("click", function (e) {
    var chip = e.target.closest(".work-chip");
    if (!chip) return;
    filter = chip.getAttribute("data-f");
    applyFilter();
  });

  /* ---------- floating preview (desktop, fine pointer) ---------- */
  var active = -1, pvShown = false;
  var tx = 0, ty = 0, cx = 0, cy = 0, vx = 0, rafOn = false;

  function setActive(i) {
    if (i === active) return;
    if (active >= 0 && items[active]) items[active].classList.remove("active");
    active = i;
    listEl.classList.toggle("hovering", i >= 0);
    if (i < 0) return;
    items[i].classList.add("active");
  }

  function loadPreview(i) {
    var p = PROJECTS[i];
    if (pvImg.getAttribute("src") !== p.img) pvImg.src = p.img;
    if (!p.video || reduceMotion) { preview.classList.remove("ready"); pvVideo.removeAttribute("src"); return; }
    if (pvVideo.getAttribute("src") !== p.video) {
      preview.classList.remove("ready");
      pvVideo.src = p.video;
      pvVideo.currentTime = 0;
    }
    playWithSound(pvVideo);
  }
  pvVideo.addEventListener("playing", function () { preview.classList.add("ready"); });

  /* --- sound: hover isn't a "user gesture", so browsers only allow a video's sound
     once the visitor has clicked, tapped or pressed a key somewhere on the page.
     Until then the preview plays muted with a hint; the first click turns sound on. --- */
  var PREVIEW_VOLUME = 0.7;
  var pvTag = preview.querySelector(".work-preview-tag");

  function canPlaySound() {
    return !navigator.userActivation || navigator.userActivation.hasBeenActive;
  }

  function setTag(muted) {
    pvTag.innerHTML = muted ? "<b></b>Click anywhere for sound" : "<b></b>View case study";
  }

  function playWithSound(v) {
    v.volume = PREVIEW_VOLUME;
    v.muted = !canPlaySound();
    setTag(v.muted);
    var pr = v.play();
    if (pr && pr.catch) {
      pr.catch(function () {
        /* sound refused: fall back to muted so the preview still plays */
        v.muted = true;
        setTag(true);
        v.play().catch(function () {});
      });
    }
  }

  /* the first click/key anywhere unlocks sound for the preview that's playing */
  function unlockSound() {
    if (pvShown && pvVideo.muted && !pvVideo.paused) {
      pvVideo.muted = false;
      setTag(false);
    }
  }
  ["pointerdown", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { setTimeout(unlockSound, 0); }, { capture: true, passive: true });
  });

  function showPreview(i) {
    loadPreview(i);
    if (!pvShown) {
      pvShown = true;
      cx = tx; cy = ty; /* appear at the cursor, don't fly in from the corner */
      place();
      preview.classList.add("show");
    }
  }

  function hidePreview() {
    pvShown = false;
    preview.classList.remove("show");
    pvVideo.pause();
    setActive(-1);
  }

  function place() {
    var w = preview.offsetWidth, h = preview.offsetHeight;
    /* sit to the right of the cursor; flip left near the right edge */
    var x = cx + 28, y = cy - h / 2;
    if (x + w > window.innerWidth - 16) x = cx - w - 28;
    y = Math.max(16, Math.min(window.innerHeight - h - 16, y));
    var tilt = reduceMotion ? 0 : Math.max(-6, Math.min(6, vx * 0.25));
    preview.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) rotate(" + tilt.toFixed(2) + "deg)";
  }

  function loop() {
    var k = reduceMotion ? 1 : 0.16;
    var px = cx;
    cx += (tx - cx) * k;
    cy += (ty - cy) * k;
    vx = cx - px;
    place();
    if (pvShown && (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3 || Math.abs(vx) > 0.05)) {
      requestAnimationFrame(loop);
    } else {
      rafOn = false;
    }
  }
  function kick() { if (!rafOn) { rafOn = true; requestAnimationFrame(loop); } }

  listEl.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || !fineHover.matches) return;
    tx = e.clientX; ty = e.clientY;
    var li = e.target.closest(".work-item");
    if (!li || li.classList.contains("is-out")) { hidePreview(); return; }
    var i = parseInt(li.getAttribute("data-i"), 10);
    setActive(i);
    showPreview(i);
    kick();
  });
  listEl.addEventListener("pointerleave", hidePreview);
  window.addEventListener("scroll", function () { if (pvShown && !listEl.matches(":hover")) hidePreview(); }, { passive: true });

  /* keyboard: preview sits beside the focused row */
  listEl.addEventListener("focusin", function (e) {
    var li = e.target.closest(".work-item");
    if (!li || !fineHover.matches || !e.target.matches(":focus-visible")) return;
    var i = parseInt(li.getAttribute("data-i"), 10);
    var r = li.getBoundingClientRect();
    tx = cx = r.left + r.width * 0.42;
    ty = cy = r.top + r.height / 2;
    setActive(i);
    showPreview(i);
    place();
  });
  listEl.addEventListener("focusout", function (e) {
    if (!listEl.contains(e.relatedTarget)) hidePreview();
  });

  /* ---------- touch / narrow screens: play the thumbnail of the row in the
     middle of the screen, after it has stayed there a moment ---------- */
  var saveData = navigator.connection && navigator.connection.saveData;
  if (!fineHover.matches && !reduceMotion && !saveData && "IntersectionObserver" in window) {
    var thumbVideo = document.createElement("video");
    thumbVideo.muted = true;
    thumbVideo.loop = true;
    thumbVideo.playsInline = true;
    thumbVideo.setAttribute("playsinline", "");
    thumbVideo.setAttribute("aria-hidden", "true");
    thumbVideo.preload = "none";
    var dwell = null, thumbOwner = null;
    thumbVideo.addEventListener("playing", function () { if (thumbOwner) thumbOwner.classList.add("ready"); });

    var centerIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var li = en.target, p = PROJECTS[parseInt(li.getAttribute("data-i"), 10)];
        clearTimeout(dwell);
        dwell = setTimeout(function () {
          if (!p.video) return;
          var thumb = li.querySelector(".work-thumb");
          if (thumbOwner && thumbOwner !== thumb) thumbOwner.classList.remove("ready");
          thumbOwner = thumb;
          thumb.appendChild(thumbVideo);
          if (thumbVideo.getAttribute("src") !== p.video) thumbVideo.src = p.video;
          thumbVideo.play().catch(function () {});
        }, 700);
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    items.forEach(function (li) { centerIO.observe(li); });

    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (!en.isIntersecting) { clearTimeout(dwell); thumbVideo.pause(); } });
    }).observe(listEl);
  }

  /* ---------- case-study dialog ---------- */
  var current = -1;

  function infoHTML(i) {
    var p = PROJECTS[i];
    var links = (p.live ? '<a class="project-listing-btn project-listing-btn-visit" href="' + p.live + '" target="_blank" rel="noopener noreferrer">Live Demo <span>→</span></a>' : "")
      + (p.repo ? '<a class="project-listing-btn project-listing-btn-repo" href="' + p.repo + '" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>' : "");
    var pill = p.status === "live" ? '<span class="live-pill live"><b></b>LIVE</span>'
      : p.status === "soon" ? '<span class="live-pill soon"><b></b>IN PROGRESS</span>'
      : '<span class="live-pill code"><b></b>SOURCE ONLY</span>';
    return '<div class="work-dlg-cat-row"><span class="work-dlg-cat">' + p.cat + "</span>" + pill + "</div>"
      + '<h3 class="work-dlg-name" id="workDlgTitle">' + p.name + "</h3>"
      + (p.context ? '<p class="work-dlg-win">' + p.context + "</p>" : "")
      + '<p class="work-dlg-desc">' + (p.problem || p.desc) + "</p>"
      + (links ? '<div class="work-dlg-links">' + links + "</div>" : "")
      + (p.role ? '<p class="work-dlg-label">MY ROLE</p><p class="work-dlg-desc">' + p.role + "</p>" : "")
      + '<p class="work-dlg-label">STACK</p><div class="work-dlg-stack">'
      + p.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>"
      + '<p class="work-dlg-label">' + (p.outcome ? "OUTCOME" : "WHAT IT DOES") + "</p>"
      + (p.outcome ? '<p class="work-dlg-desc">' + p.outcome + "</p>" : "")
      + '<ul class="work-dlg-feats">' + p.features.map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>";
  }

  function fill(i) {
    var p = PROJECTS[i];
    current = i;
    var vis = visible(), pos = vis.indexOf(i);
    dlgCount.innerHTML = pad(pos + 1) + " <span>/ " + pad(vis.length) + "</span>";
    dlgInfo.innerHTML = infoHTML(i);
    dlgVideo.pause();
    if (p.video) {
      dlgVideo.parentNode.hidden = false;
      dlgVideo.setAttribute("aria-label", p.name + " demo video");
      dlgVideo.poster = "";
      dlgVideo.src = p.video;
      /* opened by a click, so sound is allowed; the controls can mute it */
      dlgVideo.muted = false;
      dlgVideo.volume = 1;
      if (!reduceMotion) {
        dlgVideo.play().catch(function () { dlgVideo.muted = true; dlgVideo.play().catch(function () {}); });
      }
    } else {
      dlgVideo.removeAttribute("src");
      dlgVideo.parentNode.hidden = true;
    }
    dialog.scrollTop = 0;
  }

  function open(i) {
    hidePreview();
    fill(i);
    document.body.classList.add("work-dlg-open");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function step(d) {
    var vis = visible();
    if (!vis.length) return;
    var pos = vis.indexOf(current);
    var next = vis[(pos + d + vis.length) % vis.length];
    if (reduceMotion) { fill(next); return; }
    dlgBody.classList.add("switching");
    setTimeout(function () { fill(next); dlgBody.classList.remove("switching"); }, 180);
  }

  function close() {
    if (dialog.open && typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  dialog.addEventListener("close", function () {
    dlgVideo.pause();
    dlgVideo.removeAttribute("src");
    dlgVideo.load();
    document.body.classList.remove("work-dlg-open");
    /* hand focus back to the row that opened it */
    if (current >= 0 && items[current]) items[current].querySelector(".work-row").focus({ preventScroll: true });
  });

  /* click on the dimmed backdrop closes */
  dialog.addEventListener("click", function (e) { if (e.target === dialog) close(); });
  document.getElementById("workDlgClose").addEventListener("click", close);
  document.getElementById("workDlgPrev").addEventListener("click", function () { step(-1); });
  document.getElementById("workDlgNext").addEventListener("click", function () { step(1); });
  dialog.addEventListener("keydown", function (e) {
    if (e.target === dlgVideo) return; /* arrows seek the video */
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });

  listEl.addEventListener("click", function (e) {
    var li = e.target.closest(".work-item");
    if (li && !li.classList.contains("is-out")) open(parseInt(li.getAttribute("data-i"), 10));
  });

  /* ---------- init ---------- */
  applyFilter();

  if (reduceMotion || !("IntersectionObserver" in window)) {
    section.classList.add("in");
  } else {
    section.classList.add("js-anim");
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        section.classList.add("in");
        seen.disconnect();
      });
    }, { threshold: 0.08 });
    seen.observe(section);
    /* backup for when the observer can't fire: reveal once the section is on screen */
    var backup = function () {
      var r = section.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9 && r.bottom > 0) {
        section.classList.add("in");
        window.removeEventListener("scroll", backup);
      }
    };
    window.addEventListener("scroll", backup, { passive: true });
  }
})();

/* Achievements: count-up stats, filters, expandable rows, hover photo */
(function () {
  var section = document.getElementById("achievements");
  if (!section) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 861px)");
  var list = document.getElementById("achList");
  var filters = document.getElementById("achFilters");
  var peek = document.getElementById("achPeek");
  var peekImg = peek ? peek.querySelector("img") : null;
  if (!list || !filters) return;

  var items = list.querySelectorAll(".ach-item");
  var years = list.querySelectorAll(".ach-year");

  /* ---------- filters ---------- */
  function applyFilter(f) {
    items.forEach(function (li) {
      var on = f === "all" || (f === "podium" ? li.classList.contains("is-podium") : li.getAttribute("data-cat") === f);
      li.classList.toggle("is-out", !on);
      li.setAttribute("aria-hidden", on ? "false" : "true");
      var row = li.querySelector(".ach-row");
      row.tabIndex = on ? 0 : -1;
      if (!on) setOpen(row, false);
    });
    /* hide a year label when none of its events are showing */
    years.forEach(function (y) {
      var yr = y.getAttribute("data-year");
      var any = list.querySelector('.ach-item[data-year="' + yr + '"]:not(.is-out)');
      y.classList.toggle("is-out", !any);
    });
    filters.querySelectorAll(".ach-chip").forEach(function (c) {
      c.setAttribute("aria-pressed", c.getAttribute("data-f") === f ? "true" : "false");
    });
  }

  filters.addEventListener("click", function (e) {
    var chip = e.target.closest(".ach-chip");
    if (chip) applyFilter(chip.getAttribute("data-f"));
  });

  /* ---------- expand / collapse ---------- */
  function setOpen(row, open) {
    row.setAttribute("aria-expanded", open ? "true" : "false");
    var d = document.getElementById(row.getAttribute("aria-controls"));
    if (d) d.inert = !open; /* keep links in closed rows out of the tab order */
  }

  list.querySelectorAll(".ach-row").forEach(function (row) { setOpen(row, false); });

  list.addEventListener("click", function (e) {
    var row = e.target.closest(".ach-row");
    if (!row) return;
    var open = row.getAttribute("aria-expanded") !== "true";
    setOpen(row, open);
    if (open) hidePeek(); /* the photo is now inline */
  });

  /* ---------- floating photo on hover (desktop) ---------- */
  var shown = false, tx = 0, ty = 0, cx = 0, cy = 0, raf = false, activeLi = null;

  function place() {
    var w = peek.offsetWidth, h = peek.offsetHeight;
    var x = cx + 26, y = cy - h / 2;
    if (x + w > window.innerWidth - 16) x = cx - w - 26;
    y = Math.max(16, Math.min(window.innerHeight - h - 16, y));
    peek.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
  }

  function loop() {
    var k = reduceMotion ? 1 : 0.18;
    cx += (tx - cx) * k;
    cy += (ty - cy) * k;
    place();
    if (shown && (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3)) requestAnimationFrame(loop);
    else raf = false;
  }

  function setActive(li) {
    if (li === activeLi) return;
    if (activeLi) activeLi.classList.remove("active");
    activeLi = li;
    if (li) li.classList.add("active");
    list.classList.toggle("hovering", !!li);
  }

  function hidePeek() {
    shown = false;
    if (peek) peek.classList.remove("show");
  }

  if (peek) {
    list.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse" || !fineHover.matches) return;
      tx = e.clientX; ty = e.clientY;
      var row = e.target.closest(".ach-row");
      var li = row ? row.closest(".ach-item") : null;
      setActive(li && !li.classList.contains("is-out") ? li : null);
      /* no floating photo for an open row: its photo is already showing */
      if (!row || row.getAttribute("aria-expanded") === "true") { hidePeek(); return; }
      var src = row.getAttribute("data-img");
      if (src && peekImg.getAttribute("src") !== src) peekImg.src = src;
      if (!shown) { shown = true; cx = tx; cy = ty; place(); peek.classList.add("show"); }
      if (!raf) { raf = true; requestAnimationFrame(loop); }
    });
    list.addEventListener("pointerleave", function () { hidePeek(); setActive(null); });
    window.addEventListener("scroll", function () { if (shown && !list.matches(":hover")) hidePeek(); }, { passive: true });
  }

  /* ---------- count-up stats + entrance ---------- */
  var counts = section.querySelectorAll(".ach-count[data-count]");

  function fmt(el, v) {
    return (el.getAttribute("data-prefix") || "") + v + (el.getAttribute("data-suffix") || "");
  }

  function countUp() {
    if (reduceMotion) return; /* the final numbers are already in the HTML */
    var t0 = null, dur = 1400;
    counts.forEach(function (el) { el.textContent = fmt(el, 0); });
    function tick(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      counts.forEach(function (el) {
        el.textContent = fmt(el, Math.round(parseInt(el.getAttribute("data-count"), 10) * e));
      });
      if (k < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    section.classList.add("in");
    return;
  }
  section.classList.add("js-anim");
  var started = false;
  function start() {
    if (started) return;
    started = true;
    section.classList.add("in");
    countUp();
    window.removeEventListener("scroll", backup);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { start(); io.disconnect(); } });
  }, { threshold: 0.12 });
  io.observe(section.querySelector(".ach-stats"));
  /* backup for when the observer can't fire */
  function backup() {
    var r = section.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.8 && r.bottom > 0) start();
  }
  window.addEventListener("scroll", backup, { passive: true });
})();

/* Splash — console boot sequence then HARSH, once per session, 2.4s, load-gated */
(function () {
  var splash = document.getElementById("splash");
  if (!splash) return;

  function kill() {
    if (splash.parentNode) splash.parentNode.removeChild(splash);
    document.body.classList.remove("splashing");
  }

  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { kill(); return; }
  } catch (e) { /* show splash */ }

  /* show once per browser session */
  try {
    if (sessionStorage.getItem("hg-splash-seen")) { kill(); return; }
    sessionStorage.setItem("hg-splash-seen", "1");
  } catch (e) { /* storage blocked: show splash */ }

  document.body.classList.add("splashing");

  var done = false;
  function finish() {
    if (done) return;
    done = true;
    splash.classList.add("done");
    try { window.dispatchEvent(new Event("hg:splash-done")); } catch (e) {}
    setTimeout(kill, 650);
  }

  splash.addEventListener("click", finish);

  var minTime = new Promise(function (res) { setTimeout(res, 2400); });
  var loaded = new Promise(function (res) {
    if (document.readyState === "complete") { res(); return; }
    window.addEventListener("load", res);
    setTimeout(res, 3500);
  });
  Promise.all([minTime, loaded]).then(finish);
  setTimeout(finish, 5000);
})();

/* Mobile menu: full-screen overlay */
(function () {
  var btn = document.getElementById("navToggle");
  var menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;

  function setOpen(open) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add("open"); });
    } else {
      menu.classList.remove("open");
      setTimeout(function () { if (!menu.classList.contains("open")) menu.hidden = true; }, 350);
    }
  }

  btn.addEventListener("click", function () { setOpen(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) { setOpen(false); btn.focus(); }
  });
  window.matchMedia("(min-width: 901px)").addEventListener("change", function (q) { if (q.matches) setOpen(false); });
})();

/* Highlight the nav link for the section in view */
(function () {
  var links = document.querySelectorAll('.nav-links a, .mobile-menu-links a');
  if (!links.length || !("IntersectionObserver" in window)) return;
  var ids = ["projects", "skills", "achievements", "contact"];
  var sections = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var visible = {};

  function paint() {
    var current = null;
    sections.forEach(function (s) { if (visible[s.id]) current = s.id; });
    links.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + current;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
    paint();
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (s) { io.observe(s); });
})();

/* Personality: drag hint, nudge, tap-to-focus, mobile swipe carousel */
(function () {
  var section = document.getElementById("personality");
  var canvas = document.getElementById("dragCanvas");
  var hint = document.getElementById("dragHint");
  var mobile = document.getElementById("personalityMobile");
  if (!section || !canvas) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* hide the hint once the visitor has dragged */
  function dismiss() { if (hint) hint.classList.add("gone"); }
  canvas.addEventListener("pointerdown", dismiss, { once: true });

  /* nudge the cards once when the section first comes into view */
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      canvas.classList.add("nudge");
      setTimeout(function () { canvas.classList.remove("nudge"); }, 1700);
    }, { threshold: 0.5 });
    io.observe(section);
  }

  /* touch: tap a card to focus it (hover replacement) */
  canvas.addEventListener("click", function (e) {
    var card = e.target.closest(".hobby-purple-card, .fun-card, .routine-new-card");
    canvas.querySelectorAll(".tapped").forEach(function (c) { if (c !== card) c.classList.remove("tapped"); });
    if (card) card.classList.toggle("tapped");
  });

  /* mobile: build a swipeable carousel from the same content */
  if (!mobile) return;
  function group(title, pairs) {
    return '<div class="pm-group"><h3 class="pm-title">' + title + '</h3><div class="pm-track">'
      + pairs.map(function (p) {
        return '<article class="pm-card">' + (p.img ? '<img src="' + p.img.getAttribute("src") + '" alt="' + (p.img.getAttribute("alt") || "") + '" loading="lazy" />' : "")
          + (p.h ? "<h4>" + p.h + "</h4>" : "") + (p.t ? "<p>" + p.t + "</p>" : "") + "</article>";
      }).join("") + "</div></div>";
  }
  function pairsFrom(cardSel) {
    return Array.prototype.map.call(canvas.querySelectorAll(cardSel), function (c) {
      var img = c.nextElementSibling && c.nextElementSibling.tagName === "IMG" ? c.nextElementSibling : null;
      return { img: img, h: c.querySelector("h3").textContent, t: c.querySelector("p").textContent.trim() };
    });
  }
  var routine = Array.prototype.map.call(canvas.querySelectorAll(".routine-new-card"), function (c) {
    return { img: c.querySelector("img"), h: c.querySelector("p").textContent };
  });
  mobile.innerHTML =
    '<div class="pm-head"><h2>EXPLORE MY PERSONALITY</h2><p>SWIPE →</p></div>'
    + group("My hobbies", pairsFrom(".hobby-purple-card"))
    + group("5 fun facts about me", pairsFrom(".fun-card"))
    + group("A typical day in my life", routine);
})();

/* Contact: live Mumbai time + copy email */
(function () {
  var timeEl = document.getElementById("ctaTime");
  if (timeEl && window.Intl && Intl.DateTimeFormat) {
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
    } catch (e) { fmt = null; }
    if (fmt) {
      var tick = function () { timeEl.textContent = "Mumbai, India · " + fmt.format(new Date()).toUpperCase() + " IST"; };
      tick();
      setInterval(tick, 30000);
    }
  }

  var btn = document.getElementById("ctaCopy");
  var label = document.getElementById("ctaCopyLabel");
  if (!btn || !label) return;
  var email = btn.getAttribute("data-email");
  var timer = null;

  function done(ok) {
    btn.classList.toggle("copied", ok);
    label.textContent = ok ? "Copied ✓" : "Press Ctrl+C";
    btn.setAttribute("aria-label", ok ? "Email address copied" : "Copy email address");
    clearTimeout(timer);
    timer = setTimeout(function () {
      btn.classList.remove("copied");
      label.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy email address");
    }, 2200);
  }

  function fallback() {
    /* older browsers / non-secure pages: select the text and use execCommand */
    var ta = document.createElement("textarea");
    ta.value = email;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    done(ok);
  }

  btn.addEventListener("click", function () {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  });
})();

/* Consistent scroll-reveal across sections */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  var sel = [
    ".skills-main-title", ".skills-top-buttons",
    ".cta-top", ".cta-main", ".cta-foot",
    ".pm-group"
  ].join(",");
  var items = document.querySelectorAll(sel);
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("sr-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  items.forEach(function (el) {
    /* stagger siblings that share a parent */
    var sib = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty("--sr-d", Math.min(sib, 4) * 0.07 + "s");
    el.classList.add("sr");
    io.observe(el);
  });
})();
