/* ==========================================================================
   Slide 26: Key Takeaways, Verified References & Q&A
   ========================================================================== */

window.registerSlide({
  id: 26,
  act: "Act V — Applications, Challenges & The Future",
  title: "Key Takeaways, References & Q&A",
  speaker: "Both",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(1.1rem, 2.3vh, 1.65rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act V · Synthesis &amp; Closing</span>
        <h1 class="slide-title">Microbial Production of Nisin — Key Takeaways</h1>
        <p class="slide-subtitle">
          From a 34-residue <em>Lactococcus lactis</em> lantibiotic to one of industrial biotechnology&apos;s cleanest food and biomedical platforms.
        </p>
      </header>

      <!-- 3 Distilled Editorial Takeaways -->
      <section class="grid-3" style="gap: clamp(1rem, 1.8vw, 1.4rem);" aria-label="Three core presentation takeaways">
        <article class="card stat-card reveal reveal-d1" style="padding: 1.35rem 1.45rem; gap: 0.65rem;">
          <div class="stat-card-top">
            <span class="stat-tag">01 · Science</span>
            <span class="opener-pill">Acts I–II</span>
          </div>
          <h2 class="stat-title" style="font-size: 1.12rem;">Nature&apos;s Blueprint</h2>
          <p class="stat-desc" style="font-size: 0.88rem; line-height: 1.52;">
            Nisin (E234) pairs nanomolar <strong>Lipid II</strong> docking and dual pore-forming potency with clean human proteolytic digestion—giving industry a safe, non-toxic biological shield.
          </p>
        </article>

        <article class="card stat-card reveal reveal-d2" style="padding: 1.35rem 1.45rem; gap: 0.65rem;">
          <div class="stat-card-top">
            <span class="stat-tag">02 · Bioprocessing</span>
            <span class="opener-pill">Acts III–IV</span>
          </div>
          <h2 class="stat-title" style="font-size: 1.12rem;">Engineering Makes It Real</h2>
          <p class="stat-desc" style="font-size: 0.88rem; line-height: 1.52;">
            Mastering lactic-acid pH stress, agro-waste economics, pH-dependent cell-wall adsorption, and IU/g standardization turns lab biology into commercial <strong>Nisaplin®</strong>.
          </p>
        </article>

        <article class="card stat-card reveal reveal-d3" style="padding: 1.35rem 1.45rem; gap: 0.65rem;">
          <div class="stat-card-top">
            <span class="stat-tag">03 · Horizon</span>
            <span class="opener-pill">Act V</span>
          </div>
          <h2 class="stat-title" style="font-size: 1.12rem;">The Next Decade</h2>
          <p class="stat-desc" style="font-size: 0.88rem; line-height: 1.52;">
            Tail-engineered variants, nanocarriers, EDTA Hurdle Tech, and AI-guided bioprocessing are expanding Nisin from dairy spreads into global clean-label and therapeutic frontiers.
          </p>
        </article>
      </section>

      <!-- Questions & Discussion Closing Hero Card -->
      <section class="card reveal reveal-d4" style="padding: 1.5rem 1.85rem; background: #FFFFFF; border-top: 2px solid #111111; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div>
          <span class="eyebrow" style="display: block; margin-bottom: 0.25rem;">Thank You · Speaker 1 &amp; Speaker 2</span>
          <h2 style="font-size: clamp(1.55rem, 2.3vw, 2rem); font-weight: 700; letter-spacing: -0.025em; color: #111111; line-height: 1.15;">
            Questions &amp; Discussion
          </h2>
          <p style="font-size: 0.86rem; color: var(--ink-secondary); margin-top: 0.3rem;">
            Press <span style="font-family: var(--font-mono); font-size: 0.78rem; padding: 0.1rem 0.4rem; background: var(--bg-subtle); border: 1px solid var(--border-hairline); border-radius: 5px;">G</span> to jump to any slide, or inspect our full verified literature log below.
          </p>
        </div>

        <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
          <button id="s26-open-bib" type="button" style="appearance: none; border: 1px solid #111111; background: #111111; color: #FFFFFF; font-family: var(--font-sans); font-size: 0.84rem; font-weight: 500; padding: 0.65rem 1.15rem; border-radius: 999px; cursor: pointer;">
            View Verified Bibliography
          </button>
          <button id="s26-restart-btn" type="button" style="appearance: none; border: 1px solid var(--border-hairline); background: var(--bg-canvas); color: #111111; font-family: var(--font-sans); font-size: 0.84rem; font-weight: 500; padding: 0.65rem 1.15rem; border-radius: 999px; cursor: pointer;">
            Restart Presentation
          </button>
        </div>
      </section>
    </div>

    <!-- Verified Bibliography Overlay Modal (Hidden by Default) -->
    <div id="s26-bib-modal" class="grid-modal is-hidden" role="dialog" aria-modal="true" aria-labelledby="s26-bib-title">
      <div id="s26-bib-backdrop" class="grid-modal-backdrop"></div>
      <div class="grid-modal-panel" style="max-width: 960px; max-height: 84vh;">
        <div class="grid-modal-header">
          <div>
            <span class="eyebrow" style="display: block; margin-bottom: 0.2rem;">Complete Literature Verification Log</span>
            <h2 id="s26-bib-title" style="font-size: 1.28rem; font-weight: 700; color: #111111;">Verified Peer-Reviewed &amp; Regulatory References</h2>
          </div>
          <button id="s26-bib-close" type="button" class="icon-btn" aria-label="Close bibliography modal">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
              <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" />
            </svg>
          </button>
        </div>

        <div style="overflow-y: auto; padding: 1.45rem 2rem 1.85rem; display: flex; flex-direction: column; gap: 1.15rem; font-size: 0.82rem; line-height: 1.5; color: var(--ink-secondary);">
          <section>
            <h3 style="font-family: var(--font-mono); font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.08em; color: #111111; margin-bottom: 0.4rem;">Act I · Food Safety Crisis, Chemical Limits &amp; Discovery</h3>
            <ul style="padding-left: 1.15rem; display: flex; flex-direction: column; gap: 0.3rem;">
              <li><strong>FAO (2011; 2014).</strong> <em>Global food losses and food waste</em> &amp; <em>Food Wastage Footprint: Full-Cost Accounting</em>. (~1/3 food lost; ~$750B producer / $1T+ full cost).</li>
              <li><strong>US FDA (2012; 2006/2022).</strong> <em>Bad Bug Book</em> (2nd ed.); <em>Low-Acid Canned Food Standards</em> (21 CFR 113); <em>Benzene in Beverages</em>; <strong>USDA-FSIS (2014)</strong> 9 CFR 430 (<em>L. monocytogenes</em>).</li>
              <li><strong>Griffiths, M. W., &amp; Schraft, H. (2017).</strong> <em>Bacillus cereus Food Poisoning.</em> Academic Press; <strong>EFSA ANS Panel (2017).</strong> <em>Nitrites (E 249–250)</em>, EFSA J. 15(6):e04786.</li>
              <li><strong>Rogers &amp; Whittier (1928)</strong> J. Bacteriol. 16:211; <strong>Mattick &amp; Hirsch (1947)</strong> The Lancet 250:5–8; <strong>Heinemann &amp; Williams (1966)</strong> J. Dairy Sci. 49:312; <strong>JECFA (1969)</strong> WHO TRS 430; <strong>Jarvis &amp; Mahoney (1969)</strong> J. Dairy Sci. 52:1448.</li>
            </ul>
          </section>

          <section>
            <h3 style="font-family: var(--font-mono); font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.08em; color: #111111; margin-bottom: 0.4rem;">Act II · Structure, pH Rule, Lipid II Mechanism &amp; Genetics</h3>
            <ul style="padding-left: 1.15rem; display: flex; flex-direction: column; gap: 0.3rem;">
              <li><strong>Gross, E., &amp; Morell, J. L. (1971).</strong> <em>The structure of nisin.</em> J. Am. Chem. Soc. 93(18):4634–4635. (34 AA, ~3,354 Da, Rings A–E).</li>
              <li><strong>Hsu, S. T. D., et al. (2004).</strong> <em>The nisin–lipid II complex reveals a pyrophosphate cage.</em> Nat. Struct. Mol. Biol. 11(10):963–967.</li>
              <li><strong>Mulders, J. W., et al. (1991)</strong> Eur. J. Biochem. 201:581 (Nisin Z His27Asn); <strong>Rollema, H. S., et al. (1995)</strong> Appl. Environ. Microbiol. 61:2873; <strong>Davies, E. A., et al. (1998)</strong> (pH 3 thermal stability).</li>
              <li><strong>Breukink, E., et al. (1999)</strong> Science 286:2361; <strong>Hasper, H. E., et al. (2004)</strong> Biochemistry 43:11567 (8 Nisin : 4 Lipid II pore stoichiometry).</li>
              <li><strong>Kleerebezem, M., et al. (1997)</strong> Appl. Environ. Microbiol. 63:4581; <strong>Kuipers, O. P., et al. (1995)</strong> J. Biol. Chem. 270:27299; <strong>de Ruyter, P. G., et al. (1996)</strong> J. Bacteriol. (<em>PnisA</em>, <em>PnisR</em>, <em>PnisF</em>); <strong>Lubelski, J., et al. (2008)</strong> Cell. Mol. Life Sci. 65:455 (<em>nisABTCIPRKFEG</em>).</li>
              <li><strong>Stein, T., et al. (2003).</strong> <em>Immunity genes nisI and nisFEG.</em> J. Biol. Chem. 278(1):89–94.</li>
            </ul>
          </section>

          <section>
            <h3 style="font-family: var(--font-mono); font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.08em; color: #111111; margin-bottom: 0.4rem;">Acts III–IV · Bioprocess Engineering, Nisaplin® &amp; Global Production</h3>
            <ul style="padding-left: 1.15rem; display: flex; flex-direction: column; gap: 0.3rem;">
              <li><strong>de Arauz, L. J., et al. (2009)</strong> Trends Food Sci. Technol. 20:146–154; <strong>De Vuyst, L., &amp; Vandamme, E. J. (1992)</strong> J. Gen. Microbiol. 138:571–578; <strong>Guerra &amp; Pastrana (2002)</strong>; <strong>Amiali et al. (1998)</strong>; <strong>Malaczewska &amp; Kaczorek-Łukowska (2021)</strong>.</li>
              <li><strong>Yang, R., Johnson, M. C., &amp; Ray, B. (1992)</strong> Appl. Environ. Microbiol. 58:3355 (Acid cell-wall desorption); <strong>Pongtharangkul &amp; Demirci (2004; 2006)</strong>.</li>
              <li><strong>Tramer, J., &amp; Fowler, G. G. (1964)</strong> J. Sci. Food Agric. 15:522 (40 IU = 1 µg standard); <strong>Delves-Broughton, J. (1990; 1996)</strong> (Nisaplin® lineage &amp; uses).</li>
              <li><strong>Juturu, V., &amp; Wu, J. C. (2018)</strong> Biotechnol. Adv. 36:2187; <strong>Liu, X., et al. (2005)</strong> Biotechnol. Bioeng. 40:13 (FBB); <strong>Liu, W., et al. (2010)</strong> (Foam ISPR); <strong>Jozala, A. F., et al. (2008)</strong> (ATPS).</li>
            </ul>
          </section>

          <section>
            <h3 style="font-family: var(--font-mono); font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.08em; color: #111111; margin-bottom: 0.4rem;">Act V · Applications, Limits &amp; Next-Generation Frontiers</h3>
            <ul style="padding-left: 1.15rem; display: flex; flex-direction: column; gap: 0.3rem;">
              <li><strong>EFSA ANS Panel (2017)</strong> EFSA J. 15(12):5063; <strong>EU Reg. 1333/2008</strong>; <strong>US FDA 21 CFR 184.1538</strong>; <strong>Ogden, K. (1986)</strong> J. Inst. Brew. 92:379.</li>
              <li><strong>Shin, J. M., et al. (2016)</strong> J. Appl. Microbiol. 120:1449; <strong>Sears, P. M., et al. (1992)</strong> J. Dairy Sci. 75:3185 (Wipe Out® / Mast Out®); <strong>Joo et al. (2012)</strong> &amp; <strong>Kamarajan et al. (2015)</strong> (HNSCC CHAC1).</li>
              <li><strong>Helander &amp; Mattila-Sandholm (2000)</strong> Int. J. Food Microbiol. 60:153 (LPS barrier); <strong>Rose, N. L., et al. (1999)</strong> J. Food Sci. 64(4):759 (Meat glutathione); <strong>Cleveland et al. (2001)</strong>.</li>
              <li><strong>Field, D., et al. (2008)</strong> Mol. Microbiol. 69:218 (N20P, M21V, K22T); <strong>Zhou, L., et al. (2016)</strong> Front. Cell Dev. Biol. 4:7 (Apidaecin tails); <strong>Weixler, D., et al. (2022)</strong> Microb. Cell Fact. 21:11 (<em>C. glutamicum</em>); <strong>Liu, R., et al. (2020)</strong> Adv. Sci. 7:2001616 (CFPS).</li>
              <li><strong>Imran, M., et al. (2015; 2018)</strong> LWT 62:341 &amp; 96:98 (Nanoliposomes); <strong>Stevens, K. A., et al. (1991)</strong> Appl. Environ. Microbiol. 57:3613 (Nisin + EDTA hurdle).</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  `,
  onMount: (container) => {
    const openBtn = container.querySelector("#s26-open-bib");
    const restartBtn = container.querySelector("#s26-restart-btn");
    const modal = container.querySelector("#s26-bib-modal");
    const backdrop = container.querySelector("#s26-bib-backdrop");
    const closeBtn = container.querySelector("#s26-bib-close");

    if (modal) {
      document.body.appendChild(modal);
    }

    const setOpen = (show) => {
      if (modal) modal.classList.toggle("is-hidden", !show);
    };

    const onOpen = () => setOpen(true);
    const onClose = () => setOpen(false);
    const onRestart = () => {
      window.location.hash = "#slide-1";
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape" && modal && !modal.classList.contains("is-hidden")) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
      }
    };

    openBtn?.addEventListener("click", onOpen);
    closeBtn?.addEventListener("click", onClose);
    backdrop?.addEventListener("click", onClose);
    restartBtn?.addEventListener("click", onRestart);
    document.addEventListener("keydown", onKeyDown, true);

    return () => {
      openBtn?.removeEventListener("click", onOpen);
      closeBtn?.removeEventListener("click", onClose);
      backdrop?.removeEventListener("click", onClose);
      restartBtn?.removeEventListener("click", onRestart);
      document.removeEventListener("keydown", onKeyDown, true);
      modal?.remove();
    };
  },
});
