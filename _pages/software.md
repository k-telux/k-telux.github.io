---
layout: editorial
title: Software
permalink: /software/
kicker: SOFTWARE / OPEN SOURCE
lede: OpticalModeler builds editable 3D optical benches from a schematic or lab photos. Explore a pump–probe experiment, twist a moiré lattice or write a formula in the browser.
card: software
---

<link rel="stylesheet" href="/assets/horizon/software.css?v=software-3">
<link rel="stylesheet" href="/assets/horizon/tools.css?v=tools-5">

<nav class="page-links" aria-label="On this page"><a href="#optical-modeler">OpticalModeler</a><a href="#skills">More Agent Skills</a><a href="#try">Try it in the browser</a><a href="#projects">Smaller projects</a></nav>

<section class="om" id="optical-modeler" aria-labelledby="om-title" data-om>
  <div class="om-stage">
    <picture class="om-backdrop" aria-hidden="true">
      <img src="/assets/horizon/software/opticalmodeler-hero-1920.webp" srcset="/assets/horizon/software/opticalmodeler-hero-1200.webp 1200w, /assets/horizon/software/opticalmodeler-hero-1920.webp 1920w" sizes="100vw" alt="" width="1920" height="900" fetchpriority="high">
    </picture>
    <div class="om-copy">
      <p class="om-kicker"><span class="om-pulse" aria-hidden="true"></span>Agent Skill for coding agents · v2.1.0</p>
      <h2 id="om-title">OpticalModeler</h2>
      <p class="om-tagline">Build an <span>editable optical bench</span> in Blender</p>
      <span class="om-beam" aria-hidden="true"><svg viewBox="0 0 600 24" preserveAspectRatio="none"><defs><linearGradient id="om-beam-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="12" x2="600" y2="12"><stop offset="0" stop-color="#6fe3ff"/><stop offset=".55" stop-color="#b48cff"/><stop offset="1" stop-color="#ff6f7d"/></linearGradient></defs><path class="om-beam-line" d="M0 12 H600" pathLength="1"/></svg><i class="om-photon"></i></span>
      <p class="om-lede">Give your coding agent a schematic or photos of a setup. OpticalModeler guides it to a 3D model you can edit, traces the light through every opening, follows each mount down to the table, and lists what still has to be measured.</p>
      <ul class="om-stats" aria-label="Repository facts">
        <li><span aria-hidden="true">★</span> <b data-stars="k-telux/OpticalModeler">145</b> stars</li>
        <li>Python</li><li>Blender</li><li>MIT license</li>
      </ul>
      <div class="om-actions">
        <a class="om-button" href="https://github.com/k-telux/OpticalModeler">View on GitHub <span aria-hidden="true">↗</span></a>
        <div class="om-terminal"><span class="om-prompt" aria-hidden="true">$</span><code id="om-install">npx skills add k-telux/OpticalModeler</code><button type="button" class="om-copy-button" data-copy="#om-install" aria-label="Copy the install command">Copy</button></div>
      </div>
    </div>
  </div>

  <div class="om-body">
    <div class="om-modes" data-tabs>
      <div class="om-section-heading"><h3>Five kinds of work</h3><p>What you supply, and what you get back.</p></div>
      <div class="om-tablist" role="tablist" aria-label="OpticalModeler work modes">
        <button type="button" role="tab" id="om-tab-design" aria-controls="om-panel-design">Design</button>
        <button type="button" role="tab" id="om-tab-reconstruct" aria-controls="om-panel-reconstruct">Reconstruct</button>
        <button type="button" role="tab" id="om-tab-correct" aria-controls="om-panel-correct">Correct</button>
        <button type="button" role="tab" id="om-tab-audit" aria-controls="om-panel-audit">Audit</button>
        <button type="button" role="tab" id="om-tab-present" aria-controls="om-panel-present">Present</button>
        <span class="om-tab-indicator" aria-hidden="true"></span>
      </div>
      <div class="om-panel" role="tabpanel" id="om-panel-design" aria-labelledby="om-tab-design"><p class="om-goal">Design a new measurement</p><p>Give the source, the sample and the detectors. You get a new layout with every branch in place.</p></div>
      <div class="om-panel" role="tabpanel" id="om-panel-reconstruct" aria-labelledby="om-tab-reconstruct"><p class="om-goal">Rebuild a setup from a diagram or photos</p><p>Give the drawing or the photos. You get a 3D bench in which each part is marked as confirmed, inferred or proposed.</p></div>
      <div class="om-panel" role="tabpanel" id="om-panel-correct" aria-labelledby="om-tab-correct"><p class="om-goal">Change part of an existing model</p><p>Say what stays fixed and what may move. The rest of the bench is left as it was.</p></div>
      <div class="om-panel" role="tabpanel" id="om-panel-audit" aria-labelledby="om-tab-audit"><p class="om-goal">Check a saved scene</p><p>Give the file and what it has to meet. You get a list of findings measured on the saved geometry; the file is not changed.</p></div>
      <div class="om-panel" role="tabpanel" id="om-panel-present" aria-labelledby="om-tab-present"><p class="om-goal">Make a figure</p><p>Give a finished scene and a view. You get a separate copy with its own camera and lights, and the optics unchanged.</p></div>
    </div>

    <div class="om-pillars">
      <article class="om-pillar" data-reveal><span class="om-pillar-index">01</span><h3>The optical path</h3><p>Light is followed from the source to each detector, off the surface that really reflects and through each opening. Free-space beams and fibers are kept apart.</p></article>
      <article class="om-pillar" data-reveal data-delay="80"><span class="om-pillar-index">02</span><h3>The physical structure</h3><p>Every mount is followed down to the table through its posts, screws and holes, and checked against the parts next to it.</p></article>
      <article class="om-pillar" data-reveal data-delay="160"><span class="om-pillar-index">03</span><h3>The report</h3><p>The saved file is opened again and measured. The report says what passed, what failed and what nobody has checked.</p></article>
    </div>

    <div class="om-renders">
      <figure class="om-render om-render-in" data-reveal><a class="gallery-image" href="/assets/horizon/software/opticalmodeler-input-1880.webp"><img src="/assets/horizon/software/opticalmodeler-input-1000.webp" srcset="/assets/horizon/software/opticalmodeler-input-1000.webp 1000w, /assets/horizon/software/opticalmodeler-input-1880.webp 1880w" sizes="(max-width: 1000px) calc(100vw - 84px), 640px" alt="Two-dimensional schematic of a pump–probe and photon-correlation setup, the input to OpticalModeler" width="1000" height="450" loading="lazy"></a><figcaption><b>What goes in:</b> a schematic of a pump–probe and photon-correlation setup.</figcaption></figure>
      <figure class="om-render" data-reveal data-delay="80"><a class="gallery-image" href="/assets/horizon/software/opticalmodeler-table-1600.webp"><img src="/assets/horizon/software/opticalmodeler-table-1600.webp" srcset="/assets/horizon/software/opticalmodeler-table-1000.webp 1000w, /assets/horizon/software/opticalmodeler-table-1600.webp 1600w" sizes="(max-width: 1000px) calc(100vw - 84px), 640px" alt="The same setup as a complete optical table in Blender, with colored beam paths" width="1600" height="900" loading="lazy"></a><figcaption><b>What comes out:</b> the same setup as a 3D bench (a render, not a photo).</figcaption></figure>
      <figure class="om-render om-render-top" data-reveal><a class="gallery-image" href="/assets/horizon/software/opticalmodeler-top-1600.webp"><img src="/assets/horizon/software/opticalmodeler-top-1600.webp" srcset="/assets/horizon/software/opticalmodeler-top-1000.webp 1000w, /assets/horizon/software/opticalmodeler-top-1600.webp 1600w" sizes="(max-width: 1000px) calc(100vw - 84px), 640px" alt="Annotated top view of the reconstructed optical table" width="1600" height="1200" loading="lazy"></a><figcaption><b>Top view</b> of that bench, with the parts labeled.</figcaption></figure>
      <figure class="om-render" data-reveal data-delay="80"><a class="gallery-image" href="/assets/horizon/software/opticalmodeler-oct-1400.webp"><img src="/assets/horizon/software/opticalmodeler-oct-1400.webp" srcset="/assets/horizon/software/opticalmodeler-oct-1000.webp 1000w, /assets/horizon/software/opticalmodeler-oct-1400.webp 1400w" sizes="(max-width: 1000px) calc(100vw - 84px), 640px" alt="Cutaway render of an optical coherence tomography setup" width="1400" height="900" loading="lazy"></a><figcaption><b>Another test:</b> an optical coherence tomography setup, cut away.</figcaption></figure>
    </div>

    <div class="om-verdicts" data-reveal>
      <h3>How to read the report</h3>
      <dl>
        <div><dt><span class="om-chip om-pass">PASS</span></dt><dd>Everything that applies was checked on the current file.</dd></div>
        <div><dt><span class="om-chip om-partial">PARTIAL / SCOPED</span></dt><dd>The named part was checked. What is left is listed.</dd></div>
        <div><dt><span class="om-chip om-unverified">UNVERIFIED</span></dt><dd>The evidence is missing or unclear.</dd></div>
        <div><dt><span class="om-chip om-blocked">BLOCKED</span></dt><dd>A known requirement is not met.</dd></div>
      </dl>
      <p class="om-note">An independent community project, not affiliated with or endorsed by Thorlabs. A finished model does not certify real hardware, alignment, optical performance or laser safety.</p>
    </div>
  </div>
