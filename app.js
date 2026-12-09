(() => {
  const fmtInt = (n) => new Intl.NumberFormat("vi-VN").format(Math.round(n));
  const fmtDec = (n, d = 1) =>
    new Intl.NumberFormat("vi-VN", {
      minimumFractionDigits: d,
      maximumFractionDigits: d
    }).format(n);

  const hasGSAP = typeof window.gsap !== "undefined";
  const hasST = hasGSAP && typeof window.ScrollTrigger !== "undefined";
  const hasTHREE = typeof window.THREE !== "undefined";
  const hasLenis = typeof window.Lenis !== "undefined";

  if (hasST) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Global Top Scroll-Progress Laser Bar
  const scrollLaser = document.getElementById("scroll-laser");
  if (scrollLaser) {
    const updateLaser = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollLaser.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    window.addEventListener("scroll", updateLaser, { passive: true });
    updateLaser();
  }

  // Smooth inertia scroll (Lenis synced with GSAP ScrollTrigger)
  let lenis = null;
  if (hasLenis) {
    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95
    });
    if (hasST) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(t) {
        lenis.raf(t);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  /* ========================================================================
     MÀN 0: STEPPED PRELOADER (0% -> 112%)
     ======================================================================== */
  const preloader = document.getElementById("preloader");
  const preNum = document.getElementById("preloader-num");
  const stairs = document.querySelectorAll("#preloader-stairs .stair");
  const skipBtn = document.getElementById("skip-preloader");
  let preloaderClosed = false;

  function closePreloader() {
    if (preloaderClosed) return;
    preloaderClosed = true;
    if (hasGSAP) {
      gsap.to(preloader, {
        yPercent: -105,
        duration: 0.85,
        ease: "power4.inOut",
        onComplete: () => {
          preloader.style.display = "none";
          if (hasST) ScrollTrigger.refresh();
        }
      });
    } else {
      preloader.style.display = "none";
    }
  }

  skipBtn.addEventListener("click", closePreloader);

  const preStart = performance.now();
  const preDur = 1150;
  function runPreloader(now) {
    if (preloaderClosed) return;
    const p = Math.min(1, (now - preStart) / preDur);
    preNum.textContent = `${Math.round(p * 112)}%`;
    stairs.forEach((s, i) => {
      const cap = (i + 1) / stairs.length;
      const local = Math.min(1, Math.max(0, (p - (i / stairs.length) * 0.6) / 0.4));
      s.style.transform = `scaleY(${(local * cap).toFixed(3)})`;
    });
    if (p < 1) {
      requestAnimationFrame(runPreloader);
    } else {
      setTimeout(closePreloader, 220);
    }
  }
  requestAnimationFrame(runPreloader);

  /* ========================================================================
     MÀN 1: THREE.JS 3D CARGO CONTAINER + DOOR-OPEN CAMERA FLY-THROUGH
     ======================================================================== */
  const canvas = document.getElementById("webgl-hero");
  const heroSection = document.getElementById("mo-man-3d");
  const heroWordL = document.getElementById("hero-word-left");
  const heroWordR = document.getElementById("hero-word-right");
  const heroOverlay = document.getElementById("hero-overlay");
  const portalCaption = document.getElementById("portal-caption");

  let threeRig = null;

  if (hasTHREE && canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(heroSection.clientWidth, heroSection.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      heroSection.clientWidth / heroSection.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.35, 6.4);

    // Studio Lighting + Orange Interior Core Glow
    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff5200, 1.6);
    rimLight.position.set(-6, 3, -4);
    scene.add(rimLight);

    const interiorLight = new THREE.PointLight(0xff5200, 3.8, 9);
    interiorLight.position.set(0, 0.2, -0.4);
    scene.add(interiorLight);

    // Master Container Group
    const containerGroup = new THREE.Group();
    containerGroup.rotation.set(0.08, -0.42, 0);
    scene.add(containerGroup);

    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: 0x12151c,
      roughness: 0.38,
      metalness: 0.72
    });
    const ribMat = new THREE.MeshStandardMaterial({
      color: 0x1b202b,
      roughness: 0.45,
      metalness: 0.65
    });
    const orangeMat = new THREE.MeshStandardMaterial({
      color: 0xff5200,
      roughness: 0.28,
      metalness: 0.25,
      emissive: 0x441200,
      emissiveIntensity: 0.6
    });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xff5200 });
    const innerDarkMat = new THREE.MeshStandardMaterial({
      color: 0x07080b,
      roughness: 0.8,
      metalness: 0.2,
      side: THREE.DoubleSide
    });

    // Hollow Container Shell (Width 2.7, Height 2.3, Depth 3.8)
    const W = 2.7, H = 2.3, D = 3.8, T = 0.1;

    // Top, Bottom, Left, Right, Back walls
    const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(W, T, D), darkSteelMat);
    floorMesh.position.y = -H / 2;
    containerGroup.add(floorMesh);

    const roofMesh = new THREE.Mesh(new THREE.BoxGeometry(W, T, D), darkSteelMat);
    roofMesh.position.y = H / 2;
    containerGroup.add(roofMesh);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(T, H, D), darkSteelMat);
    leftWall.position.x = -W / 2;
    containerGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(T, H, D), darkSteelMat);
    rightWall.position.x = W / 2;
    containerGroup.add(rightWall);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, T), innerDarkMat);
    backWall.position.z = -D / 2;
    containerGroup.add(backWall);

    // Side structural ribs & orange racing stripe
    for (let z = -1.5; z <= 1.5; z += 0.5) {
      const ribL = new THREE.Mesh(new THREE.BoxGeometry(0.05, H - 0.25, 0.16), ribMat);
      ribL.position.set(-W / 2 - 0.05, 0, z);
      containerGroup.add(ribL);

      const ribR = new THREE.Mesh(new THREE.BoxGeometry(0.05, H - 0.25, 0.16), ribMat);
      ribR.position.set(W / 2 + 0.05, 0, z);
      containerGroup.add(ribR);
    }

    const stripeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, D - 0.2), orangeMat);
    stripeL.position.set(-W / 2 - 0.06, -0.45, 0);
    containerGroup.add(stripeL);

    const stripeR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, D - 0.2), orangeMat);
    stripeR.position.set(W / 2 + 0.06, -0.45, 0);
    containerGroup.add(stripeR);

    // Glowing orange portal rails inside the cargo bay (visible when doors open!)
    for (let i = 0; i < 4; i++) {
      const frameZ = 1.1 - i * 0.85;
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(W - 0.24, 0.03, 0.03), glowMat);
      topRail.position.set(0, H / 2 - 0.12, frameZ);
      containerGroup.add(topRail);

      const leftRail = new THREE.Mesh(new THREE.BoxGeometry(0.03, H - 0.24, 0.03), glowMat);
      leftRail.position.set(-W / 2 + 0.12, 0, frameZ);
      containerGroup.add(leftRail);

      const rightRail = new THREE.Mesh(new THREE.BoxGeometry(0.03, H - 0.24, 0.03), glowMat);
      rightRail.position.set(W / 2 - 0.12, 0, frameZ);
      containerGroup.add(rightRail);
    }

    // Stacked e-commerce parcels inside the bay
    const parcelCoords = [
      [-0.78, -0.82, -0.8, 0.55, 0.5, 0.55],
      [0.78, -0.82, -1.0, 0.52, 0.5, 0.52],
      [-0.78, -0.35, -1.2, 0.42, 0.42, 0.42],
      [0.76, -0.38, -1.3, 0.44, 0.36, 0.44]
    ];
    parcelCoords.forEach(([x, y, z, pw, ph, pd], idx) => {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(pw, ph, pd),
        idx % 2 === 0 ? orangeMat : ribMat
      );
      box.position.set(x, y, z);
      containerGroup.add(box);
    });

    // Hinged Left & Right Cargo Doors at Front Face (+Z)
    const doorW = W / 2 - 0.04;
    const doorH = H - 0.12;

    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-W / 2 + 0.04, 0, D / 2);
    containerGroup.add(leftDoorPivot);

    const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, 0.09), darkSteelMat);
    leftDoor.position.x = doorW / 2;
    leftDoorPivot.add(leftDoor);

    const leftAccent = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.32, 0.9, 0.11), orangeMat);
    leftAccent.position.set(doorW / 2, 0, 0.01);
    leftDoorPivot.add(leftAccent);

    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(W / 2 - 0.04, 0, D / 2);
    containerGroup.add(rightDoorPivot);

    const rightDoor = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, 0.09), darkSteelMat);
    rightDoor.position.x = -doorW / 2;
    rightDoorPivot.add(rightDoor);

    const rightAccent = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.32, 0.9, 0.11), orangeMat);
    rightAccent.position.set(-doorW / 2, 0, 0.01);
    rightDoorPivot.add(rightAccent);

    // Overhead Hoist Cable
    const cable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 6, 8),
      orangeMat
    );
    cable.position.set(0, H / 2 + 3, 0);
    containerGroup.add(cable);

    // Glowing Orange 3D Data Spark Particles inside & around tunnel
    const sparkCount = 120;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      sparkPos[i * 3] = (Math.random() - 0.5) * 4.6;
      sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 3.4;
      sparkPos[i * 3 + 2] = (Math.random() - 0.5) * 6.5 - 0.6;
    }
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: 0xff6e26,
      size: 0.055,
      transparent: true,
      opacity: 0.78
    });
    const sparkField = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparkField);

    // Pointer Parallax
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollProgress = 0;

    window.addEventListener("pointermove", (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.25;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.14;
    });

    window.addEventListener("resize", () => {
      const w = heroSection.clientWidth;
      const h = heroSection.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });

    function animateThree() {
      requestAnimationFrame(animateThree);
      const damp = 1 - Math.min(1, scrollProgress * 2.2);
      const baseRotY = -0.42 * damp;
      const baseRotX = 0.08 * damp;
      containerGroup.rotation.y += (baseRotY + targetMouseX * damp - containerGroup.rotation.y) * 0.07;
      containerGroup.rotation.x += (baseRotX + targetMouseY * damp - containerGroup.rotation.x) * 0.07;
      sparkField.rotation.z += 0.0018;
      sparkField.position.z = scrollProgress * 2.4;
      renderer.render(scene, camera);
    }
    animateThree();

    threeRig = {
      setProgress(p) {
        scrollProgress = p;
        // Phase 1 (0 -> 0.35): Align & darken background
        const p1 = Math.min(1, p / 0.35);
        // Phase 2 (0.28 -> 0.65): Swing BOTH 3D doors open to 112 deg
        const p2 = Math.min(1, Math.max(0, (p - 0.28) / 0.37));
        const openAngle = p2 * 1.98;
        leftDoorPivot.rotation.y = -openAngle;
        rightDoorPivot.rotation.y = openAngle;

        // Phase 3 (0.55 -> 1.0): Camera flies straight INSIDE the open cargo bay!
        const p3 = Math.min(1, Math.max(0, (p - 0.55) / 0.45));
        camera.position.z = 6.4 - p1 * 0.9 - p3 * 6.3;
        camera.position.y = 0.35 * (1 - p1);
        interiorLight.intensity = 3.8 + p2 * 5.0;
      }
    };
  }

  // GSAP ScrollTrigger Pinned Portal for Act 1
  if (hasST) {
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: "#mo-man-3d",
        start: "top top",
        end: "+=210%",
        scrub: 0.9,
        pin: true,
        onUpdate: (self) => {
          if (threeRig) threeRig.setProgress(self.progress);
        }
      }
    });

    heroTl
      .to(heroWordL, { xPercent: -45, opacity: 0, duration: 0.32 }, 0)
      .to(heroWordR, { xPercent: 45, opacity: 0, duration: 0.32 }, 0)
      .to(heroOverlay, { opacity: 0, y: -24, duration: 0.28 }, 0.05)
      .to(heroSection, { backgroundColor: "#0a0b0e", duration: 0.35 }, 0.12)
      .to(portalCaption, { opacity: 1, scale: 1.04, duration: 0.32 }, 0.62)
      .to(portalCaption, { opacity: 0, duration: 0.12 }, 0.92);
  }

  /* ========================================================================
     MÀN 2: FULL-SCREEN WAREHOUSE Q1 -> Q4 SCROLL-SCRUB TRANSFORMATION
     ======================================================================== */
  const whLayerQ4 = document.getElementById("wh-layer-q4");
  const whWipeLine = document.getElementById("wh-wipe-line");
  const whImgQ1 = document.getElementById("wh-img-q1");
  const whImgQ4 = document.getElementById("wh-img-q4");
  const whBigNum = document.getElementById("wh-big-num");
  const whBigSub = document.getElementById("wh-big-sub");
  const whFloatMonth = document.getElementById("wh-float-month");
  const whFloatOps = document.getElementById("wh-float-ops");
  const whFloatTitle = document.getElementById("wh-float-title");
  const whFloatLog = document.getElementById("wh-float-log");
  const whFloatFill = document.getElementById("wh-float-fill");
  const whPills = document.getElementById("wh-month-pills");

  whPills.innerHTML = ECOM_DATA.monthlySales
    .map(
      (m, i) =>
        `<button type="button" class="month-pill ${i === 0 ? "is-active" : ""}" data-wh-idx="${i}">${m.code}</button>`
    )
    .join("");

  let currentWhIdx = -1;

  function updateWarehouseState(progress) {
    const clamped = Math.min(1, Math.max(0, progress));
    const pctRight = (1 - clamped) * 100;
    whLayerQ4.style.clipPath = `inset(0 ${pctRight.toFixed(2)}% 0 0)`;
    whWipeLine.style.left = `${(clamped * 100).toFixed(2)}%`;

    const zoom = 1.04 + clamped * 0.09;
    whImgQ1.style.transform = `scale(${zoom.toFixed(4)})`;
    whImgQ4.style.transform = `scale(${zoom.toFixed(4)})`;
    whFloatFill.style.transform = `scaleX(${Math.max(0.08, clamped).toFixed(3)})`;

    const idx = Math.min(11, Math.round(clamped * 11));
    if (idx !== currentWhIdx) {
      currentWhIdx = idx;
      const m = ECOM_DATA.monthlySales[idx];
      whBigNum.innerHTML = `${fmtInt(m.actual)}<span> tr</span>`;
      whBigSub.textContent = `${m.month} (${m.quarter}) — ${fmtInt(m.orders)} đơn hàng — Hoàn tất ${fmtDec(m.fulfillment)}%`;
      whFloatMonth.textContent = `Nhật ký ${m.month} (${m.quarter})`;
      whFloatOps.textContent = m.opsNote;
      whFloatTitle.textContent = m.title;
      whFloatLog.textContent = m.log;

      whPills.querySelectorAll(".month-pill").forEach((pill, pi) => {
        pill.classList.toggle("is-active", pi === idx);
      });
    }
  }

  let whTrigger = null;
  if (hasST) {
    whTrigger = ScrollTrigger.create({
      trigger: "#chuyen-doi-kho",
      start: "top top",
      end: "+=230%",
      scrub: 0.75,
      pin: true,
      onUpdate: (self) => updateWarehouseState(self.progress)
    });
  } else {
    updateWarehouseState(0.5);
  }

  whPills.querySelectorAll("[data-wh-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-wh-idx"));
      const targetProgress = idx / 11;
      if (whTrigger) {
        const y = whTrigger.start + (whTrigger.end - whTrigger.start) * targetProgress;
        if (lenis) {
          lenis.scrollTo(y);
        } else {
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      } else {
        updateWarehouseState(targetProgress);
      }
    });
  });

  updateWarehouseState(0);

  /* ========================================================================
     MÀN 3: DYNAMIC KPI PROGRESS BARS (CLICK TO HIGHLIGHT ORANGE + REPLAY)
     ======================================================================== */
  const kpiGrid = document.getElementById("kpi-grid");
  const replayKpiBtn = document.getElementById("replay-kpi-btn");
  let activeKpiId = "revenue";

  function renderKpis() {
    kpiGrid.innerHTML = ECOM_DATA.annualKpis
      .map((kpi) => {
        const active = kpi.id === activeKpiId;
        const actualText =
          kpi.id === "fulfillment" ? `${fmtDec(kpi.actual)}%` : fmtInt(kpi.actual);
        const targetText =
          kpi.id === "fulfillment"
            ? `Mục tiêu >= ${fmtDec(kpi.target)}%`
            : `Mục tiêu ${fmtInt(kpi.target)} ${kpi.unit.toLowerCase()}`;
        return `
          <article class="kpi-card" data-kpi-id="${kpi.id}" data-active="${active}" tabindex="0" role="button" aria-pressed="${active}">
            <div class="kpi-card-top">
              <span class="kpi-card-name">${kpi.name}</span>
              <span class="kpi-pill tabular">${kpi.badge}</span>
            </div>
            <div class="kpi-card-nums">
              <span class="kpi-big tabular" data-target="${kpi.actual}" data-dec="${
                kpi.id === "fulfillment" ? 1 : 0
              }" data-sfx="${kpi.id === "fulfillment" ? "%" : ""}">${actualText}</span>
              <span class="kpi-target tabular">${targetText}</span>
            </div>
            <div class="kpi-track" role="progressbar" aria-valuenow="${Math.round(kpi.pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="${kpi.name}">
              <div class="kpi-bar-fill" data-scale="${kpi.barScale}"></div>
              <div class="kpi-target-line" style="left: ${kpi.markerAt}%" title="Mốc mục tiêu"></div>
            </div>
            <p class="kpi-desc">${kpi.note}</p>
          </article>
        `;
      })
      .join("");

    kpiGrid.querySelectorAll(".kpi-card").forEach((card) => {
      const pick = () => {
        activeKpiId = card.getAttribute("data-kpi-id");
        renderKpis();
        kpiGrid.querySelectorAll(".kpi-bar-fill").forEach((b) => {
          b.style.transform = `scaleX(${b.getAttribute("data-scale")})`;
        });
      };
      card.addEventListener("click", pick);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });

      // Interactive 3D tilt & radial spotlight following cursor
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        const rotY = (x - 0.5) * 6;
        const rotX = (0.5 - y) * 6;
        card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  function playKpiAnimation() {
    const fills = kpiGrid.querySelectorAll(".kpi-bar-fill");
    const nums = kpiGrid.querySelectorAll("[data-target]");

    fills.forEach((b) => {
      const scale = Number(b.getAttribute("data-scale"));
      if (hasGSAP) {
        gsap.fromTo(b, { scaleX: 0 }, { scaleX: scale, duration: 0.95, ease: "power3.out" });
      } else {
        b.style.transform = `scaleX(${scale})`;
      }
    });

    nums.forEach((el) => {
      const target = Number(el.getAttribute("data-target"));
      const dec = Number(el.getAttribute("data-dec"));
      const sfx = el.getAttribute("data-sfx") || "";
      const obj = { v: 0 };
      if (hasGSAP) {
        gsap.to(obj, {
          v: target,
          duration: 0.95,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = (dec > 0 ? fmtDec(obj.v, dec) : fmtInt(obj.v)) + sfx;
          }
        });
      }
    });
  }

  renderKpis();
  if (hasST) {
    ScrollTrigger.create({
      trigger: "#kpi-nam",
      start: "top 75%",
      once: true,
      onEnter: playKpiAnimation
    });
  } else {
    playKpiAnimation();
  }
  replayKpiBtn.addEventListener("click", playKpiAnimation);

  /* ========================================================================
     MÀN 5: CLICKABLE Q1-Q4 PERFORMANCE CURVE THEATER (GSAP PATH DRAW)
     ======================================================================== */
  let activeQuarter = "ALL";
  let activeMetric = "revenue";
  let selectedMonthCode = "T12";

  const qBtns = document.querySelectorAll("[data-quarter]");
  const mBtns = document.querySelectorAll("[data-metric]");
  const curveSvg = document.getElementById("curve-svg");
  const curveLegend = document.getElementById("curve-legend");
  const curveReadout = document.getElementById("curve-readout");
  const qTitle = document.getElementById("q-title");
  const qPct = document.getElementById("q-pct");
  const qActual = document.getElementById("q-actual");
  const qTarget = document.getElementById("q-target");
  const qOrders = document.getElementById("q-orders");
  const qNew = document.getElementById("q-new");
  const qSummary = document.getElementById("q-summary");

  function setCurveReadout(m) {
    selectedMonthCode = m.code;
    if (activeMetric === "revenue") {
      curveReadout.innerHTML = `
        <strong>${m.month} (${m.quarter}) — ${m.title}</strong>
        <span class="tabular">Thực tế: <strong style="color:var(--orange)">${fmtInt(m.actual)} tr</strong> | Mục tiêu: ${fmtInt(m.target)} tr | Đạt: <strong>${fmtDec(m.pct)}%</strong></span>
      `;
    } else if (activeMetric === "orders") {
      curveReadout.innerHTML = `
        <strong>${m.month} (${m.quarter}) — Cơ cấu đơn hàng</strong>
        <span class="tabular">Tổng đơn: <strong style="color:var(--orange)">${fmtInt(m.orders)}</strong> | Khách mới: <strong>${fmtInt(m.newCustomers)}</strong> | Quay lại: ${fmtInt(m.returningOrders)}</span>
      `;
    } else {
      curveReadout.innerHTML = `
        <strong>${m.month} (${m.quarter}) — Vận hành đơn hàng</strong>
        <span class="tabular">Hoàn tất: <strong style="color:var(--orange)">${fmtDec(m.fulfillment)}%</strong> | Hoàn/đổi: ${fmtDec(m.returnRate)}% | ${m.opsNote}</span>
      `;
    }
  }

  function renderCurve() {
    const items =
      activeQuarter === "ALL"
        ? ECOM_DATA.monthlySales
        : ECOM_DATA.monthlySales.filter((m) => m.quarter === activeQuarter);
    const qInfo = ECOM_DATA.quarters[activeQuarter];

    qTitle.textContent = qInfo.label;
    qSummary.textContent = qInfo.summary;

    // Animated morphing of right-side quarterly numbers when switching Q1-Q4
    if (hasGSAP) {
      const animNum = (el, targetVal, fmt) => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: targetVal,
          duration: 0.65,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = fmt(obj.v);
          }
        });
      };
      animNum(qPct, qInfo.pct, (v) => `${fmtDec(v)}%`);
      animNum(qActual, qInfo.actual, (v) => `${fmtInt(v)} tr`);
      animNum(qTarget, qInfo.target, (v) => `${fmtInt(v)} tr`);
      animNum(qOrders, qInfo.orders, (v) => fmtInt(v));
      animNum(qNew, qInfo.newCustomers, (v) => fmtInt(v));
    } else {
      qPct.textContent = `${fmtDec(qInfo.pct)}%`;
      qActual.textContent = `${fmtInt(qInfo.actual)} tr`;
      qTarget.textContent = `${fmtInt(qInfo.target)} tr`;
      qOrders.textContent = fmtInt(qInfo.orders);
      qNew.textContent = fmtInt(qInfo.newCustomers);
    }

    const W = 720, H = 300, padL = 56, padR = 24, padT = 24, padB = 40;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    let seriesA = [], seriesB = [], yMin = 0, yMax = 900, suffix = " tr", note = "";

    if (activeMetric === "revenue") {
      seriesA = items.map((m) => m.actual);
      seriesB = items.map((m) => m.target);
      yMin = 0;
      yMax = Math.ceil(Math.max(...seriesA, ...seriesB) / 100) * 100 + 100;
      curveLegend.innerHTML = `
        <span><i class="leg-dot" style="background:var(--orange)"></i>Doanh số thực tế (Triệu VNĐ)</span>
        <span><i class="leg-dot" style="background:var(--ink-light-muted)"></i>Mục tiêu kế hoạch (Triệu VNĐ)</span>
      `;
    } else if (activeMetric === "orders") {
      seriesA = items.map((m) => m.orders);
      seriesB = items.map((m) => m.newCustomers);
      yMin = 0;
      yMax = Math.ceil(Math.max(...seriesA) / 500) * 500 + 500;
      suffix = "";
      curveLegend.innerHTML = `
        <span><i class="leg-dot" style="background:var(--orange)"></i>Tổng số đơn hàng</span>
        <span><i class="leg-dot" style="background:#ffb085"></i>Khách hàng mới</span>
      `;
    } else {
      seriesA = items.map((m) => m.fulfillment);
      seriesB = items.map(() => 98.0);
      yMin = 97.5;
      yMax = 99.6;
      suffix = "%";
      note = "Trục tung từ 97,5% để làm rõ biên độ KPI >= 98%";
      curveLegend.innerHTML = `
        <span><i class="leg-dot" style="background:var(--orange)"></i>Tỷ lệ hoàn tất đơn (%)</span>
        <span><i class="leg-dot" style="background:var(--ink-light-muted)"></i>Ngưỡng KPI yêu cầu (98,0%)</span>
      `;
    }

    const xFor = (i) =>
      items.length === 1 ? padL + plotW / 2 : padL + (i / (items.length - 1)) * plotW;
    const yFor = (val) => padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

    let svg = `
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff5200" stop-opacity="0.32"></stop>
          <stop offset="100%" stop-color="#ff5200" stop-opacity="0.0"></stop>
        </linearGradient>
      </defs>
    `;

    for (let t = 0; t <= 4; t++) {
      const v = yMin + (t / 4) * (yMax - yMin);
      const y = yFor(v);
      const lbl = activeMetric === "fulfillment" ? `${fmtDec(v, 1)}%` : `${fmtInt(v)}${suffix}`;
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.09)" stroke-width="1"></line>`;
      svg += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="#98a1b3">${lbl}</text>`;
    }

    if (note) {
      svg += `<text x="${W - padR}" y="${padT - 8}" text-anchor="end" font-size="11" fill="#98a1b3">${note}</text>`;
    }

    // Area fill under primary line
    const areaPts = [
      `${xFor(0)},${padT + plotH}`,
      ...seriesA.map((v, i) => `${xFor(i)},${yFor(v)}`),
      `${xFor(items.length - 1)},${padT + plotH}`
    ].join(" ");
    svg += `<polygon points="${areaPts}" fill="url(#areaGrad)"></polygon>`;

    // Reference line
    const ptsB = seriesB.map((v, i) => `${xFor(i)},${yFor(v)}`).join(" ");
    svg += `<polyline fill="none" stroke="${activeMetric === "orders" ? "#ffb085" : "#98a1b3"}" stroke-width="2" stroke-dasharray="4 4" points="${ptsB}"></polyline>`;

    // Primary animated line
    const ptsA = seriesA.map((v, i) => `${xFor(i)},${yFor(v)}`).join(" ");
    svg += `<polyline id="main-curve-line" fill="none" stroke="#ff5200" stroke-width="3" points="${ptsA}"></polyline>`;
    svg += `<circle id="curve-spark" cx="${xFor(0)}" cy="${yFor(seriesA[0])}" r="5.5" fill="#ffffff" stroke="#ff5200" stroke-width="2.5"></circle>`;

    items.forEach((m, i) => {
      const cx = xFor(i);
      const cyA = yFor(seriesA[i]);
      const cyB = yFor(seriesB[i]);
      const isSel = m.code === selectedMonthCode;

      svg += `<text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="12" font-family="var(--font-mono)" fill="${isSel ? "#ffffff" : "#98a1b3"}" font-weight="${isSel ? "700" : "400"}">${m.code}</text>`;
      svg += `<circle cx="${cx}" cy="${cyB}" r="3.5" fill="#12151c" stroke="#98a1b3" stroke-width="2"></circle>`;
      if (isSel) {
        svg += `<circle class="node-halo" cx="${cx}" cy="${cyA}" r="7" fill="none" stroke="#ff5200" stroke-width="2"></circle>`;
      }
      svg += `<circle class="curve-dot" cx="${cx}" cy="${cyA}" r="${isSel ? "7" : "5"}" fill="#ff5200" stroke="#0a0b0e" stroke-width="2.5" data-mc="${m.code}" style="cursor:pointer"></circle>`;
      svg += `<rect x="${cx - 24}" y="${padT}" width="48" height="${plotH}" fill="transparent" data-mc="${m.code}" style="cursor:pointer"></rect>`;
    });

    curveSvg.innerHTML = svg;

    // GSAP smooth draw-on animation for the active curve + dot pop
    const lineEl = document.getElementById("main-curve-line");
    const sparkEl = document.getElementById("curve-spark");
    if (window.__curveSparkRaf) cancelAnimationFrame(window.__curveSparkRaf);

    if (lineEl && typeof lineEl.getTotalLength === "function") {
      const len = lineEl.getTotalLength();
      if (hasGSAP) {
        gsap.fromTo(
          lineEl,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 0.78, ease: "power2.out" }
        );
        gsap.fromTo(
          curveSvg.querySelectorAll(".curve-dot"),
          { scale: 0, transformOrigin: "center center" },
          { scale: 1, duration: 0.4, stagger: 0.035, ease: "back.out(2)" }
        );
      }

      // Continuous glowing energy spark traveling along the active curve
      if (sparkEl && len > 0) {
        let sparkDist = 0;
        const speed = Math.max(1.8, len / 180);
        function moveSpark() {
          sparkDist = (sparkDist + speed) % len;
          const pt = lineEl.getPointAtLength(sparkDist);
          sparkEl.setAttribute("cx", pt.x.toFixed(1));
          sparkEl.setAttribute("cy", pt.y.toFixed(1));
          window.__curveSparkRaf = requestAnimationFrame(moveSpark);
        }
        window.__curveSparkRaf = requestAnimationFrame(moveSpark);
      }
    }

    const activeObj = items.find((m) => m.code === selectedMonthCode) || items[items.length - 1];
    setCurveReadout(activeObj);

    curveSvg.querySelectorAll("[data-mc]").forEach((el) => {
      const code = el.getAttribute("data-mc");
      const mObj = items.find((m) => m.code === code);
      el.addEventListener("mouseenter", () => setCurveReadout(mObj));
      el.addEventListener("click", () => {
        selectedMonthCode = code;
        renderCurve();
      });
    });
  }

  const autoplayBtn = document.getElementById("curve-autoplay-btn");
  let curveAutoTimer = null;
  const cycleOrder = ["Q1", "Q2", "Q3", "Q4", "ALL"];

  function stopCurveAutoplay() {
    if (curveAutoTimer) {
      clearInterval(curveAutoTimer);
      curveAutoTimer = null;
      if (autoplayBtn) autoplayBtn.textContent = "Trình chiếu Q1–Q4";
    }
  }

  if (autoplayBtn) {
    autoplayBtn.addEventListener("click", () => {
      if (curveAutoTimer) {
        stopCurveAutoplay();
        return;
      }
      let stepIdx = 0;
      const runStep = () => {
        activeQuarter = cycleOrder[stepIdx];
        qBtns.forEach((b) =>
          b.setAttribute("aria-pressed", String(b.getAttribute("data-quarter") === activeQuarter))
        );
        renderCurve();
        stepIdx = (stepIdx + 1) % cycleOrder.length;
      };
      autoplayBtn.textContent = "Dừng trình chiếu";
      runStep();
      curveAutoTimer = setInterval(runStep, 2800);
    });
  }

  qBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopCurveAutoplay();
      activeQuarter = btn.getAttribute("data-quarter");
      qBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderCurve();
    });
  });

  mBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMetric = btn.getAttribute("data-metric");
      mBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderCurve();
    });
  });

  renderCurve();

  /* ========================================================================
     MÀN 6: EXPANDABLE KEY PROJECT CARDS (50/50 ORANGE & BLUEPRINT SPLIT)
     ======================================================================== */
  const pIndexList = document.getElementById("p-index-list");
  const projectsStack = document.getElementById("projects-stack");
  const toggleAllBtn = document.getElementById("toggle-all-projects");
  const openSet = new Set(["DA01"]);

  function renderProjects() {
    pIndexList.innerHTML = ECOM_DATA.projects
      .map((p) => {
        const isOpen = openSet.has(p.id);
        return `
          <button type="button" class="p-index-btn" data-pidx="${p.id}" aria-pressed="${isOpen}">
            <span>${p.code} — ${p.title}</span>
            <span class="tabular">${isOpen ? "Đang mở" : "Xem"}</span>
          </button>
        `;
      })
      .join("");

    projectsStack.innerHTML = ECOM_DATA.projects
      .map((p) => {
        const isOpen = openSet.has(p.id);
        return `
          <article class="proj-card" data-open="${isOpen}">
            <button type="button" class="proj-btn" aria-expanded="${isOpen}" aria-controls="pbody-${p.id}" data-pid="${p.id}">
              <span class="proj-code tabular">${p.code}</span>
              <div>
                <h3 class="proj-title">${p.title}</h3>
                <p class="proj-metric">${p.headlineMetric}</p>
              </div>
              <span class="proj-plus" aria-hidden="true">+</span>
            </button>
            <div class="proj-body" id="pbody-${p.id}" ${isOpen ? "" : "hidden"}>
              <div class="proj-cols">
                <div class="proj-col"><h4>Vấn đề đặt ra</h4><p>${p.problem}</p></div>
                <div class="proj-col"><h4>Cách triển khai</h4><p>${p.action}</p></div>
                <div class="proj-col"><h4>Kết quả đạt được</h4><p>${p.result}</p></div>
              </div>
              <div class="proj-chips">
                ${p.metrics.map((m) => `<span class="chip tabular">${m}</span>`).join("")}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    projectsStack.querySelectorAll("[data-pid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-pid");
        const willOpen = !openSet.has(id);
        if (willOpen) openSet.add(id);
        else openSet.delete(id);
        renderProjects();
        if (willOpen && hasGSAP) {
          const body = document.getElementById(`pbody-${id}`);
          if (body) {
            gsap.fromTo(body, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
            gsap.fromTo(body.querySelectorAll(".proj-col, .chip"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: "power2.out" });
          }
        }
      });
    });

    pIndexList.querySelectorAll("[data-pidx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-pidx");
        openSet.clear();
        openSet.add(id);
        renderProjects();
        if (hasGSAP) {
          const body = document.getElementById(`pbody-${id}`);
          if (body) {
            gsap.fromTo(body, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
            gsap.fromTo(body.querySelectorAll(".proj-col, .chip"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: "power2.out" });
          }
        }
      });
    });

    toggleAllBtn.textContent =
      openSet.size === ECOM_DATA.projects.length ? "Thu gọn tất cả" : "Mở rộng tất cả";
  }

  toggleAllBtn.addEventListener("click", () => {
    if (openSet.size === ECOM_DATA.projects.length) openSet.clear();
    else ECOM_DATA.projects.forEach((p) => openSet.add(p.id));
    renderProjects();
  });

  renderProjects();

  /* ========================================================================
     MÀN 7: 4-TAB DATA EXPLORER (CHANNELS, CAMPAIGNS, 30 SKUS, TEAM & DIARY)
     ======================================================================== */
  const tabBtns = document.querySelectorAll("[data-tab]");
  const tabPanels = document.querySelectorAll("[data-panel]");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      tabPanels.forEach((p) => {
        const show = p.getAttribute("data-panel") === target;
        p.hidden = !show;
        if (show && hasGSAP) {
          gsap.fromTo(p, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" });
          if (target === "channels") {
            gsap.fromTo(p.querySelectorAll(".ch-fill"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" });
          }
        }
      });
    });
  });

  // Channels
  const maxCh = Math.max(...ECOM_DATA.channels.map((c) => c.revenue));
  document.getElementById("channel-bars").innerHTML = ECOM_DATA.channels
    .map(
      (c, i) => `
      <div class="ch-row">
        <div><strong>${c.name}</strong><div style="font-size:0.78rem;color:var(--ink-muted)">${c.type}</div></div>
        <div class="ch-track"><div class="ch-fill ${i > 0 ? "alt" : ""}" style="width:${((c.revenue / maxCh) * 100).toFixed(1)}%"></div></div>
        <div class="num"><strong>${fmtInt(c.revenue)} tr</strong> (${c.share}%)</div>
      </div>
    `
    )
    .join("");

  document.getElementById("channel-tbody").innerHTML = ECOM_DATA.channels
    .map(
      (c) => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.type}</td>
        <td class="num">${fmtInt(c.revenue)}</td>
        <td class="num">${fmtInt(c.orders)}</td>
        <td class="num">${fmtInt(c.newCustomers)}</td>
        <td class="num">${fmtDec(c.fulfillment)}%</td>
        <td class="num">${fmtDec(c.cvr)}%</td>
        <td>${c.note}</td>
      </tr>
    `
    )
    .join("");

  // Campaigns
  const campFilter = document.getElementById("campaign-filter");
  const campTbody = document.getElementById("campaign-tbody");
  function renderCampaigns() {
    const val = campFilter.value;
    const rows =
      val === "ALL"
        ? ECOM_DATA.campaigns
        : ECOM_DATA.campaigns.filter((c) => c.status === val);
    campTbody.innerHTML = rows
      .map(
        (c) => `
        <tr>
          <td class="tabular">${c.id}</td>
          <td><strong>${c.name}</strong></td>
          <td class="tabular">${c.month}</td>
          <td>${c.activity}</td>
          <td class="num">${fmtInt(c.revenue)}</td>
          <td class="num">${fmtInt(c.cost)}</td>
          <td class="num"><strong>${fmtDec(c.roas, 2)}x</strong></td>
          <td class="num">${fmtDec(c.cvr)}%</td>
          <td><span class="${c.status === "Vượt" ? "tag-hot" : "tag-ok"}">${c.status}</span></td>
        </tr>
      `
      )
      .join("");
  }
  campFilter.addEventListener("change", renderCampaigns);
  renderCampaigns();

  // 30 SKUs
  const skuSearch = document.getElementById("sku-search");
  const skuCat = document.getElementById("sku-category");
  const skuTbody = document.getElementById("sku-tbody");
  const skuCount = document.getElementById("sku-count");

  [...new Set(ECOM_DATA.products.map((p) => p.category))].forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    skuCat.appendChild(opt);
  });

  function renderProducts() {
    const q = skuSearch.value.trim().toLowerCase();
    const cat = skuCat.value;
    const rows = ECOM_DATA.products.filter((p) => {
      const okCat = cat === "ALL" || p.category === cat;
      const okQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
      return okCat && okQ;
    });
    skuCount.textContent = `Hiển thị ${rows.length} / ${ECOM_DATA.products.length} SKU`;
    skuTbody.innerHTML = rows
      .map(
        (p) => `
        <tr>
          <td class="tabular">${p.sku}</td>
          <td><strong>${p.name}</strong></td>
          <td>${p.category}</td>
          <td class="num">${fmtInt(p.revenue)}</td>
          <td class="num">${fmtInt(p.orders)}</td>
          <td class="num">${fmtDec(p.share, 2)}%</td>
          <td class="num">${fmtDec(p.returnRate, 2)}%</td>
          <td><span class="${p.status === "Theo dõi tồn kho" ? "tag-warn" : "tag-ok"}">${p.status}</span></td>
        </tr>
      `
      )
      .join("");
  }
  skuSearch.addEventListener("input", renderProducts);
  skuCat.addEventListener("change", renderProducts);
  renderProducts();

  // Team & Diary
  document.getElementById("team-tbody").innerHTML = ECOM_DATA.team
    .map(
      (t) => `
      <tr>
        <td class="tabular">${t.id}</td>
        <td><strong>${t.role}</strong></td>
        <td>${t.scope}</td>
        <td class="num">${fmtInt(t.done)} / ${fmtInt(t.plan)}</td>
        <td class="num"><strong>${t.rate}</strong></td>
        <td>${t.highlight}</td>
        <td><span class="tag-ok">${t.rating}</span></td>
      </tr>
    `
    )
    .join("");

  document.getElementById("diary-grid").innerHTML = ECOM_DATA.monthlySales
    .map(
      (m) => `
      <article class="diary-card">
        <div class="diary-top"><span class="diary-m">${m.month} (${m.quarter})</span><span>${fmtInt(m.actual)} tr (${fmtDec(m.pct)}%)</span></div>
        <div class="diary-t">${m.title}</div>
        <p class="diary-p">${m.log}</p>
      </article>
    `
    )
    .join("");

  // 2027 Roadmap
  document.getElementById("road-grid").innerHTML = ECOM_DATA.roadmap2027
    .map(
      (r) => `
      <article class="road-card">
        <span class="road-num tabular">${r.num}</span>
        <h3 class="road-title">${r.title}</h3>
        <p class="road-desc">${r.desc}</p>
      </article>
    `
    )
    .join("");

  /* ========================================================================
     GLOBAL GSAP SCROLL CHOREOGRAPHY ACROSS ALL SECTIONS (ACT 3 -> ACT 8)
     ======================================================================== */
  if (hasST) {
    // 1. Staggered 3D entrance for KPI cards
    gsap.from("#kpi-grid .kpi-card", {
      y: 64,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#kpi-nam",
        start: "top 78%",
        once: true
      }
    });

    // 2. Scrubbed Orange Loader Drive-In (VIGA 00:28)
    gsap.fromTo(
      ".orange-media img",
      { xPercent: 18, scale: 1.1 },
      {
        xPercent: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".orange-showcase",
          start: "top bottom",
          end: "center center",
          scrub: 0.9
        }
      }
    );
    gsap.from(".orange-mega, .orange-lead", {
      y: 54,
      opacity: 0,
      duration: 0.85,
      stagger: 0.14,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".orange-showcase",
        start: "top 75%",
        once: true
      }
    });

    // 3. Scrubbed Fleet Truck Roll-In (VIGA 00:30)
    gsap.fromTo(
      ".fleet-img-box img",
      { xPercent: -12, scale: 1.07 },
      {
        xPercent: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".fleet-showcase",
          start: "top bottom",
          end: "center center",
          scrub: 0.9
        }
      }
    );

    // 4. Giant 4-Figure Count-Up Strip (VIGA 00:32: 30 | 12 | 5 | 5.600)
    ScrollTrigger.create({
      trigger: ".giant-stats",
      start: "top 82%",
      once: true,
      onEnter: () => {
        gsap.from(".giant-stat", {
          y: 36,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out"
        });
        document.querySelectorAll("[data-giant-target]").forEach((el) => {
          const target = Number(el.getAttribute("data-giant-target"));
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 1.1,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = fmtInt(obj.v);
            }
          });
        });
      }
    });

    // 5. Q1-Q4 Curve Theater entrance
    gsap.from(".curve-card, .q-panel", {
      y: 48,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#bieu-do-quy",
        start: "top 75%",
        once: true
      }
    });

    // 6. Staggered Blueprint Project Cards entrance
    gsap.from(".proj-card", {
      x: 42,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#du-an-noi-bat",
        start: "top 72%",
        once: true
      }
    });

    // 7. Channel Bar Race animation on scroll
    gsap.fromTo(
      "#channel-bars .ch-fill",
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#du-lieu-chi-tiet",
          start: "top 75%",
          once: true
        }
      }
    );

    // 8. 2027 Orange Finale cascade
    gsap.from(".finale-title, .finale-sub", {
      y: 52,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#ke-hoach-2027",
        start: "top 78%",
        once: true
      }
    });
    gsap.from(".road-card", {
      y: 56,
      opacity: 0,
      duration: 0.7,
      stagger: 0.09,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#road-grid",
        start: "top 82%",
        once: true
      }
    });
  }

  // Magnetic hover micro-physics on primary CTA button
  document.querySelectorAll(".hud-cta").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });

  /* ========================================================================
     UPGRADE 1: CUSTOM INTERACTIVE SIGNAL-ORANGE CURSOR
     ======================================================================== */
  const cDot = document.getElementById("fx-cursor-dot");
  const cRing = document.getElementById("fx-cursor-ring");
  if (cDot && cRing && window.matchMedia("(hover: hover)").matches) {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let shown = false;

    window.addEventListener("pointermove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cDot.style.left = `${mx}px`;
      cDot.style.top = `${my}px`;
      if (!shown) {
        shown = true;
        cDot.style.opacity = "1";
        cRing.style.opacity = "1";
      }

      const target = e.target.closest("button, a, .kpi-card, .proj-btn, [data-cursor]");
      if (target) {
        const label =
          target.getAttribute("data-cursor") ||
          (target.classList.contains("proj-btn") ? "Mở" : "Xem");
        cRing.classList.add("is-hover");
        cRing.textContent = label;
      } else {
        cRing.classList.remove("is-hover");
        cRing.textContent = "";
      }
    });

    function tickCursor() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      cRing.style.left = `${rx.toFixed(1)}px`;
      cRing.style.top = `${ry.toFixed(1)}px`;
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);
  }

  /* ========================================================================
     UPGRADE 2: SCROLL VELOCITY SKEW & TURBO MARQUEE
     ======================================================================== */
  if (hasGSAP) {
    const skewTargets = document.querySelectorAll(".orange-media, .fleet-img-box");
    const marqueeTrack = document.querySelector(".marquee-track");
    let lastY = window.scrollY;
    let currentSkew = 0;

    function tickVelocity() {
      const nowY = window.scrollY;
      const vel = lenis ? lenis.velocity : nowY - lastY;
      lastY = nowY;
      const targetSkew = Math.max(-3.2, Math.min(3.2, vel * 0.08));
      currentSkew += (targetSkew - currentSkew) * 0.14;
      skewTargets.forEach((el) => {
        el.style.transform = `skewY(${currentSkew.toFixed(2)}deg)`;
      });
      if (marqueeTrack) {
        const speedBoost = Math.max(10, 28 - Math.min(18, Math.abs(vel) * 0.45));
        marqueeTrack.style.animationDuration = `${speedBoost.toFixed(1)}s`;
      }
      requestAnimationFrame(tickVelocity);
    }
    requestAnimationFrame(tickVelocity);
  }

  /* ========================================================================
     UPGRADE 3: SPLIT-TEXT LINE MASK REVEAL + MECHANICAL KPI SCRAMBLE
     ======================================================================== */
  if (hasST) {
    document.querySelectorAll(".orange-mega, .fleet-title, .split-title, .finale-title").forEach((heading) => {
      const lines = heading.innerHTML.split(/<br\s*\/?>/i);
      heading.innerHTML = lines
        .map((line) => `<span class="split-line-mask"><span class="split-line-inner">${line}</span></span>`)
        .join("");

      gsap.fromTo(
        heading.querySelectorAll(".split-line-inner"),
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 82%",
            once: true
          }
        }
      );
    });
  }

  function scrambleBadges() {
    const chars = "0123456789%>=.,";
    document.querySelectorAll(".kpi-pill").forEach((el) => {
      const finalTxt = el.textContent;
      let frame = 0;
      const total = 16;
      const timer = setInterval(() => {
        frame++;
        const progress = frame / total;
        el.textContent = finalTxt
          .split("")
          .map((ch, idx) => {
            if (ch === " " || idx / finalTxt.length < progress) return ch;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");
        if (frame >= total) {
          el.textContent = finalTxt;
          clearInterval(timer);
        }
      }, 36);
    });
  }

  if (hasST) {
    ScrollTrigger.create({
      trigger: "#kpi-nam",
      start: "top 75%",
      once: true,
      onEnter: scrambleBadges
    });
  }
  replayKpiBtn.addEventListener("click", scrambleBadges);

  /* ========================================================================
     UPGRADE 5: SECOND THREE.JS 3D SCENE — 5-CHANNEL 3D ISOMETRIC TOWERS
     ======================================================================== */
  const chCanvas = document.getElementById("webgl-channels");
  const chLabels = document.getElementById("ch-3d-labels");

  if (chLabels) {
    chLabels.innerHTML = ECOM_DATA.channels
      .map(
        (c) => `
        <div class="ch-3d-pill">
          <strong>${c.share}%</strong>
          <span>${c.name}</span>
        </div>
      `
      )
      .join("");
  }

  if (hasTHREE && chCanvas) {
    const stage = chCanvas.parentElement;
    const chRenderer = new THREE.WebGLRenderer({ canvas: chCanvas, antialias: true, alpha: true });
    chRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    chRenderer.setSize(stage.clientWidth, stage.clientHeight);

    const chScene = new THREE.Scene();
    const chCam = new THREE.PerspectiveCamera(38, stage.clientWidth / stage.clientHeight, 0.1, 60);
    chCam.position.set(0, 4.2, 8.2);
    chCam.lookAt(0, 1.0, 0);

    chScene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dl = new THREE.DirectionalLight(0xffffff, 1.5);
    dl.position.set(5, 8, 6);
    chScene.add(dl);
    const ol = new THREE.PointLight(0xff5200, 3.2, 16);
    ol.position.set(-4, 4, 3);
    chScene.add(ol);

    const grid = new THREE.GridHelper(12, 16, 0xff5200, 0x222836);
    chScene.add(grid);

    const towerGroup = new THREE.Group();
    chScene.add(towerGroup);

    const barMeshes = [];
    const maxRev = Math.max(...ECOM_DATA.channels.map((c) => c.revenue));

    ECOM_DATA.channels.forEach((c, idx) => {
      const targetH = Math.max(0.65, (c.revenue / maxRev) * 3.2);
      const xPos = (idx - 2) * 1.45;

      const bodyMat = new THREE.MeshStandardMaterial({
        color: idx === 0 ? 0xff5200 : 0x1e2430,
        roughness: 0.35,
        metalness: 0.6
      });
      const capMat = new THREE.MeshBasicMaterial({ color: 0xff6e26 });

      const holder = new THREE.Group();
      holder.position.set(xPos, 0, 0);

      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.82, targetH, 0.82), bodyMat);
      bar.position.y = targetH / 2;
      holder.add(bar);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.08, 0.86), capMat);
      cap.position.y = targetH + 0.04;
      holder.add(cap);

      holder.scale.y = 0.01;
      towerGroup.add(holder);
      barMeshes.push(holder);
    });

    // Drag to rotate 3D towers
    let dragging = false;
    let prevX = 0;
    let targetRotY = -0.22;

    chCanvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      prevX = e.clientX;
    });
    window.addEventListener("pointerup", () => {
      dragging = false;
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      targetRotY += (e.clientX - prevX) * 0.008;
      prevX = e.clientX;
    });

    window.addEventListener("resize", () => {
      if (!stage.clientWidth) return;
      chCam.aspect = stage.clientWidth / stage.clientHeight;
      chCam.updateProjectionMatrix();
      chRenderer.setSize(stage.clientWidth, stage.clientHeight);
    });

    function animateCh3D() {
      requestAnimationFrame(animateCh3D);
      if (!dragging) targetRotY += 0.0022;
      towerGroup.rotation.y += (targetRotY - towerGroup.rotation.y) * 0.08;
      chRenderer.render(chScene, chCam);
    }
    animateCh3D();

    const growTowers = () => {
      barMeshes.forEach((h, i) => {
        if (hasGSAP) {
          gsap.to(h.scale, { y: 1, duration: 0.9, delay: i * 0.1, ease: "elastic.out(1, 0.75)" });
        } else {
          h.scale.y = 1;
        }
      });
    };

    if (hasST) {
      ScrollTrigger.create({
        trigger: ".ch-3d-stage",
        start: "top 82%",
        once: true,
        onEnter: growTowers
      });
    } else {
      growTowers();
    }
  }

  /* ========================================================================
     UPGRADE 6: HORIZONTAL SCROLL 12-MONTH WORK DIARY FILMSTRIP
     ======================================================================== */
  const diaryTrack = document.getElementById("diary-h-track");
  const diaryCounter = document.getElementById("diary-h-counter");
  const diaryProgress = document.getElementById("diary-h-progress-fill");

  if (diaryTrack) {
    diaryTrack.innerHTML = ECOM_DATA.monthlySales
      .map(
        (m) => `
        <article class="diary-film-card">
          <div>
            <div class="diary-film-top">
              <span class="diary-film-code tabular">${m.code}</span>
              <span class="diary-film-rev tabular">${fmtInt(m.actual)} tr (${fmtDec(m.pct)}%)</span>
            </div>
            <h3 class="diary-film-title">${m.title}</h3>
            <p class="diary-film-log">${m.log}</p>
          </div>
          <div class="diary-film-ops">${m.month} (${m.quarter}) — ${m.opsNote}</div>
        </article>
      `
      )
      .join("");

    if (hasST) {
      const viewport = diaryTrack.parentElement;
      gsap.to(diaryTrack, {
        x: () => -Math.max(0, diaryTrack.scrollWidth - viewport.clientWidth),
        ease: "none",
        scrollTrigger: {
          trigger: "#nhat-ky-ngang",
          start: "top top",
          end: () => `+=${Math.max(900, diaryTrack.scrollWidth - viewport.clientWidth)}`,
          scrub: 0.85,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const mNum = Math.min(12, Math.max(1, Math.round(p * 11) + 1));
            if (diaryCounter) diaryCounter.textContent = `Tháng ${mNum} / 12`;
            if (diaryProgress) diaryProgress.style.transform = `scaleX(${Math.max(0.08, p).toFixed(3)})`;
          }
        }
      });
    }
  }
})();
