/* ==========================================================================
   Slide 24: Future Frontier 1 — Protein Engineering & New Hosts
   ========================================================================== */

window.registerSlide({
  id: 24,
  act: "Act V — Applications, Challenges & The Future",
  title: "Future Frontier 1 — Protein Engineering & New Hosts",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.9rem, 1.85vh, 1.3rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act V · Future Frontier 01</span>
        <h1 class="slide-title">Protein Engineering &amp; Next-Gen Expression Hosts</h1>
        <p class="slide-subtitle">
          Directly resolving Slide 23 bottlenecks (01, 02 &amp; 04) by redesigning Nisin&apos;s hinge and C-terminus while moving beyond native <em>L. lactis</em> limits.
        </p>
      </header>

      <section class="grid-2" style="gap: clamp(1rem, 2vw, 1.5rem); align-items: stretch;">
        <!-- Column 1: Bioengineered Nisin Variants -->
        <div class="card reveal reveal-d1" style="padding: 1.25rem 1.4rem; display: flex; flex-direction: column; gap: 0.9rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-hairline); padding-bottom: 0.65rem;">
            <div>
              <span class="stat-tag" style="display: block;">Track 01 · Molecule Design</span>
              <h2 class="stat-title" style="font-size: 1.12rem;">Bioengineered Nisin Variants</h2>
            </div>
            <span class="opener-pill">Bottlenecks 01 &amp; 02</span>
          </div>

          <!-- Hinge Engineering Block -->
          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.85rem 1rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.35rem;">
              <span style="font-size: 0.92rem; font-weight: 600; color: var(--ink-primary);">Hinge-Region Saturation Mutagenesis</span>
              <span class="matrix-pill">Asn20–Met21–Lys22</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.45;">
              Single-residue hinge edits—notably <strong>N20P</strong>, <strong>M21V</strong> (Nisin V), and <strong>K22T</strong> (Nisin T) from the Field/Hill/Ross labs—boost potency against MRSA &amp; <em>Listeria</em> while improving protease resilience and neutral-pH diffusion.
            </p>
          </div>

          <!-- C-Terminal Tail Fusion Block + Minimalist LPS Breach SVG -->
          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.85rem 1rem; display: flex; flex-direction: column; gap: 0.6rem; flex: 1; justify-content: space-between;">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.3rem;">
                <span style="font-size: 0.92rem; font-weight: 600; color: var(--ink-primary);">C-Terminal Tail Fusions (Breaching LPS)</span>
                <span class="matrix-pill">Kuipers Lab</span>
              </div>
              <p style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.45;">
                Appending short anti-Gram-negative motifs (such as <strong>apidaecin 1b</strong>–derived C-terminal tails) enables Nisin hybrids to cross the outer membrane of <em>E. coli</em> &amp; <em>Salmonella</em>.
              </p>
            </div>

            <svg viewBox="0 0 380 86" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Native Nisin blocked by LPS versus C-terminal tail-fused Nisin breaching outer membrane">
              <!-- Native Nisin side -->
              <rect x="6" y="6" width="176" height="74" rx="8" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.2" />
              <text x="94" y="21" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="600">NATIVE NISIN</text>
              <rect x="24" y="46" width="140" height="12" rx="3" fill="#111111" />
              <text x="94" y="54.5" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="6.8">LPS Outer Layer</text>
              <circle cx="94" cy="34" r="5" fill="#111111" />
              <path d="M104 34 H116 L112 30 M116 34 L112 38" stroke="#B91C1C" stroke-width="1.3" stroke-linecap="round" />
              <text x="94" y="72" text-anchor="middle" fill="#B91C1C" font-family="'JetBrains Mono', monospace" font-size="7">Blocked Outside</text>

              <!-- Tail-Fused Nisin side -->
              <rect x="198" y="6" width="176" height="74" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.3" />
              <text x="286" y="21" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="600">TAIL-FUSED HYBRID</text>
              <rect x="216" y="46" width="58" height="12" rx="3" fill="#111111" />
              <rect x="298" y="46" width="58" height="12" rx="3" fill="#111111" />
              <circle cx="286" cy="34" r="5" fill="#111111" />
              <path d="M291 34 Q298 31 302 36" stroke="#1E6F50" stroke-width="1.8" stroke-linecap="round" />
              <path class="anim-pipe-march" d="M286 40 V65" stroke="#1E6F50" stroke-width="1.6" />
              <text x="286" y="74" text-anchor="middle" fill="#1E6F50" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="600">Crosses LPS → Lipid II</text>
            </svg>
          </div>
        </div>

        <!-- Column 2: Next-Generation Expression Hosts -->
        <div class="card reveal reveal-d2" style="padding: 1.25rem 1.4rem; display: flex; flex-direction: column; gap: 0.9rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-hairline); padding-bottom: 0.65rem;">
            <div>
              <span class="stat-tag" style="display: block;">Track 02 · Chassis Engineering</span>
              <h2 class="stat-title" style="font-size: 1.12rem;">Next-Generation Expression Hosts</h2>
            </div>
            <span class="opener-pill">Bottleneck 04</span>
          </div>

          <!-- Heterologous Hosts -->
          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.85rem 1rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.35rem;">
              <span style="font-size: 0.92rem; font-weight: 600; color: var(--ink-primary);">Heterologous Industrial Production</span>
              <span class="matrix-pill">nisA/B/C Expression</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.45;">
              Co-expressing <em>nisA/B/C</em> in high-density chassis—<em>E. coli</em> for pharma-grade variants, <em>Corynebacterium glutamicum</em> (secreting inactive prenisin cleanly for <em>in vitro</em> NisP activation), or yeast hosts—bypasses native <em>L. lactis</em> self-immunity and titer ceilings.
            </p>
          </div>

          <!-- Cell-Free Protein Synthesis (CFPS) + Mini Pipeline SVG -->
          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.85rem 1rem; display: flex; flex-direction: column; gap: 0.6rem; flex: 1; justify-content: space-between;">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.3rem;">
                <span style="font-size: 0.92rem; font-weight: 600; color: var(--ink-primary);">Cell-Free Protein Synthesis (CFPS)</span>
                <span class="matrix-pill">Zero Host Toxicity</span>
              </div>
              <p style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.45;">
                Lysate-based cell-free synthesis prototypes hundreds of novel lanthipeptide analogs in days without killing a living cell—unlocking mutants (e.g., anti-Gram-negative <strong>M5</strong>) for downstream scale-up.
              </p>
            </div>

            <svg viewBox="0 0 380 86" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cell-free protein synthesis pipeline from DNA templates through NisB/C maturation to variant screening">
              <rect x="6" y="6" width="368" height="74" rx="8" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.2" />
              <rect x="20" y="23" width="84" height="40" rx="7" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />
              <text x="62" y="40" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.8" font-weight="600">DNA Library</text>
              <text x="62" y="53" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="6.8">100s Variants</text>

              <path class="anim-pipe-march" d="M104 43 H138" stroke="#111111" stroke-width="1.4" />

              <rect x="138" y="23" width="104" height="40" rx="7" fill="#111111" />
              <text x="190" y="40" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.8" font-weight="600">Lysate + NisB/C</text>
              <text x="190" y="53" text-anchor="middle" fill="#D4D0C8" font-family="'JetBrains Mono', monospace" font-size="6.8">No Living Membrane</text>

              <path class="anim-pipe-march" d="M242 43 H276" stroke="#111111" stroke-width="1.4" />

              <rect x="276" y="23" width="84" height="40" rx="7" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />
              <text x="318" y="40" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.8" font-weight="600">Rapid Screen</text>
              <text x="318" y="53" text-anchor="middle" fill="#1E6F50" font-family="'JetBrains Mono', monospace" font-size="6.8">Variant Hits</text>
            </svg>
          </div>
        </div>
      </section>

      <p class="slide-source reveal reveal-d3">
        Sources: Field et al. (2008) Mol. Microbiol. (N20P, M21V, K22T); Zhou et al. (2016) Front. Cell Dev. Biol. (Apidaecin tails); Weixler et al. (2022) Microb. Cell Fact. (C. glutamicum); Liu et al. (2020) Adv. Sci. (CFPS).
      </p>
    </div>
  `,
});