</section>

<section class="tool-section" id="skills" aria-labelledby="tools-heading">
  <div class="section-heading"><h2 id="tools-heading">More Agent Skills</h2></div>
  <div class="tool-grid">
    <article class="tool-card" data-reveal>
      <a class="tool-shot" href="https://github.com/k-telux/Labview2Python" tabindex="-1" aria-hidden="true"><img src="/assets/horizon/software/labview2python-ui-1200.webp" srcset="/assets/horizon/software/labview2python-ui-800.webp 800w, /assets/horizon/software/labview2python-ui-1200.webp 1200w" sizes="(max-width: 720px) calc(100vw - 40px), 560px" alt="" width="1200" height="748" loading="lazy"></a>
      <div class="tool-copy">
        <p class="tool-meta"><span aria-hidden="true">★</span> <b data-stars="k-telux/Labview2Python">1</b> · Python · MIT</p>
        <h3><a href="https://github.com/k-telux/Labview2Python">Labview2Python <span aria-hidden="true">↗</span></a></h3>
        <p>Moves LabVIEW measurement software to Python, with a simulator, a working interface, a packaged EXE and checks that the data match.</p>
        <ul class="tool-tags"><li>LabVIEW</li><li>PySide6</li><li>Lab automation</li><li>Hardware control</li></ul>
      </div>
    </article>
    <article class="tool-card" data-reveal data-delay="80">
      <a class="tool-shot tool-shot-page" href="https://github.com/k-telux/SciReviewWriter" tabindex="-1" aria-hidden="true"><img src="/assets/horizon/software/scireviewwriter-review-900.webp" srcset="/assets/horizon/software/scireviewwriter-review-600.webp 600w, /assets/horizon/software/scireviewwriter-review-900.webp 900w" sizes="(max-width: 720px) calc(100vw - 40px), 560px" alt="" width="900" height="1165" loading="lazy"></a>
      <div class="tool-copy">
        <p class="tool-meta"><span aria-hidden="true">★</span> <b data-stars="k-telux/SciReviewWriter">1</b> · Python · MIT</p>
        <h3><a href="https://github.com/k-telux/SciReviewWriter">SciReviewWriter <span aria-hidden="true">↗</span></a></h3>
        <p>Helps an agent write scientific reviews in LaTeX that start from the mechanism and trace each claim to its source, and checks the rendered pages.</p>
        <ul class="tool-tags"><li>Literature review</li><li>LaTeX</li><li>Citations</li><li>Codex plugin</li></ul>
      </div>
    </article>
  </div>
