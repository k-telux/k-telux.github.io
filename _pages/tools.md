---
layout: editorial
title: Tools
permalink: /tools/
kicker: TOOLS / IN THE BROWSER
lede: A moiré and supermoiré display and a formula editor. Both run entirely in the browser.
---

<link rel="stylesheet" href="/assets/horizon/tools.css?v=tools-2">

<section class="mt" id="moire" aria-labelledby="mt-title" data-moire>
<div class="section-heading compact"><h2 id="mt-title">Moiré lattices</h2><fieldset class="mt-modes"><legend class="visually-hidden">Number of layers</legend><label><input type="radio" name="mt-mode" value="2" checked><span>Moiré</span></label><label><input type="radio" name="mt-mode" value="3"><span>Supermoiré</span></label></fieldset></div>
<div class="mt-panel">
<div class="mt-stage"><canvas role="img" aria-label="Honeycomb lattices, one twisted over another"></canvas><noscript><p>This display needs JavaScript.</p></noscript></div>
<div class="mt-side">
<div class="mt-read"><p class="mt-read-name" data-mt="name">Moiré period</p><p class="mt-read-value"><b data-mt="cells">–</b><span data-mt="nm"></span></p><p class="mt-read-note" data-mt="note"></p><dl class="mt-read-sub" data-mt="sub" hidden><div><dt>Moiré, layers 1–2</dt><dd data-mt="m12"></dd></div><div><dt>Moiré, layers 2–3</dt><dd data-mt="m23"></dd></div></dl></div>
<div class="mt-dials"></div>
<details class="mt-colours" open><summary>Colours</summary><div class="mt-swatches" data-mt="swatches"></div><label class="mt-split"><input type="checkbox" data-mt="split"><span>A colour for each layer</span></label><div class="mt-presets" data-mt="presets"></div></details>
<button type="button" class="mt-reset" data-mt="reset">Reset</button>
</div>
</div>
</section>

<section class="fs" id="formula" aria-labelledby="fs-title" data-formula>
<div class="section-heading compact"><h2 id="fs-title">Formula Studio</h2><span class="small-note">From a screenshot to a formula you can keep editing</span></div>
<div class="fs-bench">
<div class="fs-col">
<div class="fs-head"><h3><span>01</span>Screenshot</h3><button type="button" class="fs-text" data-fs="remove" hidden>Remove image</button></div>
<div class="fs-drop" data-fs="drop"><img class="fs-image" data-fs="image" alt="The formula screenshot to recognize" hidden><div class="fs-empty" data-fs="empty"><span class="fs-symbol" aria-hidden="true">∫</span><strong>Paste a formula here</strong><span>Ctrl+V / ⌘V, or drop an image</span></div><div class="fs-actions"><button type="button" data-fs="paste">Paste screenshot</button><button type="button" data-fs="choose">Choose image</button></div><input class="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" aria-label="Choose a formula image" data-fs="file" tabindex="-1"></div>
<p class="fs-hint" data-fs="hint">PNG · JPG · WebP · up to 10 MB</p>
<p class="fs-error" role="alert" data-fs="image-error" hidden></p>
<div class="fs-recognise"><button type="button" class="fs-primary" data-fs="recognize" disabled>Recognize as LaTeX</button><button type="button" data-fs="cancel" hidden>Cancel</button></div>
<div class="fs-progress" role="progressbar" aria-label="Model download" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-fs="progress" hidden><span></span></div>
<p class="fs-note" data-fs="model-note">Recognition runs in your browser. The first run downloads the model and keeps it in the browser.</p>
<p class="fs-status" role="status" aria-live="polite" data-fs="status"></p>
</div>
<div class="fs-col">
<div class="fs-head"><h3><span>02</span>LaTeX</h3><div><button type="button" class="fs-text" data-fs="clear" disabled>Clear</button><button type="button" class="fs-text" data-fs="copy" disabled>Copy</button></div></div>
<textarea data-fs="editor" aria-label="LaTeX source of the formula" maxlength="10000" spellcheck="false" placeholder="The recognized formula appears here. You can also type LaTeX directly.&#10;&#10;For example: E = mc^{2}"></textarea>
<div class="fs-examples"><span>Try</span><button type="button" data-example="0">Integral</button><button type="button" data-example="1">Matrix</button><button type="button" data-example="2">Quantum state</button></div>
<div class="fs-head"><h3><span>03</span>Preview and export</h3><span class="fs-state" data-fs="state"></span></div>
<div class="fs-preview" aria-label="Formula preview" data-fs="preview"><p>The preview appears here once you enter a formula</p></div>
<p class="fs-error" role="alert" data-fs="render-error" hidden></p>
<div class="fs-export"><button type="button" data-fs="tex" disabled>↓ LaTeX</button><button type="button" data-fs="svg" title="Vector image on a transparent background" disabled>↓ SVG</button><button type="button" data-fs="jpg" title="High-resolution image on white" disabled>↓ JPG</button></div>
<p class="fs-status" role="status" aria-live="polite" data-fs="feedback"></p>
</div>
</div>
<p class="fs-foot">Screenshots are never uploaded: recognition, editing, preview and export all run in your browser. The recognition model is the open-source pix2text-mfr-1.5 (MIT license).</p>
<noscript><p class="fs-foot">Formula Studio needs JavaScript.</p></noscript>
</section>

<script src="/assets/horizon/tools/moire.js?v=tools-2" defer></script>
<script src="/assets/horizon/tools/formula-studio.js?v=tools-1" defer></script>
