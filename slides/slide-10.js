/* ==========================================================================
   Slide 10: The Genetic Blueprint — Clear Interactive nis Operon
   ========================================================================== */

window.registerSlide({
  id: 10,
  act: "Act II — Inside the Cellular Factory",
  title: "The Genetic Blueprint — The nis Operon",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.75rem, 1.5vh, 1.15rem);">
      <header class="slide-header reveal" style="flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div>
          <span class="eyebrow">Act II · Genetic Architecture</span>
          <h1 class="slide-title">The Genetic Blueprint — The <em>nis</em> Operon</h1>
          <p class="slide-subtitle">
            A ~14 kb locus (<code>nisABTCIPRKFEG</code>) organized into four coordinated teams under three promoters.
          </p>
        </div>

        <span class="opener-pill" style="background: var(--bg-surface); border-color: var(--border-strong); font-weight: 600;">
          Hover or Click Any Team
        </span>
      </header>

      <!-- Genetic Architecture Track -->
      <section class="card no-hover reveal reveal-d1" style="padding: 0.9rem 1.2rem 0.8rem;" aria-label="Interactive nis operon genetic track">
        <svg
          id="s10-operon-svg"
          viewBox="0 0 1120 184"
          width="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Double-strand DNA locus map of nisABTCIPRKFEG showing promoters PnisA, PnisR, and PnisF and the four functional gene teams"
        >
          <!-- Overhead Bridge linking Shield nisI to ABC Pump nisFEG -->
          <path d="M491 58 C491 12, 964 12, 964 58" stroke="#C9C3B8" stroke-width="1.2" stroke-dasharray="3 3" />
          <rect x="478" y="8" width="110" height="16" rx="8" fill="#FAF8F5" stroke="#E5E0D8" stroke-width="1" />
          <text x="533" y="19" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.8" font-weight="600">TEAM 04 LINKED</text>

          <!-- Double-Strand DNA Backbone -->
          <line x1="16" y1="86" x2="1104" y2="86" stroke="#D8D2C8" stroke-width="1.8" />
          <line x1="16" y1="92" x2="1104" y2="92" stroke="#D8D2C8" stroke-width="1.8" />

          <!-- Three Verified Promoters -->
          <!-- P_nisA (Inducible) -->
          <g id="s10-prom-A">
            <path d="M36 86 V44 H62" stroke="#111111" stroke-width="1.6" stroke-linecap="round" />
            <path d="M57 40 L63 44 L57 48" stroke="#111111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            <rect x="26" y="21" width="110" height="17" rx="8.5" fill="#111111" />
            <text x="81" y="32.5" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">PnisA · Inducible</text>
          </g>

          <!-- P_nisR (Basal) -->
          <g id="s10-prom-R">
            <path d="M642 86 V44 H664" stroke="#57575A" stroke-width="1.5" stroke-linecap="round" />
            <path d="M659 40 L665 44 L659 48" stroke="#57575A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <rect x="634" y="23" width="90" height="17" rx="8.5" fill="#F2EFE9" stroke="#C9C3B8" stroke-width="1" />
            <text x="679" y="34.5" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">PnisR · Basal</text>
          </g>

          <!-- P_nisF (Inducible) -->
          <g id="s10-prom-F">
            <path d="M824 86 V44 H846" stroke="#111111" stroke-width="1.6" stroke-linecap="round" />
            <path d="M841 40 L847 44 L841 48" stroke="#111111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            <rect x="816" y="23" width="110" height="17" rx="8.5" fill="#111111" />
            <text x="871" y="34.5" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">PnisF · Inducible</text>
          </g>

          <!-- Live Animated Transcription Indicator Along Active Track -->
          <g id="s10-tx-runner" aria-hidden="true">
            <line id="s10-tx-rail" x1="64" y1="54" x2="140" y2="54" stroke="#111111" stroke-width="2" stroke-dasharray="5 4" />
            <g id="s10-tx-arrow" transform="translate(80, 54)">
              <circle cx="0" cy="0" r="4.5" fill="#111111" />
              <path d="M-2 -3.2 L3 0 L-2 3.2" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
            </g>
          </g>

          <!-- TEAM 01: BLUEPRINT (nisA) -->
          <g class="s10-gene-group" data-team="blueprint" style="cursor: pointer; transition: opacity 220ms ease;">
            <rect class="s10-pill" x="64" y="67" width="76" height="44" rx="11" fill="#111111" stroke="#111111" stroke-width="1.6" />
            <text class="s10-gene-name" x="102" y="88" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="700">nisA</text>
            <text class="s10-gene-role" x="102" y="103" text-anchor="middle" fill="#D8D2C8" font-family="'JetBrains Mono', monospace" font-size="7.5">Precursor</text>
            <path d="M64 128 V136 H140 V128" stroke="#111111" stroke-width="1.3" />
            <text class="s10-bracket-label" x="102" y="152" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700">01 · BLUEPRINT</text>
          </g>

          <!-- TEAM 02: BUILD & EXPORT (nisB, nisT, nisC, nisP) -->
          <g class="s10-gene-group" data-team="assembly" style="cursor: pointer; transition: opacity 220ms ease;">
            <rect class="s10-pill" x="150" y="67" width="98" height="44" rx="11" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
            <text class="s10-gene-name" x="199" y="88" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisB</text>
            <text class="s10-gene-role" x="199" y="103" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Dehydratase</text>

            <rect class="s10-pill" x="256" y="67" width="84" height="44" rx="11" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
            <text class="s10-gene-name" x="298" y="88" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisT</text>
            <text class="s10-gene-role" x="298" y="103" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Exporter</text>

            <rect class="s10-pill" x="348" y="67" width="88" height="44" rx="11" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
            <text class="s10-gene-name" x="392" y="88" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisC</text>
            <text class="s10-gene-role" x="392" y="103" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Cyclase</text>

            <rect class="s10-pill" x="542" y="67" width="84" height="44" rx="11" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
            <text class="s10-gene-name" x="584" y="88" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisP</text>
            <text class="s10-gene-role" x="584" y="103" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Protease</text>

            <path d="M150 128 V136 H436 V128" stroke="#8E8E93" stroke-width="1.2" />
            <text class="s10-bracket-label" x="293" y="152" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="600">02 · BUILD &amp; EXPORT (B, T, C)</text>
            <text class="s10-bracket-label" x="584" y="152" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">ACTIVATE (P)</text>
          </g>

          <!-- TEAM 04 PART A: SURFACE SHIELD (nisI) -->
          <g class="s10-gene-group" data-team="defense" style="cursor: pointer; transition: opacity 220ms ease;">
            <rect class="s10-pill" x="448" y="67" width="86" height="44" rx="11" fill="#ECE6DC" stroke="#8E8E93" stroke-width="1.4" />
            <text class="s10-gene-name" x="491" y="88" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisI</text>
            <text class="s10-gene-role" x="491" y="103" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Shield</text>
            <text class="s10-bracket-label" x="491" y="152" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="8.5">04 · SHIELD</text>
          </g>

          <!-- TEAM 03: QUORUM SENSOR (nisR, nisK) -->
          <g class="s10-gene-group" data-team="sensor" style="cursor: pointer; transition: opacity 220ms ease;">
            <rect class="s10-pill" x="642" y="67" width="80" height="44" rx="11" fill="#636368" stroke="#636368" stroke-width="1.4" />
            <text class="s10-gene-name" x="682" y="88" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisR</text>
            <text class="s10-gene-role" x="682" y="103" text-anchor="middle" fill="#E5E0D8" font-family="'JetBrains Mono', monospace" font-size="7.5">Regulator</text>

            <rect class="s10-pill" x="730" y="67" width="80" height="44" rx="11" fill="#636368" stroke="#636368" stroke-width="1.4" />
            <text class="s10-gene-name" x="770" y="88" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisK</text>
            <text class="s10-gene-role" x="770" y="103" text-anchor="middle" fill="#E5E0D8" font-family="'JetBrains Mono', monospace" font-size="7.5">Kinase</text>

            <path d="M642 128 V136 H810 V128" stroke="#57575A" stroke-width="1.2" />
            <text class="s10-bracket-label" x="726" y="152" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="600">03 · QUORUM SENSOR</text>
          </g>

          <!-- TEAM 04 PART B: ABC EFFLUX PUMP (nisF, nisE, nisG) -->
          <g class="s10-gene-group" data-team="defense" style="cursor: pointer; transition: opacity 220ms ease;">
            <rect class="s10-pill" x="826" y="67" width="86" height="44" rx="11" fill="#ECE6DC" stroke="#8E8E93" stroke-width="1.4" />
            <text class="s10-gene-name" x="869" y="88" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisF</text>
            <text class="s10-gene-role" x="869" y="103" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">ATPase</text>

            <rect class="s10-pill" x="920" y="67" width="86" height="44" rx="11" fill="#ECE6DC" stroke="#8E8E93" stroke-width="1.4" />
            <text class="s10-gene-name" x="963" y="88" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisE</text>
            <text class="s10-gene-role" x="963" y="103" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Permease</text>

            <rect class="s10-pill" x="1014" y="67" width="86" height="44" rx="11" fill="#ECE6DC" stroke="#8E8E93" stroke-width="1.4" />
            <text class="s10-gene-name" x="1057" y="88" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700">nisG</text>
            <text class="s10-gene-role" x="1057" y="103" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Efflux</text>

            <path d="M826 128 V136 H1100 V128" stroke="#8E8E93" stroke-width="1.2" />
            <text class="s10-bracket-label" x="963" y="152" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="600">04 · SELF-DEFENSE PUMP (F, E, G)</text>
          </g>
        </svg>
      </section>

      <!-- 4 Team Selector Tabs -->
      <section class="grid-4 reveal reveal-d2" style="gap: 0.75rem;" aria-label="Four functional teams of the nis operon">
        <button type="button" class="card s10-team-card" data-team="blueprint" style="padding: 0.72rem 0.95rem; text-align: left; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
          <div>
            <span class="stat-tag" style="display: block;">01 · Blueprint</span>
            <strong style="font-size: 0.94rem; color: var(--ink-primary);">Core Peptide</strong>
          </div>
          <span class="opener-pill">nisA</span>
        </button>

        <button type="button" class="card s10-team-card" data-team="assembly" style="padding: 0.72rem 0.9rem; text-align: left; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 0.45rem;">
          <div>
            <span class="stat-tag" style="display: block; white-space: nowrap;">02 · Assembly</span>
            <strong style="font-size: 0.94rem; color: var(--ink-primary);">Modify &amp; Ship</strong>
          </div>
          <span class="opener-pill" style="white-space: nowrap;">nisB–P</span>
        </button>

        <button type="button" class="card s10-team-card" data-team="sensor" style="padding: 0.72rem 0.95rem; text-align: left; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
          <div>
            <span class="stat-tag" style="display: block;">03 · Quorum Sensor</span>
            <strong style="font-size: 0.94rem; color: var(--ink-primary);">Volume Knob</strong>
          </div>
          <span class="opener-pill">nisR, K</span>
        </button>

        <button type="button" class="card s10-team-card" data-team="defense" style="padding: 0.72rem 0.95rem; text-align: left; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
          <div>
            <span class="stat-tag" style="display: block;">04 · Self-Defense</span>
            <strong style="font-size: 0.94rem; color: var(--ink-primary);">Host Immunity</strong>
          </div>
          <span class="opener-pill">nisI, F, E, G</span>
        </button>
      </section>

      <!-- Rich Uncluttered Functional Story Card (3 Scannable Columns) -->
      <article class="card no-hover reveal reveal-d3" style="padding: 0.95rem 1.25rem; background: var(--bg-surface); border-left: 3.5px solid #111111; display: flex; flex-direction: column; gap: 0.65rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; border-bottom: 1px solid var(--border-hairline); padding-bottom: 0.45rem;">
          <span id="s10-detail-kicker" class="eyebrow" style="color: #111111;">01 · Blueprint (nisA)</span>
          <span id="s10-detail-pill" class="opener-pill" style="background: var(--bg-subtle); color: #111111; font-weight: 600;">Promoter: PnisA (Inducible)</span>
        </div>

        <div id="s10-story-grid" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; transition: opacity 160ms ease;">
          <div>
            <span class="meta-label" style="display: block; margin-bottom: 0.2rem;">What It Encodes</span>
            <p id="s10-story-encodes" style="font-size: 0.84rem; color: var(--ink-primary); line-height: 1.44;"></p>
          </div>
          <div style="border-left: 1px solid var(--border-hairline); padding-left: 1rem;">
            <span class="meta-label" style="display: block; margin-bottom: 0.2rem;">Factory Analogy</span>
            <p id="s10-story-analogy" style="font-size: 0.84rem; color: var(--ink-secondary); line-height: 1.44;"></p>
          </div>
          <div style="border-left: 1px solid var(--border-hairline); padding-left: 1rem;">
            <span class="meta-label" style="display: block; margin-bottom: 0.2rem;">Why It Matters for Production</span>
            <p id="s10-story-prod" style="font-size: 0.84rem; color: var(--ink-secondary); line-height: 1.44;"></p>
          </div>
        </div>
      </article>

      <p class="slide-source reveal reveal-d4">
        Sources: Kuipers et al. (1995) J. Biol. Chem.; de Ruyter et al. (1996) J. Bacteriol. (PnisA, PnisR, PnisF promoters); Lubelski et al. (2008).
      </p>
    </div>
  `,
  onMount: (container) => {
    const DETAILS = {
      blueprint: {
        kicker: "01 · Blueprint · Core Structural Gene (nisA)",
        pill: "Promoter: PnisA (Inducible)",
        encodes: "A 57-amino-acid pre-nisin peptide combining an inert 23-AA N-terminal leader tag with the 34-AA mature lantibiotic core.",
        analogy: "The product CAD blueprint shipped with a built-in safety pin—harmless on the assembly floor until final release.",
        prod: "High nisA transcription sets maximum peptide flux, while the 23-AA leader protects the host cytoplasm from self-killing.",
        txRange: [64, 140],
      },
      assembly: {
        kicker: "02 · Build, Export & Cleave (nisB, nisT, nisC, nisP)",
        pill: "Driven by PnisA Polycistron",
        encodes: "NisB dehydrates Ser/Thr; NisC cyclizes 5 thioether rings; ABC exporter NisT secretes pre-nisin; surface protease NisP snips the leader.",
        analogy: "The automated welding line, shipping dock, and final unpacker that arms the peptide only after leaving the factory.",
        prod: "Co-expressing NisBTC with NisA is mandatory in recombinant hosts (like E. coli); without them, rings never fold or secrete.",
        txRange: [150, 626],
      },
      sensor: {
        kicker: "03 · Quorum Sensor Switch (nisR, nisK)",
        pill: "Promoter: PnisR (Basal)",
        encodes: "Membrane sensor kinase NisK detects external Nisin and phosphorylates response regulator NisR to boost PnisA and PnisF.",
        analogy: "A plant thermostat & amplifier—once broth Nisin passes a threshold, production ramps up autocatalytically.",
        prod: "Powering industrial auto-induction (and the NICE expression system); explains why early cell density triggers steep late-log bursts.",
        txRange: [642, 810],
      },
      defense: {
        kicker: "04 · Producer Self-Defense (nisI, nisF, nisE, nisG)",
        pill: "Promoter: PnisF (Inducible)",
        encodes: "Lipoprotein NisI intercepts Nisin at the outer surface while the ATP-powered NisFEG ABC complex pumps inserted Nisin back out.",
        analogy: "A surface bodyguard plus an automated bilge pump keeping lethal product off the producer’s own cytoplasmic membrane.",
        prod: "Sets the biological immunity ceiling—once broth Nisin saturates NisI/NisFEG, product inhibition stalls fermentation (solved by ISPR).",
        txRange: [826, 1100],
      },
    };

    const groups = Array.from(container.querySelectorAll(".s10-gene-group"));
    const cards = Array.from(container.querySelectorAll(".s10-team-card"));
    const kickerEl = container.querySelector("#s10-detail-kicker");
    const pillEl = container.querySelector("#s10-detail-pill");
    const encodesEl = container.querySelector("#s10-story-encodes");
    const analogyEl = container.querySelector("#s10-story-analogy");
    const prodEl = container.querySelector("#s10-story-prod");
    const txRail = container.querySelector("#s10-tx-rail");
    const txArrow = container.querySelector("#s10-tx-arrow");

    let activeRange = DETAILS.blueprint.txRange;
    let currentTeam = "blueprint";
    let rafId = null;
    const startMs = performance.now();

    function basePillStyle(team) {
      if (team === "blueprint") return { fill: "#111111", stroke: "#111111", name: "#FFFFFF", role: "#D8D2C8" };
      if (team === "sensor") return { fill: "#636368", stroke: "#636368", name: "#FFFFFF", role: "#E5E0D8" };
      if (team === "defense") return { fill: "#ECE6DC", stroke: "#8E8E93", name: "#111111", role: "#57575A" };
      return { fill: "#FFFFFF", stroke: "#111111", name: "#111111", role: "#57575A" };
    }

    function selectTeam(teamName) {
      const info = DETAILS[teamName] || DETAILS.blueprint;
      currentTeam = teamName;
      activeRange = info.txRange;

      if (kickerEl) kickerEl.textContent = info.kicker;
      if (pillEl) pillEl.textContent = info.pill;
      if (encodesEl) encodesEl.textContent = info.encodes;
      if (analogyEl) analogyEl.textContent = info.analogy;
      if (prodEl) prodEl.textContent = info.prod;

      if (txRail) {
        txRail.setAttribute("x1", String(activeRange[0]));
        txRail.setAttribute("x2", String(activeRange[1]));
      }

      cards.forEach((card) => {
        const active = card.dataset.team === teamName;
        card.style.borderColor = active ? "#111111" : "var(--border-hairline)";
        card.style.background = active ? "var(--bg-surface)" : "var(--bg-surface)";
        card.style.boxShadow = active ? "0 8px 22px rgba(17, 17, 17, 0.08)" : "var(--shadow-card)";
        card.style.transform = active ? "translateY(-2px)" : "";
        card.style.opacity = active ? "1" : "0.82";
      });

      groups.forEach((g) => {
        const team = g.dataset.team;
        const active = team === teamName;
        const base = basePillStyle(team);
        g.style.opacity = active ? "1" : "0.34";

        g.querySelectorAll(".s10-pill").forEach((rect) => {
          rect.setAttribute("fill", active ? "#111111" : base.fill);
          rect.setAttribute("stroke", active ? "#111111" : base.stroke);
        });
        g.querySelectorAll(".s10-gene-name").forEach((txt) => {
          txt.setAttribute("fill", active ? "#FFFFFF" : base.name);
        });
        g.querySelectorAll(".s10-gene-role").forEach((txt) => {
          txt.setAttribute("fill", active ? "#D8D2C8" : base.role);
        });
        g.querySelectorAll(".s10-bracket-label").forEach((txt) => {
          txt.setAttribute("fill", active ? "#111111" : "#8E8E93");
          txt.setAttribute("font-weight", active ? "700" : "400");
        });
      });
    }

    function animateTx(now) {
      const t = ((now - startMs) / 2100) % 1;
      const x = activeRange[0] + t * (activeRange[1] - activeRange[0]);
      if (txArrow) {
        txArrow.setAttribute("transform", `translate(${x.toFixed(1)}, 54)`);
      }
      rafId = requestAnimationFrame(animateTx);
    }

    const listeners = [];
    [...cards, ...groups].forEach((el) => {
      const fn = () => selectTeam(el.dataset.team);
      el.addEventListener("click", fn);
      el.addEventListener("mouseenter", fn);
      listeners.push({ el, fn });
    });

    selectTeam(currentTeam);
    rafId = requestAnimationFrame(animateTx);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      listeners.forEach(({ el, fn }) => {
        el.removeEventListener("click", fn);
        el.removeEventListener("mouseenter", fn);
      });
    };
  },
});