</section>

<section class="try-section" id="try" aria-labelledby="try-heading">
<div class="section-heading"><h2 id="try-heading">Try it in the browser</h2></div>
<a href="/optical-lab/" class="bench-tour" id="pump-probe">
  <div class="bench-copy">
    <span class="bench-label">OpticalModeler · Studio 3.2</span>
    <h3>Pump–probe spectroscopy</h3>
    <p>Trace two pulses from the laser to the cryostat and follow the returning light to the spectrometer. Rotate the bench and select an optic to see what it does.</p>
    <span class="bench-action">Explore the bench <span aria-hidden="true">→</span></span>
  </div>
  <img src="/optical-lab/bench.webp" width="1600" height="960" loading="lazy" decoding="async" alt="Two levels of optics with separate paths for the pump, probe and returning signal.">
</a>
<p class="bench-attribution">CAD models from Thorlabs, used with permission.</p>
<section class="mt" id="moire" aria-labelledby="mt-title" data-moire>
<div class="section-heading compact"><h3 id="mt-title">Moiré lattices</h3><fieldset class="mt-modes"><legend class="visually-hidden">Number of layers</legend><label><input type="radio" name="mt-mode" value="2" checked><span>Moiré</span></label><label><input type="radio" name="mt-mode" value="3"><span>Supermoiré</span></label></fieldset></div>
<div class="mt-panel">
<div class="mt-stage"><canvas role="img" aria-label="Honeycomb lattices, one twisted over another"></canvas><noscript><p>This display needs JavaScript.</p></noscript></div>
<div class="mt-side">
<div class="mt-read"><p class="mt-read-name" data-mt="name">Moiré period</p><p class="mt-read-value"><b data-mt="cells">–</b><span data-mt="nm"></span></p><p class="mt-read-note" data-mt="note"></p><dl class="mt-read-sub" data-mt="sub" hidden><div><dt>Moiré, layers 1–2</dt><dd data-mt="m12"></dd></div><div><dt>Moiré, layers 2–3</dt><dd data-mt="m23"></dd></div></dl></div>
<div class="mt-dials"></div>
<details class="mt-colours" open><summary>Colours</summary><div class="mt-swatches" data-mt="swatches"></div><label class="mt-split"><input type="checkbox" data-mt="split"><span>A colour for each layer</span></label><div class="mt-presets" data-mt="presets"></div></details>
<div class="mt-actions"><button type="button" class="mt-reset" data-mt="reset">Reset</button><button type="button" class="mt-reset" data-mt="link">Copy link</button></div>
</div>
</div>
</section>

