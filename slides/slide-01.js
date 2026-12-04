/* ==========================================================================
   Slide 01: Title Slide — Microbial Production of Nisin
   ========================================================================== */

window.registerSlide({
  id: 1,
  act: "Act I — The Problem & The Molecule",
  title: "Microbial Production of Nisin",
  speaker: "Both",
  render: () => `
    <div class="slide-inner slide-title-opener">
      <div class="opener-main">
        <!-- Left Column: Editorial Typography -->
        <div class="opener-copy">
          <div class="opener-eyebrow-row reveal">
            <span class="eyebrow">Act I · Industrial Biotechnology</span>
            <span class="opener-eyebrow-rule" aria-hidden="true"></span>
          </div>

          <h1 class="hero-headline reveal reveal-d1">
            Microbial Production of Nisin
          </h1>

          <p class="opener-subtitle reveal reveal-d2">
            From Natural Antimicrobial Peptide to Industrial Bioprocess
          </p>

          <div class="opener-tags reveal reveal-d3" aria-label="Key peptide attributes">
            <span class="opener-pill">Class I Lantibiotic</span>
            <span class="opener-pill">E234 · FDA GRAS</span>
            <span class="opener-pill">34 AA · 5 Thioether Rings</span>
          </div>
        </div>

        <!-- Right Column: Bespoke Minimalist SVG of Nisin's 5 Thioether Rings -->
        <div class="opener-visual reveal reveal-d2">
          <div class="nisin-motif-frame">
            <svg
              class="nisin-motif-svg"
              viewBox="0 0 480 310"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Minimalist schematic of Nisin's 5 intramolecular thioether rings (A through E)"
            >
              <!-- Subtle coordinate baseline -->
              <line x1="20" y1="195" x2="460" y2="195" stroke="#E5E0D8" stroke-width="1" stroke-dasharray="3 4" />

              <!-- Peptide backbone path -->
              <path
                d="M44 195 H436"
                stroke="#111111"
                stroke-width="1.5"
                stroke-linecap="round"
              />

              <!-- N-terminus marker cleanly below terminal node -->
              <circle cx="44" cy="195" r="3" fill="#111111" />
              <line x1="44" y1="199" x2="44" y2="234" stroke="#C9C3B8" stroke-width="1" />
              <text x="44" y="248" text-anchor="start" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="9.5" letter-spacing="0.8">N-TERM (Ile1)</text>

              <!-- Ring A (Lan: Ala3–Ala7) -->
              <path
                class="draw-ring draw-ring-1"
                d="M72 195 C72 135, 128 135, 128 195"
                stroke="#111111"
                stroke-width="1.6"
                fill="#FFFFFF"
                fill-opacity="0.55"
              />
              <g class="soft-breathe">
                <circle cx="100" cy="150" r="11" fill="#FAF8F5" stroke="#C9C3B8" stroke-width="1" />
                <text x="100" y="153.5" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="600">A</text>
              </g>
              <text x="100" y="214" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="9">Lan</text>

              <!-- Ring B (MeLan: Abu8–Ala11) -->
              <path
                class="draw-ring draw-ring-2"
                d="M140 195 C140 145, 188 145, 188 195"
                stroke="#111111"
                stroke-width="1.6"
                fill="#FFFFFF"
                fill-opacity="0.55"
              />
              <g class="soft-breathe" style="animation-delay: 0.4s;">
                <circle cx="164" cy="158" r="11" fill="#FAF8F5" stroke="#C9C3B8" stroke-width="1" />
                <text x="164" y="161.5" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="600">B</text>
              </g>
              <text x="164" y="214" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="9">MeLan</text>

              <!-- Ring C (MeLan: Abu13–Ala19) -->
              <path
                class="draw-ring draw-ring-3"
                d="M200 195 C200 122, 270 122, 270 195"
                stroke="#111111"
                stroke-width="1.6"
                fill="#FFFFFF"
                fill-opacity="0.55"
              />
              <g class="soft-breathe" style="animation-delay: 0.8s;">
                <circle cx="235" cy="140" r="11" fill="#FAF8F5" stroke="#C9C3B8" stroke-width="1" />
                <text x="235" y="143.5" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="600">C</text>
              </g>
              <text x="235" y="214" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="9">MeLan</text>

              <!-- Flexible Hinge Region (Asn20–Met21–Lys22) -->
              <line x1="278" y1="195" x2="308" y2="195" stroke="#FAF8F5" stroke-width="4" />
              <path
                d="M276 195 Q285 188, 294 195 T312 195"
                stroke="#57575A"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <text x="294" y="226" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="9" letter-spacing="0.6">HINGE</text>

              <!-- Interlocked Rings D & E (C-terminal pore-forming domain) -->
              <path
                class="draw-ring draw-ring-4"
                d="M320 195 C320 130, 380 130, 380 195"
                stroke="#111111"
                stroke-width="1.6"
                fill="#FFFFFF"
                fill-opacity="0.45"
              />
              <g class="soft-breathe" style="animation-delay: 1.2s;">
                <circle cx="346" cy="146" r="11" fill="#FAF8F5" stroke="#C9C3B8" stroke-width="1" />
                <text x="346" y="149.5" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="600">D</text>
              </g>

              <path
                class="draw-ring draw-ring-5"
                d="M350 195 C350 112, 418 112, 418 195"
                stroke="#57575A"
                stroke-width="1.5"
                fill="none"
              />
              <g class="soft-breathe" style="animation-delay: 1.6s;">
                <circle cx="392" cy="134" r="11" fill="#FAF8F5" stroke="#C9C3B8" stroke-width="1" />
                <text x="392" y="137.5" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="600">E</text>
              </g>
              <text x="369" y="214" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="9">D/E Interlocked</text>

              <!-- C-terminus marker cleanly below terminal node -->
              <circle cx="436" cy="195" r="3" fill="#111111" />
              <line x1="436" y1="199" x2="436" y2="234" stroke="#C9C3B8" stroke-width="1" />
              <text x="436" y="248" text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="9.5" letter-spacing="0.8">C-TERM (Lys34)</text>

              <!-- Domain Brackets -->
              <path d="M72 78 V70 H270 V78" stroke="#C9C3B8" stroke-width="1" />
              <text x="171" y="62" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="9.5" letter-spacing="1">LIPID II BINDING DOMAIN</text>

              <path d="M320 78 V70 H418 V78" stroke="#C9C3B8" stroke-width="1" />
              <text x="369" y="62" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="9.5" letter-spacing="1">PORE DOMAIN</text>

              <!-- Sulfur bridge nodes on backbone -->
              <circle cx="72" cy="195" r="2.5" fill="#111111" />
              <circle cx="128" cy="195" r="2.5" fill="#111111" />
              <circle cx="140" cy="195" r="2.5" fill="#111111" />
              <circle cx="188" cy="195" r="2.5" fill="#111111" />
              <circle cx="200" cy="195" r="2.5" fill="#111111" />
              <circle cx="270" cy="195" r="2.5" fill="#111111" />
              <circle cx="320" cy="195" r="2.5" fill="#111111" />
              <circle cx="350" cy="195" r="2.5" fill="#57575A" />
              <circle cx="380" cy="195" r="2.5" fill="#111111" />
              <circle cx="418" cy="195" r="2.5" fill="#57575A" />
            </svg>
            <p class="nisin-motif-caption">
              LANTHIONINE (LAN) &amp; β-METHYLLANTHIONINE (MeLan) TOPOLOGY
            </p>
          </div>
        </div>
      </div>

      <!-- Footer Metadata (4 Balanced Columns) -->
      <footer class="opener-footer reveal reveal-d4" aria-label="Presentation metadata">
        <div class="meta-item">
          <span class="meta-label">Presenters</span>
          <span class="meta-value">Nima Hajizadeh &amp; Ilia Sakhi</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Course</span>
          <span class="meta-value">Microbial Biotechnology</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Instructor</span>
          <span class="meta-value">Dr. Reyhaneh Papiran</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Institution</span>
          <span class="meta-value">Kharazmi University</span>
        </div>
      </footer>
    </div>
  `,
});
