/* ==========================================================================
   Slide 14: Interactive Lab — Build Your Nisin Plant (Bioprocess Playground)
   ========================================================================== */

window.registerSlide({
  id: 14,
  act: "Act III — Interactive Bioprocess Engineering",
  title: "Interactive Lab — Build Your Nisin Plant",
  speaker: "Both",
  render: () => `
    <div id="s14-root" class="sim-shell">
      <!-- Compact Header with Presenter Controls -->
      <header class="sim-header">
        <div>
          <span class="eyebrow">Act III · Live Bioprocess Simulator</span>
          <h1 class="slide-title" style="font-size: clamp(1.6rem, 2.3vw, 2.05rem); line-height: 1.1; margin-top: 0.18rem;">
            Build Your Nisin Plant
          </h1>
        </div>
        <div class="sim-header-actions">
          <button id="s14-undo-btn" class="sim-reset-btn" type="button" title="Undo last change" disabled>
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M4.5 5H10.2A2.8 2.8 0 0 1 13 7.8A2.8 2.8 0 0 1 10.2 10.6H6.5M4.5 5L6.8 2.7M4.5 5L6.8 7.3" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Undo
          </button>
          <button id="s14-demo-btn" class="sim-reset-btn sim-demo-btn" type="button" title="Load optimal 5-unit plant for live parameter tuning">
            Quick Demo
          </button>
          <button id="s14-reset-btn" class="sim-reset-btn" type="button" title="Reset simulator state">
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M11.6 7A4.6 4.6 0 1 1 10.25 3.74M11.6 2.2V4.6H9.2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            Reset Plant
          </button>
        </div>
      </header>

      <!-- Zone 1: Top Live Telemetry Bar -->
      <section class="sim-telemetry" aria-label="Live plant telemetry">
        <div id="s14-card-titer" class="sim-kpi">
          <span class="sim-kpi-label">Broth Titer</span>
          <span id="s14-kpi-titer" class="sim-kpi-val">0 IU/mL</span>
        </div>
        <div id="s14-card-state" class="sim-kpi">
          <span class="sim-kpi-label">Bioreactor State</span>
          <span id="s14-kpi-state" class="sim-kpi-val">Offline</span>
        </div>
        <div id="s14-card-econ" class="sim-kpi">
          <span class="sim-kpi-label">Unit Economics</span>
          <span id="s14-kpi-econ" class="sim-kpi-val">—</span>
        </div>
        <div id="s14-card-output" class="sim-kpi">
          <span class="sim-kpi-label">Product Output</span>
          <span id="s14-kpi-output" class="sim-kpi-val">None</span>
        </div>
      </section>

      <!-- Zones 2, 3, 4: 3-Column Engineering Workspace -->
      <div class="sim-workspace">
        <!-- Zone 2: Left Dock (2x2 Strains + 4x2 Unit Operations) -->
        <aside class="sim-panel" aria-label="Strain and equipment toolbox">
          <div class="sim-panel-head">
            <span class="sim-panel-title">Toolbox</span>
            <span class="sim-panel-hint">Hover for specs · Drag or click</span>
            <span class="sim-mobile-tap-hint" style="display: none;">Tap any unit to install</span>
          </div>
          <div class="sim-dock-body">
            <div>
              <div class="sim-section-label">
                <span>Step A · Producer Host</span>
                <span id="s14-strain-status">Required</span>
              </div>
              <div id="s14-strain-grid" class="sim-strain-grid"></div>
            </div>

            <div id="s14-equip-section" class="sim-equip-section is-locked">
              <div class="sim-section-label">
                <span>Step B · Unit Operations</span>
                <span id="s14-equip-hint">Locked</span>
              </div>
              <div id="s14-equip-subhint" style="font-family: var(--font-mono); font-size: 0.6rem; color: var(--ink-muted); margin-bottom: 0.22rem;">
                Select a valid producer strain first
              </div>
              <div id="s14-equip-grid" class="sim-equip-grid"></div>
            </div>
          </div>
        </aside>

        <!-- Zone 3: Center Canvas (3x2 P&ID Blueprint + Guided Coach Bar) -->
        <section class="sim-panel" aria-label="Process flowsheet canvas">
          <div class="sim-panel-head">
            <span class="sim-panel-title">Process Flowsheet</span>
            <span id="s14-flow-progress" class="sim-panel-hint">0 / 5 Units Installed</span>
          </div>
          <div id="s14-canvas-body" class="sim-canvas-body">
            <!-- Guided Live Coach Bar -->
            <div class="sim-coach-bar" aria-live="polite">
              <span class="sim-coach-dot" aria-hidden="true"></span>
              <span id="s14-coach-text">Step 1 · Choose a GRAS producer host on the left</span>
            </div>

            <div id="s14-flow-wrap" class="sim-flow-wrap">
              <svg id="s14-pipes-svg" class="sim-pipes-svg" aria-hidden="true">
                <defs>
                  <marker id="arrow-muted" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#C9C3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                  </marker>
                  <marker id="arrow-ok" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#1E6F50" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </marker>
                  <marker id="arrow-warn" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#B45309" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </marker>
                  <marker id="arrow-err" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#B91C1C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </marker>
                </defs>
                <path id="s14-pipe-1-2" class="sim-pipe-path" d="" />
                <path id="s14-pipe-2-3" class="sim-pipe-path" d="" />
                <path id="s14-pipe-3-4" class="sim-pipe-path" d="" />
                <path id="s14-pipe-4-5" class="sim-pipe-path" d="" />
                <path id="s14-pipe-5-6" class="sim-pipe-path" d="" />
              </svg>

              <!-- Top Row: Upstream -->
              <div class="sim-row-group">
                <span class="sim-row-label">Upstream Fermentation</span>
                <div class="sim-flow-row">
                  <div class="sim-slot" data-slot="1" id="s14-slot-1"></div>
                  <div class="sim-slot" data-slot="2" id="s14-slot-2"></div>
                  <div class="sim-slot" data-slot="3" id="s14-slot-3"></div>
                </div>
              </div>

              <!-- Bottom Row: Downstream + Final Spec -->
              <div class="sim-row-group">
                <span class="sim-row-label" style="text-align: right;">Downstream Recovery &amp; Final Spec</span>
                <div class="sim-flow-row">
                  <div class="sim-slot" data-slot="4" id="s14-slot-4"></div>
                  <div class="sim-slot" data-slot="5" id="s14-slot-5"></div>
                  <div class="sim-slot sim-slot-spec" id="s14-slot-6"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Zone 4: Right Panel (2-Tab Diagnostics & Live Tuner) -->
        <aside class="sim-panel" aria-label="System diagnostics and live parameter tuner">
          <div class="sim-panel-head" style="padding: 0.55rem 0.75rem;">
            <div class="sim-tab-bar" role="tablist" aria-label="Right panel views">
              <button id="s14-tab-diag" class="sim-tab-btn is-active" type="button" role="tab" aria-selected="true">
                Diagnostics
                <span id="s14-diag-badge" class="sim-tab-badge is-hidden">0</span>
              </button>
              <button id="s14-tab-tuner" class="sim-tab-btn" type="button" role="tab" aria-selected="false">
                Live Tuner
              </button>
            </div>
            <span id="s14-diag-count" class="sim-panel-hint">Awaiting Host</span>
          </div>

          <!-- Tab 1: Diagnostics + Pinned Checklist -->
          <div id="s14-pane-diag" class="sim-tab-pane">
            <div id="s14-diag-body" class="sim-diag-body"></div>
            <div id="s14-checklist" class="sim-checklist" aria-label="Engineering bottleneck checklist"></div>
          </div>

          <!-- Tab 2: Live Tuner + 24h Kinetics SVG Chart -->
          <div id="s14-pane-tuner" class="sim-tab-pane is-hidden">
            <div class="sim-tuner-body">
              <div>
                <div id="s14-unit-switcher" class="sim-unit-switcher"></div>
              </div>
              <div id="s14-tuner-controls" class="sim-tuner-card"></div>
              <div id="s14-kinetics-card" class="sim-kinetics-card"></div>
            </div>
          </div>
        </aside>
      </div>

      <!-- Smart Floating Hover Popover -->
      <div id="s14-popover" class="sim-popover is-hidden" role="tooltip">
        <div class="sim-popover-head">
          <span id="s14-pop-cat" class="sim-popover-cat">Unit Operation</span>
        </div>
        <h4 id="s14-pop-title" class="sim-popover-title">Title</h4>
        <p id="s14-pop-desc" class="sim-popover-desc">Description</p>
        <div id="s14-pop-spec" class="sim-popover-spec">Specs</div>
      </div>
    </div>
  `,

  onMount: (container) => {
    const STRAINS = [
      {
        id: "llactis",
        shortName: "L. lactis",
        fullName: "Lactococcus lactis subsp. lactis",
        category: "Host Strain",
        approved: true,
        badge: "GRAS Approved",
        desc: "Food-grade homolactic LAB carrying the native nisABTCIPRKFEG operon and NisI/NisFEG self-immunity.",
        spec: "Aerotolerant · Optimal pH 5.8 · 30°C",
        title: "Host Verified: L. lactis subsp. lactis",
        msg: "GRAS approved. Native nisABTCIPRKFEG operon active with NisI/NisFEG self-immunity. Ready for reactor scale-up.",
        svg: `
          <svg viewBox="0 0 64 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="14" cy="18" rx="5.5" ry="4.5" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <ellipse cx="24" cy="18" rx="5.5" ry="4.5" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <ellipse cx="36" cy="13" rx="5" ry="4.2" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
            <ellipse cx="45" cy="12" rx="5" ry="4.2" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
            <ellipse cx="53" cy="15" rx="4.8" ry="4" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
          </svg>
        `,
      },
      {
        id: "ecoli",
        shortName: "E. coli BL21",
        fullName: "Escherichia coli BL21",
        category: "Host Strain",
        approved: false,
        badge: "Host Rejected",
        desc: "Gram-negative workhorse with an outer LPS membrane and no native NisB/NisC ring-sculpting enzymes.",
        spec: "Gram-Negative · Recombinant Expression Host",
        title: "Non-GRAS & Missing Modification Machinery",
        msg: "Produces LPS endotoxins unsafe for food additive E234 and lacks native NisB/NisC ring-forming enzymes without heavy engineering.",
        svg: `
          <svg viewBox="0 0 64 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="9" width="26" height="14" rx="7" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <rect x="23" y="12" width="20" height="8" rx="4" fill="#FFFFFF" stroke="#8E8E93" stroke-width="1"/>
            <path d="M20 13C14 10 10 15 5 11M20 16C14 16 11 20 4 17M20 19C15 22 10 21 6 25" stroke="#111111" stroke-width="1.3" stroke-linecap="round"/>
          </svg>
        `,
      },
      {
        id: "bsubtilis",
        shortName: "B. subtilis",
        fullName: "Bacillus subtilis",
        category: "Host Strain",
        approved: false,
        badge: "Wrong Metabolite",
        desc: "Spore-forming Gram-positive bacterium used in industrial enzyme fermentation and subtilin synthesis.",
        spec: "Endospore-Former · Native Subtilin Producer",
        title: "Produces Subtilin — Not Nisin",
        msg: "Native strains synthesize subtilin rather than Nisin A/Z and are not approved under food additive code E234.",
        svg: `
          <svg viewBox="0 0 64 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="9" width="36" height="14" rx="7" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <ellipse cx="40" cy="16" rx="6.5" ry="4" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
            <ellipse cx="40" cy="16" rx="3" ry="1.8" fill="#E5E0D8"/>
          </svg>
        `,
      },
      {
        id: "lplantarum",
        shortName: "L. plantarum",
        fullName: "Lactobacillus plantarum",
        category: "Host Strain",
        approved: false,
        badge: "Missing Operon",
        desc: "Food-grade Lactic Acid Bacterium widely used in vegetable and sourdough fermentations.",
        spec: "GRAS LAB · Plantaricin Producer",
        title: "Lacks the nis Gene Cluster",
        msg: "Food-grade LAB, but produces plantaricins—lacks the nisABTCIPRKFEG cluster required for Nisin biosynthesis.",
        svg: `
          <svg viewBox="0 0 64 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="12" width="16" height="8" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
            <rect x="24" y="12" width="16" height="8" rx="4" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <rect x="42" y="12" width="16" height="8" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
          </svg>
        `,
      },
    ];

    const EQUIPMENT = [
      {
        id: "phstat",
        slot: 2,
        shortName: "pH-Stat & Cooling",
        fullName: "pH-Stat & Cooling Jacket",
        category: "Process Control",
        desc: "Automated NaOH/NH₄OH base dosing neutralizes lactic acid while the cooling loop removes metabolic heat.",
        spec: "Target Control: pH 5.8 · 30°C",
        svg: `
          <svg viewBox="0 0 72 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="24" y="10" width="24" height="28" rx="4" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <rect x="27" y="13" width="18" height="22" rx="2" fill="#FFFFFF" stroke="#8E8E93" stroke-width="1"/>
            <path class="anim-pulse-loop" d="M20 15H24M20 21H24M20 27H24M48 15H52M48 21H52M48 27H52M20 15V27M52 15V27" stroke="#111111" stroke-width="1.4" stroke-linecap="round"/>
            <line x1="36" y1="4" x2="36" y2="27" stroke="#111111" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="36" cy="28" r="2.2" fill="#111111"/>
            <rect x="6" y="21" width="10" height="17" rx="2" fill="#F2EFE9" stroke="#111111" stroke-width="1.4"/>
            <path class="anim-pulse-loop" d="M11 21V11H28" stroke="#57575A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `,
      },
      {
        id: "str",
        slot: 1,
        shortName: "Bioreactor (STR)",
        fullName: "Stirred-Tank Bioreactor (STR)",
        category: "Bioreaction",
        desc: "Primary anaerobic stainless fermentation vessel with gentle Rushton agitation for homogeneous broth mixing.",
        spec: "Anaerobic Batch Vessel · Stainless 316L",
        svg: `
          <svg viewBox="0 0 72 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="3" width="12" height="6" rx="1.5" fill="#111111"/>
            <path d="M20 12C20 10.3 21.3 9 23 9H49C50.7 9 52 10.3 52 12V36C52 40.4 44.8 44 36 44C27.2 44 20 40.4 20 36V12Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
            <path d="M21 19H51V35.5C51 39.2 44.3 42.5 36 42.5C27.7 42.5 21 39.2 21 35.5V19Z" fill="#F2EFE9"/>
            <line x1="23.5" y1="14" x2="23.5" y2="34" stroke="#8E8E93" stroke-width="1.3"/>
            <line x1="48.5" y1="14" x2="48.5" y2="34" stroke="#8E8E93" stroke-width="1.3"/>
            <line x1="36" y1="9" x2="36" y2="34" stroke="#111111" stroke-width="1.5"/>
            <g class="anim-impeller">
              <rect x="26.5" y="29" width="19" height="3.8" rx="1" fill="#111111"/>
            </g>
          </svg>
        `,
      },
      {
        id: "trap_o2",
        slot: null,
        trap: true,
        shortName: "High-Rate O₂",
        fullName: "High-Rate O₂ Sparger",
        category: "Gas Transfer",
        desc: "High-rate air compressor and sparger ring delivering elevated dissolved oxygen across the culture broth.",
        spec: "Vigorous O₂ Sparging · Aerobic Transfer",
        trapTitle: "Aeration Trap: Oxidative Stress & Foaming",
        trapMsg: "L. lactis is an aerotolerant anaerobe. High O₂ triggers H₂O₂ oxidative stress, excessive foaming, and lowers Nisin yield.",
        svg: `
          <svg viewBox="0 0 72 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="28" width="16" height="12" rx="2.5" fill="#F2EFE9" stroke="#111111" stroke-width="1.4"/>
            <circle cx="14" cy="34" r="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.3"/>
            <path d="M22 34H54" stroke="#111111" stroke-width="1.4" stroke-linecap="round"/>
            <ellipse cx="46" cy="34" rx="12" ry="3.5" fill="#F2EFE9" stroke="#111111" stroke-width="1.4"/>
            <circle cx="38" cy="24" r="2.2" fill="#F2EFE9" stroke="#111111" stroke-width="1.3"/>
            <circle cx="46" cy="18" r="2.8" fill="#F2EFE9" stroke="#111111" stroke-width="1.3"/>
            <circle cx="53" cy="23" r="2" fill="#F2EFE9" stroke="#111111" stroke-width="1.3"/>
            <circle cx="43" cy="10" r="2.2" stroke="#111111" stroke-width="1.2"/>
            <circle cx="51" cy="12" r="1.8" stroke="#111111" stroke-width="1.2"/>
          </svg>
        `,
      },
      {
        id: "recovery",
        slot: 4,
        shortName: "Acid + Foam/UF",
        fullName: "Acid Desorption + Foam / UF",
        category: "Primary Recovery",
        desc: "Acidification to pH 2.5 releases cell-bound Nisin; amphipathic foam fractionation & ultrafiltration concentrate broth 10×.",
        spec: "pH 2.5 Desorption · 10× UF Concentration",
        svg: `
          <svg viewBox="0 0 72 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 32H18M12 24V32" stroke="#111111" stroke-width="1.4" stroke-linecap="round"/>
            <rect x="20" y="7" width="16" height="34" rx="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
            <rect x="21" y="23" width="14" height="17" fill="#F2EFE9"/>
            <g class="anim-bubbles">
              <circle cx="25" cy="17" r="2" fill="#F2EFE9" stroke="#111111" stroke-width="1.2"/>
              <circle cx="31" cy="13" r="2.2" fill="#F2EFE9" stroke="#111111" stroke-width="1.2"/>
              <circle cx="28" cy="21" r="1.6" stroke="#57575A" stroke-width="1.2"/>
            </g>
            <path d="M36 14H46" stroke="#111111" stroke-width="1.4"/>
            <rect x="46" y="12" width="18" height="24" rx="2.5" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <line x1="50" y1="17" x2="60" y2="17" stroke="#111111" stroke-width="1.2"/>
            <line x1="50" y1="22" x2="60" y2="22" stroke="#111111" stroke-width="1.2"/>
            <line x1="50" y1="27" x2="60" y2="27" stroke="#111111" stroke-width="1.2"/>
            <line x1="50" y1="32" x2="60" y2="32" stroke="#111111" stroke-width="1.2"/>
          </svg>
        `,
      },
      {
        id: "fedbatch",
        slot: 3,
        shortName: "Whey Fed-Batch",
        fullName: "Whey / Milk Fed-Batch Tank",
        category: "Substrate Supply",
        desc: "Meters low-cost dairy whey permeate carbon & nitrogen smoothly to slash substrate cost and extend log-phase growth.",
        spec: "Dairy Agro-Substrate · Peristaltic Feed",
        svg: `
          <svg viewBox="0 0 72 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 8H36V26L24 38L12 26V8Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M13 17H35V25.5L24 36.5L13 25.5V17Z" fill="#F2EFE9"/>
            <path d="M24 38V42H56V26" stroke="#111111" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="48" cy="26" r="8" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <circle cx="48" cy="26" r="5.5" fill="#FFFFFF" stroke="#C9C3B8" stroke-width="1"/>
            <g class="anim-pump">
              <circle cx="48" cy="21.5" r="1.6" fill="#111111"/>
              <circle cx="44" cy="28.5" r="1.6" fill="#111111"/>
              <circle cx="52" cy="28.5" r="1.6" fill="#111111"/>
            </g>
          </svg>
        `,
      },
      {
        id: "trap_lysis",
        slot: null,
        trap: true,
        shortName: "Cell Lysis Mill",
        fullName: "Cell Lysis Bead Mill",
        category: "Cell Disruption",
        desc: "High-shear bead-mill homogenizer that ruptures bacterial cell walls to liberate intracellular contents.",
        spec: "Mechanical Disruption · Shear Rotor",
        trapTitle: "Secretion Trap: Proteolytic Destruction",
        trapMsg: "Nisin is actively exported outside L. lactis via NisT (Slide 11). Lysing cells releases intracellular proteases and host debris—destroying Nisin instead of increasing yield.",
        svg: `
          <svg viewBox="0 0 72 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="13" width="44" height="22" rx="4" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <line x1="8" y1="24" x2="64" y2="24" stroke="#111111" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="24" y1="16" x2="24" y2="32" stroke="#111111" stroke-width="1.6" stroke-linecap="round"/>
            <line x1="36" y1="16" x2="36" y2="32" stroke="#111111" stroke-width="1.6" stroke-linecap="round"/>
            <line x1="48" y1="16" x2="48" y2="32" stroke="#111111" stroke-width="1.6" stroke-linecap="round"/>
            <circle cx="19" cy="18" r="1.5" fill="#111111"/>
            <circle cx="30" cy="29" r="1.5" fill="#111111"/>
            <circle cx="42" cy="18" r="1.5" fill="#111111"/>
            <circle cx="53" cy="29" r="1.5" fill="#111111"/>
          </svg>
        `,
      },
      {
        id: "trap_hplc",
        slot: null,
        trap: true,
        shortName: "Prep HPLC",
        fullName: "Preparative HPLC Column",
        category: "Chromatography",
        desc: "High-pressure reversed-phase column achieving 99% pharmaceutical-grade peptide purity.",
        spec: "99% Purity · High-Pressure Polishing",
        trapTitle: "Over-Engineering Trap: ~20× Cost Explosion",
        trapMsg: "99% pharma-grade purity raises downstream OPEX ~20×. Food-grade E234 only requires a 2.5% standardized dry powder.",
        svg: `
          <svg viewBox="0 0 72 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="6" width="12" height="34" rx="2" fill="#F2EFE9" stroke="#111111" stroke-width="1.5"/>
            <line x1="14" y1="13" x2="26" y2="13" stroke="#111111" stroke-width="1.2"/>
            <line x1="14" y1="33" x2="26" y2="33" stroke="#111111" stroke-width="1.2"/>
            <rect x="34" y="10" width="30" height="24" rx="3" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
            <path d="M37 29H42L45 16L48 29H52L54 22L57 29H61" stroke="#111111" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `,
      },
      {
        id: "spray",
        slot: 5,
        shortName: "Spray Dryer",
        fullName: "Spray Dryer & NaCl Blending",
        category: "Final Formulation",
        desc: "Atomizes concentrated liquid into dry powder standardized with NaCl to 2.5% active Nisin for 24-month stability.",
        spec: "Standardized: 2.5% · 1,000,000 IU/g",
        svg: `
          <svg viewBox="0 0 72 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 8H44V24L35 37H27L18 24V8Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M24 31H38L35 37H27L24 31Z" fill="#F2EFE9"/>
            <path d="M31 4V11M28 11H34" stroke="#111111" stroke-width="1.5" stroke-linecap="round"/>
            <g class="anim-spray">
              <circle cx="27" cy="17" r="1.3" fill="#111111"/>
              <circle cx="31" cy="20" r="1.3" fill="#111111"/>
              <circle cx="35" cy="17" r="1.3" fill="#111111"/>
              <circle cx="29" cy="25" r="1.3" fill="#57575A"/>
              <circle cx="33" cy="25" r="1.3" fill="#57575A"/>
            </g>
            <rect x="49" y="16" width="14" height="14" rx="2" fill="#F2EFE9" stroke="#111111" stroke-width="1.4"/>
            <path d="M44 16H49M35 37H56V30" stroke="#111111" stroke-width="1.3" stroke-linecap="round"/>
            <rect x="26" y="39" width="10" height="5" rx="1.5" fill="#111111"/>
          </svg>
        `,
      },
    ];

    const SLOTS = [
      { id: 1, title: "Bioreaction" },
      { id: 2, title: "Process Control" },
      { id: 3, title: "Substrate Supply" },
      { id: 4, title: "Primary Recovery" },
      { id: 5, title: "Final Formulation" },
    ];

    const DEFAULT_PARAMS = {
      rpm: 150,
      ph: 5.8,
      temp: 30,
      substrate: "whey", // 'mrs' | 'whey' | 'molasses'
      feedMode: "fedbatch", // 'batch' | 'fedbatch'
      desorbPh: 2.5,
      inletTemp: 160,
    };

    let simState = null;
    let historyStack = [];
    let lastAnimatedTiter = 0;
    let titerAnimFrame = null;

    function createInitialState() {
      return {
        strainId: null,
        strainApproved: false,
        installed: new Set(),
        rejectedStrains: new Set(),
        activeTab: "diagnostics", // 'diagnostics' | 'tuner'
        selectedUnitId: null,
        justInstalledId: null,
        params: { ...DEFAULT_PARAMS },
        logs: [
          {
            id: "init",
            severity: "info",
            badge: "STEP 01 · READY",
            title: "Select a Producer Strain",
            msg: "Choose the microbial host in the Toolbox to unlock industrial unit operations.",
          },
        ],
      };
    }

    function snapshotState() {
      historyStack.push({
        strainId: simState.strainId,
        strainApproved: simState.strainApproved,
        installed: new Set(simState.installed),
        rejectedStrains: new Set(simState.rejectedStrains),
        activeTab: simState.activeTab,
        selectedUnitId: simState.selectedUnitId,
        params: { ...simState.params },
        logs: simState.logs.map((l) => ({ ...l })),
      });
      if (historyStack.length > 25) historyStack.shift();
    }

    const els = {
      root: container.querySelector("#s14-root"),
      undoBtn: container.querySelector("#s14-undo-btn"),
      demoBtn: container.querySelector("#s14-demo-btn"),
      resetBtn: container.querySelector("#s14-reset-btn"),
      cardTiter: container.querySelector("#s14-card-titer"),
      cardState: container.querySelector("#s14-card-state"),
      cardEcon: container.querySelector("#s14-card-econ"),
      cardOutput: container.querySelector("#s14-card-output"),
      kpiTiter: container.querySelector("#s14-kpi-titer"),
      kpiState: container.querySelector("#s14-kpi-state"),
      kpiEcon: container.querySelector("#s14-kpi-econ"),
      kpiOutput: container.querySelector("#s14-kpi-output"),
      strainStatus: container.querySelector("#s14-strain-status"),
      strainGrid: container.querySelector("#s14-strain-grid"),
      equipSection: container.querySelector("#s14-equip-section"),
      equipHint: container.querySelector("#s14-equip-hint"),
      equipSubhint: container.querySelector("#s14-equip-subhint"),
      equipGrid: container.querySelector("#s14-equip-grid"),
      flowProgress: container.querySelector("#s14-flow-progress"),
      coachText: container.querySelector("#s14-coach-text"),
      canvasBody: container.querySelector("#s14-canvas-body"),
      flowWrap: container.querySelector("#s14-flow-wrap"),
      slot6: container.querySelector("#s14-slot-6"),
      tabDiag: container.querySelector("#s14-tab-diag"),
      tabTuner: container.querySelector("#s14-tab-tuner"),
      diagBadge: container.querySelector("#s14-diag-badge"),
      diagCount: container.querySelector("#s14-diag-count"),
      paneDiag: container.querySelector("#s14-pane-diag"),
      paneTuner: container.querySelector("#s14-pane-tuner"),
      diagBody: container.querySelector("#s14-diag-body"),
      checklist: container.querySelector("#s14-checklist"),
      unitSwitcher: container.querySelector("#s14-unit-switcher"),
      tunerControls: container.querySelector("#s14-tuner-controls"),
      kineticsCard: container.querySelector("#s14-kinetics-card"),
      popover: container.querySelector("#s14-popover"),
      popCat: container.querySelector("#s14-pop-cat"),
      popTitle: container.querySelector("#s14-pop-title"),
      popDesc: container.querySelector("#s14-pop-desc"),
      popSpec: container.querySelector("#s14-pop-spec"),
      pipes: {
        p12: container.querySelector("#s14-pipe-1-2"),
        p23: container.querySelector("#s14-pipe-2-3"),
        p34: container.querySelector("#s14-pipe-3-4"),
        p45: container.querySelector("#s14-pipe-4-5"),
        p56: container.querySelector("#s14-pipe-5-6"),
      },
    };

    /* Real-Time Bioprocess Simulation Physics Engine */
    function computeSimulation() {
      const hasStr = simState.installed.has("str");
      const hasPh = simState.installed.has("phstat");
      const hasFeed = simState.installed.has("fedbatch");
      const hasRec = simState.installed.has("recovery");
      const hasSpray = simState.installed.has("spray");
      const p = simState.params;

      const unitStatus = {
        str: "",
        phstat: "",
        fedbatch: "",
        recovery: "",
        spray: "",
      };

      const feedback = {
        str: { cls: "is-ok", msg: "Gentle anaerobic mixing keeps cells suspended without foaming." },
        phstat: { cls: "is-ok", msg: "Optimal growth-associated synthesis window (pH 5.5–6.0, 28–32°C)." },
        fedbatch: { cls: "is-ok", msg: "Cheese whey permeate + fed-batch feeding balances titer and OPEX." },
        recovery: { cls: "is-ok", msg: "Acid desorption (pH 2.0–2.5) releases cell-bound Nisin; foam/UF yields ~82–85%." },
        spray: { cls: "is-ok", msg: "Optimal drying window: 2.5% pure Nisin · 1,000,000 IU/g · 24-Mo shelf life." },
      };

      if (!hasStr) {
        return {
          titer: 0,
          titerStatus: "",
          bioreactorState: "Offline",
          bioreactorStatus: "",
          econText: "—",
          econStatus: "",
          outputText: "None",
          outputStatus: "",
          recoveryPct: 0,
          potencyIUg: 0,
          shelfMonths: 0,
          plantNominal: false,
          unitStatus,
          feedback,
          odSeries: [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1],
          nisinSeries: [0, 0, 0, 0, 0, 0, 0],
        };
      }

      // 1. Agitation factor (STR)
      let rpmFactor = 1.0;
      if (p.rpm < 80) {
        rpmFactor = 0.72;
        unitStatus.str = "is-warn";
        feedback.str = { cls: "is-warn", msg: "Low agitation (<80 rpm): poor mixing creates localized acid pH pockets." };
      } else if (p.rpm > 300) {
        rpmFactor = 0.76;
        unitStatus.str = "is-warn";
        feedback.str = { cls: "is-warn", msg: "Excessive agitation (>300 rpm): high shear & foaming strip Nisin activity." };
      } else {
        unitStatus.str = hasPh && hasFeed ? "is-ok" : "is-err";
      }

      // 2. pH & Temperature factor
      const activePh = hasPh ? p.ph : 4.1;
      const activeTemp = hasPh ? p.temp : 36;
      let phFactor = 1.0;
      let tempFactor = 1.0;
      let phWarn = null;
      let tempWarn = null;

      if (!hasPh) {
        phFactor = 0.28;
        tempFactor = 0.55;
      } else {
        if (p.ph < 5.0) {
          phFactor = Math.max(0.22, 0.25 + (p.ph - 4.0) * 0.45);
          phWarn = { cls: "is-err", msg: `Acid stress (pH ${p.ph.toFixed(1)}): lactic acid accumulation arrests cell growth.` };
        } else if (p.ph < 5.5) {
          phFactor = 0.78;
          phWarn = { cls: "is-warn", msg: `Sub-optimal pH (${p.ph.toFixed(1)}): slightly slowed log-phase synthesis.` };
        } else if (p.ph <= 6.0) {
          phFactor = 1.0;
        } else if (p.ph <= 6.4) {
          phFactor = 0.85;
          phWarn = { cls: "is-warn", msg: `Mildly high pH (${p.ph.toFixed(1)}): cell-wall adsorption increases.` };
        } else {
          phFactor = Math.max(0.35, 0.75 - (p.ph - 6.4) * 0.35);
          phWarn = { cls: "is-err", msg: `Alkaline stress (pH ${p.ph.toFixed(1)}): poor Nisin stability & heavy wall binding.` };
        }

        if (p.temp < 25) {
          tempFactor = Math.max(0.48, 0.5 + (p.temp - 20) * 0.06);
          tempWarn = { cls: "is-warn", msg: `Cold kinetics (${p.temp}°C): sluggish metabolism reduces 24h titer.` };
        } else if (p.temp <= 32) {
          tempFactor = 1.0;
        } else if (p.temp <= 35) {
          tempFactor = 0.86;
          tempWarn = { cls: "is-warn", msg: `Elevated temp (${p.temp}°C): slight metabolic drift.` };
        } else {
          tempFactor = Math.max(0.38, 0.8 - (p.temp - 35) * 0.06);
          tempWarn = { cls: "is-err", msg: `Thermal stress (${p.temp}°C): heat shock cuts Nisin productivity.` };
        }

        const worst = (phWarn?.cls === "is-err" || tempWarn?.cls === "is-err") ? "is-err" :
                      (phWarn || tempWarn) ? "is-warn" : "is-ok";
        unitStatus.phstat = worst;
        if (phWarn && tempWarn) {
          feedback.phstat = { cls: worst, msg: `${phWarn.msg} Also: ${tempWarn.msg}` };
        } else if (phWarn) {
          feedback.phstat = phWarn;
        } else if (tempWarn) {
          feedback.phstat = tempWarn;
        }
      }

      // 3. Substrate & Feeding Mode
      let baseTiter = 3200;
      let econText = "Unviable (MRS)";
      let econStatus = "is-err";

      if (!hasFeed) {
        baseTiter = 1600;
      } else {
        const subMap = {
          mrs: { titer: 3600, econ: "Unviable (High Cost)", econCls: "is-err", status: "is-err", msg: "Lab MRS hits ~3,600 IU/mL, but refined peptones make unit cost unviable at scale." },
          whey: { titer: 3200, econ: "Industrial Viable", econCls: "is-ok", status: "is-ok", msg: "Cheese whey permeate + fed-batch cuts media cost >60% at ~3,200 IU/mL." },
          molasses: { titer: 2750, econ: "Ultra-Low Cost", econCls: "is-ok", status: "is-warn", msg: "Molasses + CSL slashes substrate cost, but dark solids add downstream decolorization load." },
        };
        const subInfo = subMap[p.substrate];
        baseTiter = subInfo.titer;
        econText = subInfo.econ;
        econStatus = subInfo.econCls;

        if (p.feedMode === "batch") {
          baseTiter = Math.round(baseTiter * 0.656); // ~2,100 on whey
          unitStatus.fedbatch = p.substrate === "mrs" ? "is-err" : "is-warn";
          feedback.fedbatch = {
            cls: unitStatus.fedbatch,
            msg: "Batch mode depletes carbon early (~2,100 IU/mL). Switch to pH-Stat Fed-Batch to extend synthesis.",
          };
        } else {
          unitStatus.fedbatch = subInfo.status;
          feedback.fedbatch = { cls: subInfo.status, msg: subInfo.msg };
        }
      }

      if (hasPh && !hasFeed) {
        // STR + pH-Stat only: 1,600 at optimal pH/temp
        baseTiter = 1600;
      } else if (!hasPh && !hasFeed) {
        // STR only: ~450 IU/mL
        baseTiter = 2900; // scaled by phFactor*tempFactor (~0.154 -> ~450)
      }

      const rawTiter = Math.round(baseTiter * phFactor * tempFactor * rpmFactor);
      const titer = !hasPh && !hasFeed ? 450 : rawTiter;
      const titerStatus =
        !hasPh ? "is-err" :
        titer >= 2600 && unitStatus.phstat === "is-ok" ? "is-ok" :
        titer >= 1400 ? "is-warn" : "is-err";

      if (unitStatus.str !== "is-warn") {
        unitStatus.str = (!hasPh || !hasFeed || unitStatus.phstat === "is-err") ? "is-err" :
                         (unitStatus.phstat === "is-warn") ? "is-warn" : "is-ok";
      }

      // 4. Recovery (Acid Desorption pH)
      let recoveryPct = 25;
      if (hasRec) {
        if (p.desorbPh <= 1.7) {
          recoveryPct = 85;
          unitStatus.recovery = "is-warn";
          feedback.recovery = {
            cls: "is-warn",
            msg: `High recovery (85%), but pH ${p.desorbPh.toFixed(1)} adds excess acid & neutralization salt load.`,
          };
        } else if (p.desorbPh <= 2.6) {
          recoveryPct = Math.round(85 - (p.desorbPh - 1.8) * 3.75); // ~82% at 2.5
          unitStatus.recovery = hasSpray ? "is-ok" : "is-warn";
          feedback.recovery = {
            cls: "is-ok",
            msg: `Acid desorption (pH ${p.desorbPh.toFixed(1)}) strips cell-bound Nisin; UF boosts recovery to ${recoveryPct}%.`,
          };
        } else if (p.desorbPh <= 4.0) {
          recoveryPct = Math.round(80 - (p.desorbPh - 2.6) * 20);
          unitStatus.recovery = "is-warn";
          feedback.recovery = {
            cls: "is-warn",
            msg: `Partial desorption (${recoveryPct}% rec.): raise acidity toward pH 2.5 to detach cationic Nisin.`,
          };
        } else {
          recoveryPct = Math.max(25, Math.round(52 - (p.desorbPh - 4.0) * 15));
          unitStatus.recovery = "is-err";
          feedback.recovery = {
            cls: "is-err",
            msg: `Poor recovery (${recoveryPct}%): above pH 4.0, cationic Nisin stays adsorbed to negative cell walls!`,
          };
        }
      }

      // 5. Spray Dryer Potency & Shelf Life
      let potencyIUg = 1000000;
      let shelfMonths = 24;
      if (hasSpray) {
        if (p.inletTemp < 135) {
          potencyIUg = 880000;
          shelfMonths = 9;
          unitStatus.spray = "is-warn";
          feedback.spray = {
            cls: "is-warn",
            msg: `Inlet ${p.inletTemp}°C is too cool: residual moisture causes caking and cuts shelf life (~9 mo).`,
          };
        } else if (p.inletTemp <= 175) {
          potencyIUg = 1000000;
          shelfMonths = 24;
          unitStatus.spray = "is-ok";
          feedback.spray = {
            cls: "is-ok",
            msg: `Optimal drying (${p.inletTemp}°C inlet): 2.5% Nisin standardized to 1,000,000 IU/g (24-mo stability).`,
          };
        } else if (p.inletTemp <= 185) {
          potencyIUg = 910000;
          shelfMonths = 18;
          unitStatus.spray = "is-warn";
          feedback.spray = {
            cls: "is-warn",
            msg: `High inlet (${p.inletTemp}°C): minor thermal loss drops potency (~910,000 IU/g).`,
          };
        } else {
          potencyIUg = Math.max(520000, Math.round(880000 - (p.inletTemp - 185) * 12000));
          shelfMonths = 12;
          unitStatus.spray = "is-err";
          feedback.spray = {
            cls: "is-err",
            msg: `Overheating (${p.inletTemp}°C): thermal degradation drops potency to ${(potencyIUg / 1000).toFixed(0)}k IU/g.`,
          };
        }
      }

      // Output KPI text
      let outputText = "Uncontrolled Broth";
      let outputStatus = "is-err";
      if (hasSpray) {
        const iuLabel = potencyIUg >= 1000000 ? "10⁶ IU/g" : `${Math.round(potencyIUg / 1000)}k IU/g`;
        outputText = `Powder · ${iuLabel}`;
        outputStatus = unitStatus.spray === "is-ok" && recoveryPct >= 75 ? "is-ok" : "is-warn";
      } else if (hasRec) {
        outputText = `Concentrate (${recoveryPct}% Rec.)`;
        outputStatus = unitStatus.recovery === "is-err" ? "is-err" : "is-warn";
      } else if (hasPh && hasFeed) {
        outputText = "Dilute Broth (25% Rec.)";
        outputStatus = "is-warn";
      }

      // Build 24h Kinetics Curves (0, 4, 8, 12, 16, 20, 24 h)
      const growthScale = Math.min(1.15, (titer / 3200) * 0.92 + 0.12);
      const baseOdCurve = hasFeed && p.feedMode === "fedbatch"
        ? [0.15, 0.8, 2.6, 5.1, 6.8, 7.2, 7.3]
        : [0.15, 0.75, 2.2, 3.8, 4.3, 4.3, 4.1];
      const baseNisinFrac = hasFeed && p.feedMode === "fedbatch"
        ? [0.0, 0.08, 0.28, 0.62, 0.88, 0.98, 1.0]
        : [0.0, 0.09, 0.34, 0.74, 0.96, 1.0, 0.94];

      const odSeries = baseOdCurve.map((v) => Number((v * (hasPh ? growthScale : 0.35)).toFixed(2)));
      const nisinSeries = baseNisinFrac.map((f) => Math.round(titer * f));

      const plantNominal =
        hasStr && hasPh && hasFeed && hasRec && hasSpray &&
        econStatus !== "is-err" &&
        unitStatus.phstat !== "is-err" &&
        unitStatus.recovery !== "is-err" &&
        unitStatus.spray === "is-ok";

      return {
        titer,
        titerStatus,
        bioreactorState: `pH ${activePh.toFixed(1)} · ${activeTemp}°C`,
        bioreactorStatus: !hasPh ? "is-err" : unitStatus.phstat,
        econText,
        econStatus,
        outputText,
        outputStatus,
        recoveryPct,
        potencyIUg,
        shelfMonths,
        plantNominal,
        unitStatus,
        feedback,
        odSeries,
        nisinSeries,
      };
    }

    function showPopover(targetEl, data, badgeSeverity = "") {
      els.popCat.textContent = data.category;
      els.popCat.className = `sim-popover-cat ${badgeSeverity}`;
      els.popTitle.textContent = data.title;
      els.popDesc.textContent = data.desc;
      els.popSpec.textContent = data.spec;

      els.popover.classList.remove("is-hidden");

      const rect = targetEl.getBoundingClientRect();
      const rootRect = els.root.getBoundingClientRect();
      const popRect = els.popover.getBoundingClientRect();
      const margin = 10;

      let left = rect.right + margin;
      let top = rect.top + rect.height / 2 - popRect.height / 2;

      if (left + popRect.width > rootRect.right - 8) {
        left = rect.left + rect.width / 2 - popRect.width / 2;
        top = rect.top - popRect.height - margin;
        if (top < rootRect.top + 8) {
          top = rect.bottom + margin;
        }
      }

      left = Math.max(rootRect.left + 8, Math.min(left, rootRect.right - popRect.width - 8));
      top = Math.max(rootRect.top + 8, Math.min(top, rootRect.bottom - popRect.height - 8));

      els.popover.style.left = `${left}px`;
      els.popover.style.top = `${top}px`;
    }

    function hidePopover() {
      els.popover.classList.add("is-hidden");
    }

    function prependLog(entry) {
      simState.logs = simState.logs.filter((l) => l.id !== "init");
      simState.logs = [entry, ...simState.logs.filter((l) => l.id !== entry.id)];
    }

    function updateLogById(id, updates) {
      const target = simState.logs.find((l) => l.id === id);
      if (target) {
        Object.assign(target, updates);
      }
    }

    function pulseKpiCard(cardEl) {
      cardEl.classList.remove("is-pulsed");
      void cardEl.offsetWidth;
      cardEl.classList.add("is-pulsed");
      window.setTimeout(() => cardEl.classList.remove("is-pulsed"), 450);
    }

    function animateTiterValue(targetTiter) {
      if (titerAnimFrame) cancelAnimationFrame(titerAnimFrame);
      const startVal = lastAnimatedTiter;
      if (startVal === targetTiter) {
        els.kpiTiter.textContent = `${targetTiter.toLocaleString()} IU/mL`;
        return;
      }
      pulseKpiCard(els.cardTiter);
      const startTime = performance.now();
      const duration = 300;

      function tick(now) {
        const elapsed = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const current = Math.round(startVal + (targetTiter - startVal) * eased);
        els.kpiTiter.textContent = `${current.toLocaleString()} IU/mL`;
        if (elapsed < 1) {
          titerAnimFrame = requestAnimationFrame(tick);
        } else {
          lastAnimatedTiter = targetTiter;
          titerAnimFrame = null;
        }
      }
      titerAnimFrame = requestAnimationFrame(tick);
    }

    function handleStrainClick(strainId) {
      const strain = STRAINS.find((s) => s.id === strainId);
      if (!strain) return;

      snapshotState();
      if (strain.approved) {
        simState.strainId = strain.id;
        simState.strainApproved = true;
        prependLog({
          id: "host-ok",
          severity: "ok",
          badge: "RESOLVED · HOST APPROVED",
          title: strain.title,
          msg: strain.msg,
        });
      } else {
        simState.rejectedStrains.add(strain.id);
        simState.activeTab = "diagnostics";
        prependLog({
          id: `trap-strain-${strain.id}`,
          severity: "err",
          badge: `REJECTED · ${strain.badge.toUpperCase()}`,
          title: strain.title,
          msg: strain.msg,
        });
      }

      renderAll();
    }

    function installEquipment(equipId) {
      if (!simState.strainApproved) return;
      const eq = EQUIPMENT.find((e) => e.id === equipId);
      if (!eq) return;

      if (eq.trap) {
        const tile = els.equipGrid.querySelector(`[data-equip="${eq.id}"]`);
        if (tile) {
          tile.classList.remove("is-shake");
          void tile.offsetWidth;
          tile.classList.add("is-shake");
        }
        simState.activeTab = "diagnostics";
        prependLog({
          id: `trap-${eq.id}-${Date.now()}`,
          severity: "warn",
          badge: "TRAP · ENGINEERING WARNING",
          title: eq.trapTitle,
          msg: eq.trapMsg,
        });
        renderTabState();
        renderDiagnostics(computeSimulation());
        return;
      }

      if (simState.installed.has(eq.id)) {
        // Clicking an already-installed dock item opens its Live Tuner!
        simState.selectedUnitId = eq.id;
        simState.activeTab = "tuner";
        renderAll();
        return;
      }

      const hasStr = simState.installed.has("str");
      const hasPh = simState.installed.has("phstat");
      const hasFeed = simState.installed.has("fedbatch");
      const hasRec = simState.installed.has("recovery");

      if (eq.id !== "str" && !hasStr) {
        simState.activeTab = "diagnostics";
        prependLog({
          id: "nudge-str",
          severity: "warn",
          badge: "SEQUENCE · BAY 01 FIRST",
          title: "Install Bioreaction Core First",
          msg: "Drop the Stirred-Tank Bioreactor (STR) onto the canvas before adding upstream control or downstream recovery units.",
        });
        renderTabState();
        renderDiagnostics(computeSimulation());
        return;
      }

      if (eq.id === "recovery" && !(hasPh && hasFeed)) {
        simState.activeTab = "diagnostics";
        prependLog({
          id: "nudge-upstream",
          severity: "warn",
          badge: "SEQUENCE · UPSTREAM FIRST",
          title: "Stabilize Fermentation Before Recovery",
          msg: "Resolve ERR-01 (pH-Stat & Cooling) and ERR-02 (Whey Fed-Batch) so the broth reaches viable titer before harvesting.",
        });
        renderTabState();
        renderDiagnostics(computeSimulation());
        return;
      }

      if (eq.id === "spray" && !hasRec) {
        simState.activeTab = "diagnostics";
        prependLog({
          id: "nudge-recovery",
          severity: "warn",
          badge: "SEQUENCE · RECOVERY FIRST",
          title: "Concentrate Broth Before Spray Drying",
          msg: "Install Acid Desorption + Foam / UF first to release adsorbed Nisin (pH 2.5) and concentrate the liquid 10×.",
        });
        renderTabState();
        renderDiagnostics(computeSimulation());
        return;
      }

      snapshotState();
      simState.installed.add(eq.id);
      simState.selectedUnitId = eq.id;
      simState.justInstalledId = eq.id;

      if (eq.id === "str") {
        simState.activeTab = "diagnostics";
        prependLog({
          id: "err-02",
          severity: "err",
          badge: "ERR-02 · CRITICAL",
          title: "Media Cost & Carbon Depletion",
          msg: "Lab MRS broth is economically unviable at multi-ton scale and rapidly depletes carbon.",
        });
        prependLog({
          id: "err-01",
          severity: "err",
          badge: "ERR-01 · CRITICAL",
          title: "Acidification & Thermal Drift",
          msg: "Homolactic fermentation drops pH to 4.1 while metabolic heat pushes temp to 36°C, arresting growth.",
        });
      }

      if (eq.id === "phstat") {
        updateLogById("err-01", {
          severity: "ok",
          badge: "ERR-01 · RESOLVED",
          title: "pH-Stat & Cooling Locked (pH 5.8 · 30°C)",
          msg: "Base dosing (NaOH/NH₄OH) and jacket cooling lock optimal growth conditions, boosting titer.",
        });
      }

      if (eq.id === "fedbatch") {
        updateLogById("err-02", {
          severity: "ok",
          badge: "ERR-02 · RESOLVED",
          title: "Dairy Whey Fed-Batch Active",
          msg: "Low-cost cheese whey permeate and controlled carbon feeding slash substrate OPEX and sustain log-phase synthesis.",
        });
      }

      if (simState.installed.has("phstat") && simState.installed.has("fedbatch") && !simState.installed.has("recovery")) {
        simState.activeTab = "diagnostics";
        if (!simState.logs.some((l) => l.id === "err-03")) {
          prependLog({
            id: "err-03",
            severity: "warn",
            badge: "ERR-03 · WARNING",
            title: "Cell Adsorption & Product Inhibition",
            msg: "At pH 5.8, >50% of cationic Nisin sticks to negative cell walls while accumulation exceeds NisI/NisFEG immunity (25% recovery).",
          });
        }
      }

      if (eq.id === "recovery") {
        simState.activeTab = "diagnostics";
        updateLogById("err-03", {
          severity: "ok",
          badge: "ERR-03 · RESOLVED",
          title: "Acid Desorption (pH 2.5) + 10× Foam/UF",
          msg: "Acidification to pH 2.5 releases bound Nisin from biomass; amphipathic foam fractionation & UF boost recovery to 82%.",
        });
        prependLog({
          id: "err-04",
          severity: "err",
          badge: "ERR-04 · CRITICAL",
          title: "Liquid Instability & Variable Potency",
          msg: "Liquid concentrate is bulky to ship, loses activity over storage, and lacks standardized food dosing.",
        });
      }

      if (eq.id === "spray") {
        updateLogById("err-04", {
          severity: "ok",
          badge: "ERR-04 · RESOLVED",
          title: "Spray-Dried & Standardized (10⁶ IU/g)",
          msg: "Spray drying and NaCl blending yield a shelf-stable commercial powder standardized to 2.5% pure Nisin (1,000,000 IU/g).",
        });
        // Switch straight to Live Tuner once complete so presenter can play with sliders immediately!
        simState.activeTab = "tuner";
      }

      hidePopover();
      renderAll();
      simState.justInstalledId = null;
    }

    function uninstallUnit(equipId) {
      snapshotState();
      // Cascade dependent downstream removals cleanly
      if (equipId === "str") {
        simState.installed.clear();
        simState.selectedUnitId = null;
      } else if (equipId === "phstat" || equipId === "fedbatch") {
        simState.installed.delete(equipId);
        simState.installed.delete("recovery");
        simState.installed.delete("spray");
      } else if (equipId === "recovery") {
        simState.installed.delete("recovery");
        simState.installed.delete("spray");
      } else if (equipId === "spray") {
        simState.installed.delete("spray");
      }

      if (simState.selectedUnitId && !simState.installed.has(simState.selectedUnitId)) {
        const remaining = Array.from(simState.installed);
        simState.selectedUnitId = remaining.length ? remaining[remaining.length - 1] : null;
      }

      // Refresh diagnostic log consistency
      simState.logs = simState.logs.filter((l) => !["err-01", "err-02", "err-03", "err-04"].includes(l.id));
      if (simState.installed.has("str")) {
        simState.logs.unshift({
          id: "err-02",
          severity: simState.installed.has("fedbatch") ? "ok" : "err",
          badge: simState.installed.has("fedbatch") ? "ERR-02 · RESOLVED" : "ERR-02 · CRITICAL",
          title: simState.installed.has("fedbatch") ? "Dairy Whey Fed-Batch Active" : "Media Cost & Carbon Depletion",
          msg: simState.installed.has("fedbatch") ? "Cheese whey permeate slashes substrate OPEX." : "Lab MRS broth is economically unviable at scale.",
        });
        simState.logs.unshift({
          id: "err-01",
          severity: simState.installed.has("phstat") ? "ok" : "err",
          badge: simState.installed.has("phstat") ? "ERR-01 · RESOLVED" : "ERR-01 · CRITICAL",
          title: simState.installed.has("phstat") ? "pH-Stat & Cooling Locked" : "Acidification & Thermal Drift",
          msg: simState.installed.has("phstat") ? "Optimal growth conditions maintained." : "Lactic acid drops pH to 4.1 and temp climbs to 36°C.",
        });
        if (simState.installed.has("phstat") && simState.installed.has("fedbatch")) {
          simState.logs.unshift({
            id: "err-03",
            severity: "warn",
            badge: "ERR-03 · WARNING",
            title: "Cell Adsorption & Product Inhibition",
            msg: "Cationic Nisin sticks to cell walls at pH 5.8 (25% recovery).",
          });
        }
      }
      if (simState.installed.size === 0) {
        simState.activeTab = "diagnostics";
      }
      renderAll();
    }

    function loadQuickDemo() {
      snapshotState();
      simState.strainId = "llactis";
      simState.strainApproved = true;
      simState.installed = new Set(["str", "phstat", "fedbatch", "recovery", "spray"]);
      simState.params = { ...DEFAULT_PARAMS };
      simState.selectedUnitId = "phstat";
      simState.activeTab = "tuner";
      simState.logs = [
        {
          id: "err-04",
          severity: "ok",
          badge: "ERR-04 · RESOLVED",
          title: "Spray-Dried & Standardized (10⁶ IU/g)",
          msg: "Spray drying and NaCl blending yield a shelf-stable commercial powder standardized to 2.5% pure Nisin.",
        },
        {
          id: "err-03",
          severity: "ok",
          badge: "ERR-03 · RESOLVED",
          title: "Acid Desorption (pH 2.5) + 10× Foam/UF",
          msg: "Acidification releases cell-bound Nisin; foam fractionation & UF boost recovery to 82%.",
        },
        {
          id: "err-02",
          severity: "ok",
          badge: "ERR-02 · RESOLVED",
          title: "Dairy Whey Fed-Batch Active",
          msg: "Low-cost cheese whey permeate slashes substrate OPEX and extends log-phase synthesis.",
        },
        {
          id: "err-01",
          severity: "ok",
          badge: "ERR-01 · RESOLVED",
          title: "pH-Stat & Cooling Locked (pH 5.8 · 30°C)",
          msg: "Base dosing and jacket cooling lock optimal growth conditions.",
        },
        {
          id: "host-ok",
          severity: "ok",
          badge: "RESOLVED · HOST APPROVED",
          title: "Host Verified: L. lactis subsp. lactis",
          msg: "GRAS approved. Native nisABTCIPRKFEG operon active.",
        },
      ];
      renderAll();
    }

    function renderTelemetry(sim) {
      animateTiterValue(sim.titer);
      els.kpiTiter.className = `sim-kpi-val ${sim.titerStatus}`;

      if (els.kpiState.textContent !== sim.bioreactorState) {
        els.kpiState.textContent = sim.bioreactorState;
        pulseKpiCard(els.cardState);
      }
      els.kpiState.className = `sim-kpi-val ${sim.bioreactorStatus}`;

      if (els.kpiEcon.textContent !== sim.econText) {
        els.kpiEcon.textContent = sim.econText;
        pulseKpiCard(els.cardEcon);
      }
      els.kpiEcon.className = `sim-kpi-val ${sim.econStatus}`;

      if (els.kpiOutput.textContent !== sim.outputText) {
        els.kpiOutput.textContent = sim.outputText;
        pulseKpiCard(els.cardOutput);
      }
      els.kpiOutput.className = `sim-kpi-val ${sim.outputStatus}`;
    }

    function renderCoachBar(sim) {
      const n = simState.installed.size;
      if (!simState.strainApproved) {
        els.coachText.textContent = "Step 1 · Choose a GRAS producer host in the Toolbox";
      } else if (n === 0) {
        els.coachText.textContent = "Step 2 · Drop a bioreactor anywhere on the canvas to launch fermentation";
      } else if (!simState.installed.has("phstat") || !simState.installed.has("fedbatch")) {
        els.coachText.textContent = "Bottleneck active · Resolve pH/Temp (ERR-01) & Substrate (ERR-02) alerts";
      } else if (!simState.installed.has("recovery")) {
        els.coachText.textContent = "Adsorption bottleneck · Install primary recovery to desorb & concentrate Nisin";
      } else if (!simState.installed.has("spray")) {
        els.coachText.textContent = "Final stage · Formulate stable dry powder to standardize potency at 10⁶ IU/g";
      } else if (!sim.plantNominal) {
        els.coachText.textContent = "Warning active · Tune parameters in Live Tuner to restore optimal plant spec";
      } else {
        els.coachText.textContent = "Tip · Click any installed unit to tune pH, temperature, substrate, or recovery live!";
      }
    }

    function setEmptyBaysHighlight(isActive) {
      SLOTS.forEach((slot) => {
        const el = container.querySelector(`#s14-slot-${slot.id}`);
        const eq = EQUIPMENT.find((e) => e.slot === slot.id);
        const isFilled = eq && simState.installed.has(eq.id);
        el.classList.toggle("is-drag-valid", isActive && !isFilled);
      });
    }

    function renderDock() {
      els.undoBtn.disabled = historyStack.length === 0;
      els.strainStatus.textContent = simState.strainApproved ? "Verified" : "Required";
      els.strainStatus.style.color = simState.strainApproved ? "var(--status-ok)" : "var(--ink-muted)";

      els.strainGrid.innerHTML = STRAINS.map((s) => {
        const isApproved = simState.strainId === s.id && s.approved;
        const isRejected = simState.rejectedStrains.has(s.id);
        const cls = isApproved ? "is-approved" : isRejected ? "is-rejected" : "";
        const mark = isApproved ? "✓" : isRejected ? "✕" : "";
        return `
          <button type="button" class="sim-strain-tile ${cls}" data-strain="${s.id}">
            ${mark ? `<span class="sim-tile-badge">${mark}</span>` : ""}
            <span class="sim-strain-svg" aria-hidden="true">${s.svg}</span>
            <span class="sim-strain-name">${s.shortName}</span>
          </button>
        `;
      }).join("");

      els.strainGrid.querySelectorAll(".sim-strain-tile").forEach((tile) => {
        const strain = STRAINS.find((s) => s.id === tile.dataset.strain);
        tile.addEventListener("click", () => handleStrainClick(strain.id));
        tile.addEventListener("mouseenter", () => {
          const sev = simState.strainId === strain.id && strain.approved ? "is-ok" :
                      simState.rejectedStrains.has(strain.id) ? "is-err" : "";
          showPopover(tile, {
            category: strain.category,
            title: strain.fullName,
            desc: strain.desc,
            spec: strain.spec,
          }, sev);
        });
        tile.addEventListener("mouseleave", hidePopover);
      });

      els.equipSection.classList.toggle("is-locked", !simState.strainApproved);
      els.equipHint.textContent = simState.strainApproved ? "Unlocked" : "Locked";
      els.equipHint.style.color = simState.strainApproved ? "var(--status-ok)" : "var(--ink-muted)";
      els.equipSubhint.classList.toggle("is-hidden", simState.strainApproved);

      els.equipGrid.innerHTML = EQUIPMENT.map((eq) => {
        const installed = simState.installed.has(eq.id);
        return `
          <button
            type="button"
            class="sim-equip-tile ${installed ? "is-installed" : ""}"
            data-equip="${eq.id}"
            draggable="${!installed && simState.strainApproved ? "true" : "false"}"
          >
            ${installed ? `<span class="sim-tile-badge" style="color: var(--status-ok);">✓</span>` : ""}
            <span class="sim-equip-svg" aria-hidden="true">${eq.svg}</span>
            <span class="sim-equip-name">${eq.shortName}</span>
          </button>
        `;
      }).join("");

      els.equipGrid.querySelectorAll(".sim-equip-tile").forEach((tile) => {
        const eq = EQUIPMENT.find((e) => e.id === tile.dataset.equip);
        tile.addEventListener("click", () => installEquipment(eq.id));
        tile.addEventListener("dragstart", (e) => {
          hidePopover();
          e.dataTransfer.setData("text/plain", eq.id);
          e.dataTransfer.effectAllowed = "copyMove";
          setEmptyBaysHighlight(true);
        });
        tile.addEventListener("dragend", () => setEmptyBaysHighlight(false));
        tile.addEventListener("mouseenter", () => {
          showPopover(tile, {
            category: eq.category,
            title: eq.fullName,
            desc: eq.desc,
            spec: eq.spec,
          });
        });
        tile.addEventListener("mouseleave", hidePopover);
      });
    }

    function renderCanvas(sim) {
      const installedCount = simState.installed.size;
      els.flowProgress.textContent = `${installedCount} / 5 Units Installed`;

      SLOTS.forEach((slot) => {
        const el = container.querySelector(`#s14-slot-${slot.id}`);
        const eq = EQUIPMENT.find((e) => e.slot === slot.id);
        const isFilled = eq && simState.installed.has(eq.id);
        const statusCls = isFilled ? (sim.unitStatus[eq.id] || "") : "";
        const isSelected = isFilled && simState.selectedUnitId === eq.id && simState.activeTab === "tuner";
        const isJust = isFilled && simState.justInstalledId === eq.id;

        el.className = `sim-slot ${isFilled ? `is-filled ${statusCls}` : ""} ${isSelected ? "is-selected" : ""} ${isJust ? "is-just-installed" : ""}`;

        if (isFilled) {
          el.innerHTML = `
            <div class="sim-slot-top">
              <span class="sim-slot-num">0${slot.id} · ${slot.title}</span>
              <span class="sim-status-dot ${statusCls}" aria-hidden="true"></span>
            </div>
            <div class="sim-slot-visual" aria-hidden="true">${eq.svg}</div>
            <div class="sim-slot-title" style="text-align: center; font-size: 0.74rem;">${eq.shortName}</div>
            <span class="sim-tune-pill">Tune ⚙</span>
          `;
          el.onclick = () => {
            simState.selectedUnitId = eq.id;
            simState.activeTab = "tuner";
            hidePopover();
            renderAll();
          };
          el.onmouseenter = () => {
            const liveStatus =
              statusCls === "is-ok" ? "Live Status: Optimal" :
              statusCls === "is-warn" ? "Live Status: Sub-Optimal Warning" :
              "Live Status: Critical Alert";
            showPopover(el, {
              category: eq.category,
              title: eq.fullName,
              desc: eq.desc,
              spec: `${liveStatus} · Click to tune parameters`,
            }, statusCls);
          };
          el.onmouseleave = hidePopover;
        } else {
          el.innerHTML = `
            <div class="sim-slot-top">
              <span class="sim-slot-num">0${slot.id} · ${slot.title}</span>
              <span class="sim-status-dot" aria-hidden="true"></span>
            </div>
            <div class="sim-slot-empty-bay">
              <span class="sim-slot-empty-hint">+ Drop or click unit</span>
            </div>
          `;
          el.onclick = null;
          el.onmouseenter = null;
          el.onmouseleave = null;
        }
      });

      // Slot 6: Final Product Spec Card
      const allComplete = installedCount === 5;
      els.slot6.className = `sim-slot sim-slot-spec ${allComplete && sim.plantNominal ? "is-complete" : ""}`;
      if (allComplete) {
        const iuFormatted = sim.potencyIUg.toLocaleString();
        const specColor = sim.plantNominal ? "var(--status-ok)" : "var(--status-warn)";
        els.slot6.innerHTML = `
          <div class="sim-slot-top">
            <span class="sim-slot-num" style="color: ${specColor}; font-weight: 600;">06 · Final Product Spec</span>
            <span class="sim-status-dot ${sim.plantNominal ? "is-ok" : "is-warn"}" aria-hidden="true"></span>
          </div>
          <div class="sim-spec-metrics" style="color: ${specColor};">
            2.5% Pure Nisin (${sim.recoveryPct}% Rec.)<br>
            ${iuFormatted} IU/g<br>
            ${sim.shelfMonths}-Mo Shelf Life
          </div>
          <button id="s14-case-btn" class="sim-case-btn" type="button">
            Open Nisaplin® Case Study →
          </button>
        `;
        els.slot6.querySelector("#s14-case-btn").addEventListener("click", () => {
          window.location.hash = "#slide-15";
        });
      } else {
        els.slot6.innerHTML = `
          <div class="sim-slot-top">
            <span class="sim-slot-num">06 · Final Product Spec</span>
            <span class="sim-status-dot" aria-hidden="true"></span>
          </div>
          <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 0.25rem;">
            <span style="font-family: var(--font-mono); font-size: 0.92rem; font-weight: 600; color: var(--ink-primary);">${installedCount} / 5 Units</span>
            <span style="font-family: var(--font-mono); font-size: 0.64rem; color: var(--ink-muted);">Standby · Target 10⁶ IU/g</span>
          </div>
          <div style="font-family: var(--font-mono); font-size: 0.6rem; text-align: center; color: var(--ink-muted); border-top: 1px solid var(--border-hairline); padding-top: 0.35rem;">
            Complete flowsheet to unlock
          </div>
        `;
      }

      updatePipeStyles(sim);
      requestAnimationFrame(drawPipeGeometry);
    }

    function applyPipeStyle(pathEl, state) {
      if (state === "active") {
        pathEl.setAttribute("class", "sim-pipe-path is-active");
        pathEl.setAttribute("marker-end", "url(#arrow-ok)");
      } else if (state === "warn") {
        pathEl.setAttribute("class", "sim-pipe-path is-warn");
        pathEl.setAttribute("marker-end", "url(#arrow-warn)");
      } else if (state === "err") {
        pathEl.setAttribute("class", "sim-pipe-path is-err");
        pathEl.setAttribute("marker-end", "url(#arrow-err)");
      } else {
        pathEl.setAttribute("class", "sim-pipe-path");
        pathEl.setAttribute("marker-end", "url(#arrow-muted)");
      }
    }

    function updatePipeStyles(sim) {
      const hasStr = simState.installed.has("str");
      const hasPh = simState.installed.has("phstat");
      const hasFeed = simState.installed.has("fedbatch");
      const hasRec = simState.installed.has("recovery");
      const hasSpray = simState.installed.has("spray");

      const toPipe = (status) => status === "is-err" ? "err" : status === "is-warn" ? "warn" : "active";

      applyPipeStyle(els.pipes.p12, hasStr && hasPh ? toPipe(sim.unitStatus.phstat) : hasStr ? "err" : "");
      applyPipeStyle(els.pipes.p23, hasPh && hasFeed ? toPipe(sim.unitStatus.fedbatch) : hasStr ? "err" : "");
      applyPipeStyle(els.pipes.p34, hasRec ? toPipe(sim.unitStatus.recovery) : hasPh && hasFeed ? "warn" : "");
      applyPipeStyle(els.pipes.p45, hasSpray ? toPipe(sim.unitStatus.spray) : hasRec ? "err" : "");
      applyPipeStyle(els.pipes.p56, hasSpray ? (sim.plantNominal ? "active" : "warn") : "");
    }

    function drawPipeGeometry() {
      const wrapRect = els.flowWrap.getBoundingClientRect();
      if (!wrapRect.width || !wrapRect.height) return;

      const boxOf = (selector) => {
        const r = container.querySelector(selector).getBoundingClientRect();
        return {
          x: r.left - wrapRect.left + r.width / 2,
          y: r.top - wrapRect.top + r.height / 2,
          left: r.left - wrapRect.left,
          right: r.right - wrapRect.left,
          top: r.top - wrapRect.top,
          bottom: r.bottom - wrapRect.top,
        };
      };

      const s1 = boxOf("#s14-slot-1");
      const s2 = boxOf("#s14-slot-2");
      const s3 = boxOf("#s14-slot-3");
      const s4 = boxOf("#s14-slot-4");
      const s5 = boxOf("#s14-slot-5");
      const s6 = boxOf("#s14-slot-6");

      els.pipes.p12.setAttribute("d", `M ${s1.right} ${s1.y} L ${s2.left} ${s2.y}`);
      els.pipes.p23.setAttribute("d", `M ${s2.right} ${s2.y} L ${s3.left} ${s3.y}`);
      els.pipes.p45.setAttribute("d", `M ${s4.right} ${s4.y} L ${s5.left} ${s5.y}`);
      els.pipes.p56.setAttribute("d", `M ${s5.right} ${s5.y} L ${s6.left} ${s6.y}`);

      const midY = (s3.bottom + s4.top) / 2 + 5;
      const r = 10;
      const d34 = [
        `M ${s3.x} ${s3.bottom}`,
        `L ${s3.x} ${midY - r}`,
        `Q ${s3.x} ${midY} ${s3.x - r} ${midY}`,
        `L ${s4.x + r} ${midY}`,
        `Q ${s4.x} ${midY} ${s4.x} ${midY + r}`,
        `L ${s4.x} ${s4.top}`,
      ].join(" ");
      els.pipes.p34.setAttribute("d", d34);
    }

    function renderTabState() {
      const isDiag = simState.activeTab === "diagnostics";
      els.tabDiag.classList.toggle("is-active", isDiag);
      els.tabTuner.classList.toggle("is-active", !isDiag);
      els.tabDiag.setAttribute("aria-selected", String(isDiag));
      els.tabTuner.setAttribute("aria-selected", String(!isDiag));
      els.paneDiag.classList.toggle("is-hidden", !isDiag);
      els.paneTuner.classList.toggle("is-hidden", isDiag);
    }

    function renderChecklist(sim) {
      const hasStr = simState.installed.has("str");
      const hasPh = simState.installed.has("phstat");
      const hasFeed = simState.installed.has("fedbatch");
      const hasRec = simState.installed.has("recovery");
      const hasSpray = simState.installed.has("spray");

      const items = [
        {
          label: "pH & Thermal Stability",
          status: hasPh ? (sim.unitStatus.phstat === "is-ok" ? "Resolved" : "Drift") : hasStr ? "ERR-01" : "Pending",
          cls: hasPh ? sim.unitStatus.phstat : hasStr ? "is-err" : "",
        },
        {
          label: "Industrial Substrate Cost",
          status: hasFeed ? (sim.econStatus === "is-ok" ? "Resolved" : "High Cost") : hasStr ? "ERR-02" : "Pending",
          cls: hasFeed ? sim.econStatus : hasStr ? "is-err" : "",
        },
        {
          label: "Desorption & Recovery",
          status: hasRec ? (sim.recoveryPct >= 75 ? `${sim.recoveryPct}% Rec.` : "Low Rec.") : hasPh && hasFeed ? "ERR-03" : "Pending",
          cls: hasRec ? sim.unitStatus.recovery : hasPh && hasFeed ? "is-warn" : "",
        },
        {
          label: "Potency Standardization",
          status: hasSpray ? (sim.unitStatus.spray === "is-ok" ? "10⁶ IU/g" : "Degraded") : hasRec ? "ERR-04" : "Pending",
          cls: hasSpray ? sim.unitStatus.spray : hasRec ? "is-err" : "",
        },
      ];

      els.checklist.innerHTML = `
        <div class="sim-checklist-title">Engineering Checklist</div>
        ${items.map((it) => `
          <div class="sim-check-row">
            <span class="sim-check-left">
              <span class="sim-status-dot ${it.cls}" aria-hidden="true"></span>
              <span>${it.label}</span>
            </span>
            <span class="sim-check-status ${it.cls}">${it.status}</span>
          </div>
        `).join("")}
      `;
    }

    function renderDiagnostics(sim = computeSimulation()) {
      const activeErrors = simState.logs.filter((l) => l.severity === "err" || l.severity === "warn").length;
      els.diagBadge.textContent = String(activeErrors);
      els.diagBadge.classList.toggle("is-hidden", activeErrors === 0);

      els.diagCount.textContent =
        sim.plantNominal ? "All Nominal" :
        activeErrors > 0 ? `${activeErrors} Alert${activeErrors > 1 ? "s" : ""}` :
        simState.strainApproved ? "Host Verified" : "Awaiting Host";

      els.diagBody.innerHTML = simState.logs.map((item) => `
        <article class="sim-diag-item is-${item.severity}">
          <span class="sim-diag-badge">${item.badge}</span>
          <h3 class="sim-diag-title">${item.title}</h3>
          <p class="sim-diag-msg">${item.msg}</p>
        </article>
      `).join("");

      renderChecklist(sim);
    }

    function renderKineticsChart(sim) {
      const w = 310;
      const h = 112;
      const padL = 32;
      const padR = 14;
      const padT = 14;
      const padB = 22;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const maxTiter = 4000;
      const maxOd = 8.0;

      const toX = (idx) => padL + (idx / 6) * plotW;
      const toYOd = (v) => padT + plotH - Math.min(1, v / maxOd) * plotH;
      const toYTiter = (v) => padT + plotH - Math.min(1, v / maxTiter) * plotH;

      const odPoints = sim.odSeries.map((v, i) => `${toX(i).toFixed(1)},${toYOd(v).toFixed(1)}`).join(" ");
      const titerPoints = sim.nisinSeries.map((v, i) => `${toX(i).toFixed(1)},${toYTiter(v).toFixed(1)}`).join(" ");

      const peakVal = Math.max(...sim.nisinSeries);
      const peakIdx = sim.nisinSeries.indexOf(peakVal);
      const peakX = toX(peakIdx).toFixed(1);
      const peakY = toYTiter(peakVal).toFixed(1);
      const strokeColor = sim.titer >= 2600 ? "#1E6F50" : "#111111";

      els.kineticsCard.innerHTML = `
        <div class="sim-kinetics-head">
          <span class="sim-checklist-title" style="margin: 0;">24h Fermentation Kinetics</span>
          <div class="sim-kinetics-legend">
            <span>-- OD₆₀₀</span>
            <span style="color: ${strokeColor}; font-weight: 600;">— Nisin IU/mL</span>
          </div>
        </div>
        <svg viewBox="0 0 ${w} ${h}" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="24-hour biomass and Nisin titer curves">
          <line x1="${padL}" y1="${padT}" x2="${w - padR}" y2="${padT}" stroke="#E5E0D8" stroke-width="0.9" stroke-dasharray="2 3"/>
          <line x1="${padL}" y1="${padT + plotH / 2}" x2="${w - padR}" y2="${padT + plotH / 2}" stroke="#E5E0D8" stroke-width="0.9" stroke-dasharray="2 3"/>
          <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="#C9C3B8" stroke-width="1"/>

          <text x="${padL - 4}" y="${padT + 3}" text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5">4k</text>
          <text x="${padL - 4}" y="${padT + plotH / 2 + 3}" text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5">2k</text>
          <text x="${padL - 4}" y="${padT + plotH + 3}" text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5">0</text>

          <polyline points="${odPoints}" fill="none" stroke="#8E8E93" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="${titerPoints}" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

          ${peakVal > 0 ? `
            <circle cx="${peakX}" cy="${peakY}" r="3.6" fill="${strokeColor}" stroke="#FAF8F5" stroke-width="1.4"/>
            <text x="${Math.min(Number(peakX), w - 34)}" y="${Math.max(10, Number(peakY) - 6)}" text-anchor="middle" fill="${strokeColor}" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="600">${peakVal.toLocaleString()}</text>
          ` : ""}

          <text x="${toX(0)}" y="${h - 5}" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5">0h</text>
          <text x="${toX(2)}" y="${h - 5}" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5">8h</text>
          <text x="${toX(4)}" y="${h - 5}" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5">16h</text>
          <text x="${toX(6)}" y="${h - 5}" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5">24h</text>
        </svg>
      `;
    }

    function renderTuner(sim) {
      const installedIds = ["str", "phstat", "fedbatch", "recovery", "spray"].filter((id) => simState.installed.has(id));
      if (installedIds.length === 0) {
        els.unitSwitcher.innerHTML = "";
        els.tunerControls.innerHTML = `
          <div style="text-align: center; padding: 1.25rem 0.5rem;">
            <span class="sim-checklist-title" style="display: block; margin-bottom: 0.35rem;">No Units Online</span>
            <p class="sim-diag-msg">Install at least one unit on the flowsheet—or click <strong>Quick Demo</strong> above—to tune live parameters.</p>
          </div>
        `;
        renderKineticsChart(sim);
        return;
      }

      if (!simState.selectedUnitId || !simState.installed.has(simState.selectedUnitId)) {
        simState.selectedUnitId = installedIds[installedIds.length - 1];
      }

      const activeId = simState.selectedUnitId;
      els.unitSwitcher.innerHTML = installedIds.map((id) => {
        const eq = EQUIPMENT.find((e) => e.id === id);
        return `
          <button type="button" class="sim-unit-pill ${id === activeId ? "is-active" : ""}" data-tune-id="${id}">
            ${eq.shortName}
          </button>
        `;
      }).join("");

      els.unitSwitcher.querySelectorAll(".sim-unit-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          simState.selectedUnitId = btn.dataset.tuneId;
          renderTuner(computeSimulation());
          renderCanvas(computeSimulation());
        });
      });

      const eq = EQUIPMENT.find((e) => e.id === activeId);
      const p = simState.params;
      const fb = sim.feedback[activeId];
      let controlsHtml = "";

      if (activeId === "str") {
        controlsHtml = `
          <div class="sim-ctrl-group">
            <div class="sim-ctrl-row">
              <span class="sim-ctrl-label">Agitation Speed</span>
              <span id="s14-val-rpm" class="sim-ctrl-val ${sim.unitStatus.str}">${p.rpm} rpm</span>
            </div>
            <input id="s14-in-rpm" class="mono-slider" type="range" min="50" max="400" step="10" value="${p.rpm}" />
          </div>
        `;
      } else if (activeId === "phstat") {
        controlsHtml = `
          <div class="sim-ctrl-group">
            <div class="sim-ctrl-row">
              <span class="sim-ctrl-label">Target pH</span>
              <span id="s14-val-ph" class="sim-ctrl-val ${p.ph >= 5.5 && p.ph <= 6.0 ? "is-ok" : p.ph < 5.0 || p.ph > 6.4 ? "is-err" : "is-warn"}">pH ${p.ph.toFixed(1)}</span>
            </div>
            <input id="s14-in-ph" class="mono-slider" type="range" min="4.0" max="7.5" step="0.1" value="${p.ph}" />
          </div>
          <div class="sim-ctrl-group">
            <div class="sim-ctrl-row">
              <span class="sim-ctrl-label">Temperature</span>
              <span id="s14-val-temp" class="sim-ctrl-val ${p.temp >= 28 && p.temp <= 32 ? "is-ok" : p.temp > 35 ? "is-err" : "is-warn"}">${p.temp}°C</span>
            </div>
            <input id="s14-in-temp" class="mono-slider" type="range" min="20" max="42" step="1" value="${p.temp}" />
          </div>
        `;
      } else if (activeId === "fedbatch") {
        controlsHtml = `
          <div class="sim-ctrl-group">
            <span class="sim-ctrl-label" style="font-size: 0.72rem;">Substrate Source</span>
            <div class="sim-pill-select">
              <button type="button" class="sim-pill-opt ${p.substrate === "mrs" ? "is-selected" : ""}" data-sub="mrs">Lab MRS</button>
              <button type="button" class="sim-pill-opt ${p.substrate === "whey" ? "is-selected" : ""}" data-sub="whey">Cheese Whey</button>
              <button type="button" class="sim-pill-opt ${p.substrate === "molasses" ? "is-selected" : ""}" data-sub="molasses">Molasses+CSL</button>
            </div>
          </div>
          <div class="sim-ctrl-group">
            <span class="sim-ctrl-label" style="font-size: 0.72rem;">Feeding Mode</span>
            <div class="sim-pill-select" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
              <button type="button" class="sim-pill-opt ${p.feedMode === "batch" ? "is-selected" : ""}" data-mode="batch">Batch</button>
              <button type="button" class="sim-pill-opt ${p.feedMode === "fedbatch" ? "is-selected" : ""}" data-mode="fedbatch">pH-Stat Fed-Batch</button>
            </div>
          </div>
        `;
      } else if (activeId === "recovery") {
        controlsHtml = `
          <div class="sim-ctrl-group">
            <div class="sim-ctrl-row">
              <span class="sim-ctrl-label">Desorption pH</span>
              <span id="s14-val-desorb" class="sim-ctrl-val ${sim.unitStatus.recovery}">pH ${p.desorbPh.toFixed(1)} · ${sim.recoveryPct}% Rec.</span>
            </div>
            <input id="s14-in-desorb" class="mono-slider" type="range" min="1.5" max="6.0" step="0.1" value="${p.desorbPh}" />
          </div>
        `;
      } else if (activeId === "spray") {
        controlsHtml = `
          <div class="sim-ctrl-group">
            <div class="sim-ctrl-row">
              <span class="sim-ctrl-label">Inlet Air Temp</span>
              <span id="s14-val-inlet" class="sim-ctrl-val ${sim.unitStatus.spray}">${p.inletTemp}°C · ${(sim.potencyIUg / 1000).toFixed(0)}k IU/g</span>
            </div>
            <input id="s14-in-inlet" class="mono-slider" type="range" min="110" max="210" step="5" value="${p.inletTemp}" />
          </div>
        `;
      }

      els.tunerControls.innerHTML = `
        <div class="sim-tuner-head">
          <span class="sim-tuner-title">${eq.fullName}</span>
          <button id="s14-uninstall-btn" class="sim-uninstall-btn" type="button">Uninstall</button>
        </div>
        ${controlsHtml}
        <div class="sim-tuner-feedback ${fb.cls}">${fb.msg}</div>
      `;

      els.tunerControls.querySelector("#s14-uninstall-btn").addEventListener("click", () => uninstallUnit(activeId));

      const updateCanvasStatus = (nextSim) => {
        SLOTS.forEach((slot) => {
          const el = container.querySelector(`#s14-slot-${slot.id}`);
          const eq = EQUIPMENT.find((e) => e.slot === slot.id);
          const isFilled = eq && simState.installed.has(eq.id);
          if (!isFilled) return;
          const statusCls = nextSim.unitStatus[eq.id] || "";
          const isSelected = simState.selectedUnitId === eq.id && simState.activeTab === "tuner";
          el.className = `sim-slot is-filled ${statusCls} ${isSelected ? "is-selected" : ""}`;
          const dot = el.querySelector(".sim-status-dot");
          if (dot) dot.className = `sim-status-dot ${statusCls}`;
        });
        updatePipeStyles(nextSim);
        if (simState.installed.size === 5) {
          const specColor = nextSim.plantNominal ? "var(--status-ok)" : "var(--status-warn)";
          els.slot6.className = `sim-slot sim-slot-spec ${nextSim.plantNominal ? "is-complete" : ""}`;
          const numEl = els.slot6.querySelector(".sim-slot-num");
          const dotEl = els.slot6.querySelector(".sim-status-dot");
          const metEl = els.slot6.querySelector(".sim-spec-metrics");
          if (numEl) numEl.style.color = specColor;
          if (dotEl) dotEl.className = `sim-status-dot ${nextSim.plantNominal ? "is-ok" : "is-warn"}`;
          if (metEl) {
            metEl.style.color = specColor;
            metEl.innerHTML = `2.5% Pure Nisin (${nextSim.recoveryPct}% Rec.)<br>${nextSim.potencyIUg.toLocaleString()} IU/g<br>${nextSim.shelfMonths}-Mo Shelf Life`;
          }
        }
      };

      const bindSlider = (sel, key, parseFn) => {
        const input = els.tunerControls.querySelector(sel);
        if (!input) return;
        input.addEventListener("input", (e) => {
          simState.params[key] = parseFn(e.target.value);
          const nextSim = computeSimulation();
          renderTelemetry(nextSim);
          renderCoachBar(nextSim);
          updateCanvasStatus(nextSim);
          renderDiagnostics(nextSim);
          renderKineticsChart(nextSim);

          // Update live readout + feedback text smoothly without recreating the active <input>
          const fbEl = els.tunerControls.querySelector(".sim-tuner-feedback");
          const nextFb = nextSim.feedback[activeId];
          fbEl.className = `sim-tuner-feedback ${nextFb.cls}`;
          fbEl.textContent = nextFb.msg;

          if (key === "rpm") {
            const v = els.tunerControls.querySelector("#s14-val-rpm");
            v.textContent = `${simState.params.rpm} rpm`;
            v.className = `sim-ctrl-val ${nextSim.unitStatus.str}`;
          } else if (key === "ph") {
            const v = els.tunerControls.querySelector("#s14-val-ph");
            const phv = simState.params.ph;
            v.textContent = `pH ${phv.toFixed(1)}`;
            v.className = `sim-ctrl-val ${phv >= 5.5 && phv <= 6.0 ? "is-ok" : phv < 5.0 || phv > 6.4 ? "is-err" : "is-warn"}`;
          } else if (key === "temp") {
            const v = els.tunerControls.querySelector("#s14-val-temp");
            const tv = simState.params.temp;
            v.textContent = `${tv}°C`;
            v.className = `sim-ctrl-val ${tv >= 28 && tv <= 32 ? "is-ok" : tv > 35 ? "is-err" : "is-warn"}`;
          } else if (key === "desorbPh") {
            const v = els.tunerControls.querySelector("#s14-val-desorb");
            v.textContent = `pH ${simState.params.desorbPh.toFixed(1)} · ${nextSim.recoveryPct}% Rec.`;
            v.className = `sim-ctrl-val ${nextSim.unitStatus.recovery}`;
          } else if (key === "inletTemp") {
            const v = els.tunerControls.querySelector("#s14-val-inlet");
            v.textContent = `${simState.params.inletTemp}°C · ${(nextSim.potencyIUg / 1000).toFixed(0)}k IU/g`;
            v.className = `sim-ctrl-val ${nextSim.unitStatus.spray}`;
          }
        });
      };

      bindSlider("#s14-in-rpm", "rpm", (v) => parseInt(v, 10));
      bindSlider("#s14-in-ph", "ph", (v) => parseFloat(v));
      bindSlider("#s14-in-temp", "temp", (v) => parseInt(v, 10));
      bindSlider("#s14-in-desorb", "desorbPh", (v) => parseFloat(v));
      bindSlider("#s14-in-inlet", "inletTemp", (v) => parseInt(v, 10));

      els.tunerControls.querySelectorAll("[data-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          snapshotState();
          simState.params.substrate = btn.dataset.sub;
          renderAll();
        });
      });

      els.tunerControls.querySelectorAll("[data-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          snapshotState();
          simState.params.feedMode = btn.dataset.mode;
          renderAll();
        });
      });

      renderKineticsChart(sim);
    }

    function renderAll() {
      const sim = computeSimulation();
      renderTelemetry(sim);
      renderCoachBar(sim);
      renderDock();
      renderCanvas(sim);
      renderTabState();
      renderDiagnostics(sim);
      renderTuner(sim);
    }

    // Smart Canvas-Wide Drop Zone
    els.canvasBody.addEventListener("dragover", (e) => {
      e.preventDefault();
      els.canvasBody.classList.add("is-drag-over");
    });

    els.canvasBody.addEventListener("dragleave", (e) => {
      if (!els.canvasBody.contains(e.relatedTarget)) {
        els.canvasBody.classList.remove("is-drag-over");
      }
    });

    els.canvasBody.addEventListener("drop", (e) => {
      e.preventDefault();
      els.canvasBody.classList.remove("is-drag-over");
      setEmptyBaysHighlight(false);
      const equipId = e.dataTransfer.getData("text/plain");
      if (equipId) {
        installEquipment(equipId);
      }
    });

    SLOTS.forEach((slot) => {
      const el = container.querySelector(`#s14-slot-${slot.id}`);
      el.addEventListener("dragover", (e) => {
        e.preventDefault();
        el.classList.add("is-drag-target");
      });
      el.addEventListener("dragleave", () => {
        el.classList.remove("is-drag-target");
      });
      el.addEventListener("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();
        el.classList.remove("is-drag-target");
        els.canvasBody.classList.remove("is-drag-over");
        setEmptyBaysHighlight(false);
        const equipId = e.dataTransfer.getData("text/plain");
        if (equipId) {
          installEquipment(equipId);
        }
      });
    });

    els.tabDiag.addEventListener("click", () => {
      simState.activeTab = "diagnostics";
      renderTabState();
      renderCanvas(computeSimulation());
    });

    els.tabTuner.addEventListener("click", () => {
      simState.activeTab = "tuner";
      renderTabState();
      renderTuner(computeSimulation());
      renderCanvas(computeSimulation());
    });

    els.undoBtn.addEventListener("click", () => {
      if (!historyStack.length) return;
      simState = historyStack.pop();
      hidePopover();
      renderAll();
    });

    els.demoBtn.addEventListener("click", () => {
      hidePopover();
      loadQuickDemo();
    });

    els.resetBtn.addEventListener("click", () => {
      snapshotState();
      hidePopover();
      simState = createInitialState();
      lastAnimatedTiter = 0;
      renderAll();
    });

    const onDocKeyDown = (e) => {
      if (e.key === " ") {
        e.stopPropagation();
      }
    };
    document.addEventListener("keydown", onDocKeyDown, true);

    const ro = new ResizeObserver(() => drawPipeGeometry());
    ro.observe(els.flowWrap);

    simState = createInitialState();
    renderAll();

    return () => {
      document.removeEventListener("keydown", onDocKeyDown, true);
      ro.disconnect();
      if (titerAnimFrame) cancelAnimationFrame(titerAnimFrame);
    };
  },
});