<section class="fs" id="formula" aria-labelledby="fs-title" data-formula>
<div class="section-heading compact"><h3 id="fs-title">Formula Studio</h3><span class="small-note">Turns a screenshot of a formula into LaTeX</span></div>
<div class="fs-bench">
<div class="fs-col">
<div class="fs-head"><h4><span>01</span>Screenshot</h4><button type="button" class="fs-text" data-fs="remove" hidden>Remove image</button></div>
<div class="fs-drop" data-fs="drop"><img class="fs-image" data-fs="image" alt="The formula screenshot to recognize" hidden><div class="fs-empty" data-fs="empty"><span class="fs-symbol" aria-hidden="true">∫</span><strong>Paste a formula here</strong><span>Ctrl+V / ⌘V, or drop an image</span></div><div class="fs-actions"><button type="button" data-fs="paste">Paste screenshot</button><button type="button" data-fs="choose">Choose image</button></div><input class="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" aria-label="Choose a formula image" data-fs="file" tabindex="-1"></div>
<p class="fs-hint" data-fs="hint">PNG · JPG · WebP · up to 10 MB</p>
<p class="fs-error" role="alert" data-fs="image-error" hidden></p>
<div class="fs-recognise"><button type="button" class="fs-primary" data-fs="recognize" disabled>Recognize as LaTeX</button><button type="button" data-fs="cancel" hidden>Cancel</button></div>
<div class="fs-progress" role="progressbar" aria-label="Model download" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-fs="progress" hidden><span></span></div>
<p class="fs-note" data-fs="model-note">Recognition runs in your browser. The first run downloads the model and keeps it in the browser.</p>
<p class="fs-status" role="status" aria-live="polite" data-fs="status"></p>
</div>
<div class="fs-col">
<div class="fs-head"><h4><span>02</span>LaTeX</h4><div><button type="button" class="fs-text" data-fs="clear" disabled>Clear</button><button type="button" class="fs-text" data-fs="copy" disabled>Copy</button></div></div>
<textarea data-fs="editor" aria-label="LaTeX source of the formula" maxlength="10000" spellcheck="false" placeholder="The recognized formula appears here. You can also type LaTeX directly.&#10;&#10;For example: E = mc^{2}"></textarea>
<div class="fs-examples"><span>Try</span><button type="button" data-example="0">Integral</button><button type="button" data-example="1">Matrix</button><button type="button" data-example="2">Quantum state</button></div>
<div class="fs-head"><h4><span>03</span>Preview and export</h4><span class="fs-state" data-fs="state"></span></div>
<div class="fs-preview" aria-label="Formula preview" data-fs="preview"><p>The preview appears here once you enter a formula</p></div>
<p class="fs-error" role="alert" data-fs="render-error" hidden></p>
<div class="fs-export"><button type="button" data-fs="tex" disabled>↓ LaTeX</button><button type="button" data-fs="svg" title="Vector image on a transparent background" disabled>↓ SVG</button><button type="button" data-fs="jpg" title="High-resolution image on white" disabled>↓ JPG</button></div>
<p class="fs-status" role="status" aria-live="polite" data-fs="feedback"></p>
</div>
</div>
<p class="fs-foot">Everything runs in your browser and nothing is uploaded. The recognition model is the open-source pix2text-mfr-1.5 (MIT license).</p>
<noscript><p class="fs-foot">Formula Studio needs JavaScript.</p></noscript>
</section>
</section>

