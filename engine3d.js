/* ==========================================================================
   Mini3D — Zero-Dependency Offline Canvas 2D Projection Engine
   Warm Monochrome Matte-Porcelain & Charcoal Renderer
   ========================================================================== */

(function () {
  const PALETTE = {
    dark: { hi: "#4A4A4E", mid: "#1E1E20", lo: "#09090A", stroke: "#111111" },
    charcoal: { hi: "#6E6E73", mid: "#424246", lo: "#28282B", stroke: "#111111" },
    stone: { hi: "#FAF8F5", mid: "#D4CDC1", lo: "#9E9589", stroke: "#6E6E73" },
    alabaster: { hi: "#FFFFFF", mid: "#ECE7DD", lo: "#C2BAB0", stroke: "#8E8E93" },
    muted: { hi: "#F7F5F0", mid: "#E5E0D8", lo: "#D1CBC0", stroke: "#C9C3B8" },
  };

  function rotatePoint(pt, rx, ry) {
    const [x, y, z] = pt;
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;

    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    return [x1, y2, z2];
  }

  function projectPoint(pt, cx, cy, fov, scale) {
    const [x, y, z] = pt;
    const perspective = fov / (fov + z);
    return {
      x: cx + x * scale * perspective,
      y: cy + y * scale * perspective,
      z,
      p: perspective,
    };
  }

  function createScene(canvas, options = {}) {
    const ctx = canvas.getContext("2d");
    const state = {
      objects: [],
      rotX: options.initialRotX ?? 0.22,
      rotY: options.initialRotY ?? -0.32,
      vx: 0,
      vy: 0,
      isDragging: false,
      lastX: 0,
      lastY: 0,
      autoRotate: options.autoRotate !== false,
      autoSpeed: options.autoSpeed ?? 0.0042,
      fov: options.fov ?? 5.6,
      baseScale: options.scale ?? 135,
      focusGroup: "all",
      onFrame: typeof options.onFrame === "function" ? options.onFrame : null,
      startTime: performance.now(),
      rafId: null,
      destroyed: false,
      width: 400,
      height: 300,
    };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      state.width = rect.width;
      state.height = rect.height;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (state.objects.length && typeof drawScene === "function") {
        drawScene(performance.now());
      }
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    function getToneAlpha(itemGroup) {
      if (state.focusGroup === "all" || !itemGroup || itemGroup === state.focusGroup) {
        return { focused: true, alpha: 1 };
      }
      return { focused: false, alpha: 0.24 };
    }

    function drawScene(now) {
      if (state.destroyed) return;

      if (state.onFrame) {
        state.onFrame(Math.max(0, (now - state.startTime) / 1000), state.objects);
      }

      if (!state.isDragging) {
        state.rotY += state.vy;
        state.rotX += state.vx;
        state.vx *= 0.92;
        state.vy *= 0.92;
        if (state.autoRotate && Math.abs(state.vy) < 0.002 && Math.abs(state.vx) < 0.002) {
          state.rotY += state.autoSpeed;
        }
      }

      // Clamp vertical tilt cleanly
      state.rotX = Math.max(-1.05, Math.min(1.05, state.rotX));

      const w = state.width;
      const h = state.height;
      const cx = w / 2;
      const cy = h / 2;
      const responsiveScale = Math.min(w, h) * (state.baseScale / 300);

      ctx.clearRect(0, 0, w, h);

      const drawList = [];

      for (const obj of state.objects) {
        const { focused, alpha: focusAlpha } = getToneAlpha(obj.group);

        if (obj.type === "sphere") {
          const rPt = rotatePoint(obj.pos, state.rotX, state.rotY);
          const proj = projectPoint(rPt, cx, cy, state.fov, responsiveScale);
          const depthFactor = Math.max(0.28, Math.min(1, 0.72 - rPt[2] * 0.22));
          drawList.push({
            z: rPt[2],
            draw: () => {
              const rad = Math.max(2, obj.r * proj.p * (responsiveScale / 135));
              const toneKey = focused ? (obj.tone || "stone") : "muted";
              const pal = PALETTE[toneKey] || PALETTE.stone;

              ctx.save();
              ctx.globalAlpha = focusAlpha * depthFactor * (obj.opacity ?? 1);

              const grad = ctx.createRadialGradient(
                proj.x - rad * 0.32,
                proj.y - rad * 0.32,
                rad * 0.1,
                proj.x,
                proj.y,
                rad
              );
              grad.addColorStop(0, pal.hi);
              grad.addColorStop(0.65, pal.mid);
              grad.addColorStop(1, pal.lo);

              ctx.beginPath();
              ctx.arc(proj.x, proj.y, rad, 0, Math.PI * 2);
              ctx.fillStyle = grad;
              ctx.fill();
              ctx.lineWidth = focused ? 1.1 : 0.75;
              ctx.strokeStyle = pal.stroke;
              ctx.stroke();

              if (obj.label && focused) {
                ctx.font = `600 ${Math.max(9, Math.round(10 * proj.p))}px 'JetBrains Mono', monospace`;
                ctx.fillStyle = toneKey === "dark" || toneKey === "charcoal" ? "#FFFFFF" : "#111111";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(obj.label, proj.x, proj.y + 0.5);
              }
              ctx.restore();
            },
          });
        } else if (obj.type === "ovoid") {
          const rPt = rotatePoint(obj.pos, state.rotX, state.rotY);
          const proj = projectPoint(rPt, cx, cy, state.fov, responsiveScale);
          const depthFactor = Math.max(0.32, Math.min(1, 0.74 - rPt[2] * 0.2));
          const tipEnd = [
            obj.pos[0] + (obj.axis ? obj.axis[0] : 1) * 0.25,
            obj.pos[1] + (obj.axis ? obj.axis[1] : 0) * 0.25,
            obj.pos[2] + (obj.axis ? obj.axis[2] : 0) * 0.25,
          ];
          const rTip = rotatePoint(tipEnd, state.rotX, state.rotY);
          const pTip = projectPoint(rTip, cx, cy, state.fov, responsiveScale);
          const angle = Math.atan2(pTip.y - proj.y, pTip.x - proj.x);
          // Foreshorten major axis cleanly as ovoid points along Z
          const dx2d = pTip.x - proj.x;
          const dy2d = pTip.y - proj.y;
          const projLen = Math.hypot(dx2d, dy2d);
          const fullLen = Math.max(0.001, 0.25 * responsiveScale * proj.p);
          const foreshorten = Math.min(1, projLen / fullLen);

          drawList.push({
            z: rPt[2],
            draw: () => {
              const minor = Math.max(4, obj.r * proj.p * (responsiveScale / 135));
              const aspect = obj.aspect ?? 1.36;
              const major = minor * (1 + (aspect - 1) * foreshorten);
              const toneKey = focused ? (obj.tone || "alabaster") : "muted";
              const pal = PALETTE[toneKey] || PALETTE.alabaster;

              ctx.save();
              ctx.globalAlpha = focusAlpha * depthFactor * (obj.opacity ?? 1);
              ctx.translate(proj.x, proj.y);
              ctx.rotate(angle);

              // Subtle contact shadow underneath/behind touching cells
              if (obj.shadow) {
                ctx.beginPath();
                ctx.ellipse(2, 3, major * 1.04, minor * 1.04, 0, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(17, 17, 17, 0.08)";
                ctx.fill();
              }

              const grad = ctx.createRadialGradient(
                -major * 0.28,
                -minor * 0.34,
                minor * 0.12,
                0,
                0,
                major
              );
              grad.addColorStop(0, pal.hi);
              grad.addColorStop(0.62, pal.mid);
              grad.addColorStop(1, pal.lo);

              ctx.beginPath();
              ctx.ellipse(0, 0, major, minor, 0, 0, Math.PI * 2);
              ctx.fillStyle = grad;
              ctx.fill();
              ctx.lineWidth = focused ? 1.3 : 0.85;
              ctx.strokeStyle = pal.stroke;
              ctx.stroke();

              // Equatorial division septum / constriction band
              if (obj.septum) {
                ctx.beginPath();
                ctx.ellipse(0, 0, Math.max(1.6, minor * 0.17), minor * 0.94, 0, -Math.PI * 0.45, Math.PI * 0.45);
                ctx.strokeStyle = "rgba(64, 64, 68, 0.56)";
                ctx.lineWidth = 1.25;
                ctx.stroke();
              }

              ctx.restore();
            },
          });
        } else if (obj.type === "segment" || obj.type === "curve") {
          const pts = obj.type === "segment" ? [obj.a, obj.b] : obj.points;
          for (let i = 0; i < pts.length - 1; i += 1) {
            const ra = rotatePoint(pts[i], state.rotX, state.rotY);
            const rb = rotatePoint(pts[i + 1], state.rotX, state.rotY);
            const midZ = (ra[2] + rb[2]) / 2;
            const pa = projectPoint(ra, cx, cy, state.fov, responsiveScale);
            const pb = projectPoint(rb, cx, cy, state.fov, responsiveScale);
            const depthFactor = Math.max(0.25, Math.min(1, 0.74 - midZ * 0.22));

            drawList.push({
              z: midZ,
              draw: () => {
                ctx.save();
                ctx.globalAlpha = focusAlpha * depthFactor;
                ctx.beginPath();
                ctx.moveTo(pa.x, pa.y);
                ctx.lineTo(pb.x, pb.y);
                ctx.lineCap = "round";
                ctx.lineWidth = (obj.width || 2.2) * ((pa.p + pb.p) / 2);
                ctx.strokeStyle = focused ? (obj.color || "#111111") : "#C9C3B8";
                if (obj.dashed) ctx.setLineDash([4, 4]);
                ctx.stroke();
                ctx.restore();
              },
            });
          }
        }
      }

      // Painter's algorithm: furthest back (highest z) drawn first
      drawList.sort((a, b) => b.z - a.z);
      for (const item of drawList) {
        item.draw();
      }
    }

    function renderFrame(now) {
      if (state.destroyed) return;
      drawScene(now);
      state.rafId = requestAnimationFrame(renderFrame);
    }

    function onPointerDown(e) {
      state.isDragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.vx = 0;
      state.vy = 0;
      canvas.setPointerCapture?.(e.pointerId);
    }

    function onPointerMove(e) {
      if (!state.isDragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;

      const deltaY = dx * 0.0085;
      const deltaX = dy * 0.0085;
      state.rotY += deltaY;
      state.rotX += deltaX;
      state.vy = deltaY;
      state.vx = deltaX;
    }

    function onPointerUp(e) {
      state.isDragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    }

    canvas.style.touchAction = "none";
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    state.rafId = requestAnimationFrame(renderFrame);

    return {
      setObjects(objs) {
        state.objects = objs || [];
        drawScene(performance.now());
      },
      setFocusGroup(groupName) {
        state.focusGroup = groupName || "all";
      },
      setAutoRotate(enabled) {
        state.autoRotate = Boolean(enabled);
      },
      destroy() {
        state.destroyed = true;
        if (state.rafId) cancelAnimationFrame(state.rafId);
        ro.disconnect();
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointercancel", onPointerUp);
      },
    };
  }

  window.Mini3D = { createScene };
})();