<section class="bench-section" id="projects" aria-labelledby="bench-heading">
  <div class="section-heading"><h2 id="bench-heading">Smaller projects</h2><a class="text-link" href="https://github.com/k-telux?tab=repositories">All repositories <span aria-hidden="true">↗</span></a></div>
  <div class="bench-list">
    <a href="https://github.com/k-telux/SPE-purity" data-reveal><span class="bench-lang">HTML · Python</span><h3>SPE-purity</h3><p>Heatmap and spectrum-fitting plotters for single-photon emission data.</p><span class="bench-arrow" aria-hidden="true">↗</span></a>
    <a href="https://github.com/k-telux/Combine-cooling" data-reveal><span class="bench-lang">Jupyter</span><h3>Combine-cooling</h3><p>Simulations combining cavity cooling and feedback cooling.</p><span class="bench-arrow" aria-hidden="true">↗</span></a>
    <a href="https://github.com/k-telux/Deep-learning" data-reveal><span class="bench-lang">Jupyter</span><h3>Deep-learning</h3><p>Supersymmetry search with deep networks and Ising-phase classification.</p><span class="bench-arrow" aria-hidden="true">↗</span></a>
    <a href="https://github.com/k-telux/RoboGame2023" data-reveal><span class="bench-lang">STM32 · PCB</span><h3>RoboGame2023</h3><p>Control code and power-distribution boards for a competition robot.</p><span class="bench-arrow" aria-hidden="true">↗</span></a>
  </div>
</section>

<script src="/assets/horizon/stars.js?v=stars-1" defer></script>
<script src="/assets/horizon/software.js?v=software-3" defer></script>
<script src="/assets/horizon/tools/moire.js?v=tools-3" defer></script>
<script src="/assets/horizon/tools/formula-studio.js?v=tools-1" defer></script>
