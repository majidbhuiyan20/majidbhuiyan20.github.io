let modalRoot = null;
let showingFull = false;
let activeProduct = null;

function renderModalShell() {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'product-modal';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.setAttribute('aria-labelledby', 'modal-title');

  backdrop.innerHTML = `
    <div class="modal-dialog" role="document">
      <div class="modal-topbar">
        <div class="modal-identity">
          <img id="modal-app-icon" class="modal-app-icon" src="" alt="" />
          <div>
            <h3 id="modal-title" class="modal-title"></h3>
            <p id="modal-sub" class="modal-sub"></p>
          </div>
        </div>
        <button id="modal-close" class="icon-btn" type="button" aria-label="Close details">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div class="modal-body">
        <div class="modal-media">
          <img id="modal-img" src="" alt="" />
          <button id="modal-view-toggle" class="modal-media-toggle" type="button">
            View full listing
          </button>
        </div>
        <p id="modal-summary" class="modal-summary"></p>
        <div class="modal-grid">
          <div>
            <div class="modal-label">Key Capabilities</div>
            <ul id="modal-highlights" class="modal-highlights"></ul>
          </div>
          <div>
            <div class="modal-label">Release Details</div>
            <div id="modal-meta-list" class="modal-meta-list"></div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <span id="modal-stack" class="modal-stack"></span>
        <a id="modal-cta" class="btn btn-primary btn-sm" href="#" target="_blank" rel="noopener noreferrer">
          <span id="modal-cta-label">Open Link</span>
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);

  const closeBtn = backdrop.querySelector('#modal-close');
  const toggleBtn = backdrop.querySelector('#modal-view-toggle');

  closeBtn.addEventListener('click', closeProductModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeProductModal();
  });

  toggleBtn.addEventListener('click', () => {
    if (!activeProduct) return;
    showingFull = !showingFull;
    const img = backdrop.querySelector('#modal-img');
    img.src = showingFull ? activeProduct.fullShot : activeProduct.strip;
    toggleBtn.textContent = showingFull ? 'View UI preview' : 'View full listing';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeProductModal();
    }
  });

  return backdrop;
}

export function openProductModal(product) {
  if (!modalRoot) modalRoot = renderModalShell();
  activeProduct = product;
  showingFull = false;

  const iconEl = modalRoot.querySelector('#modal-app-icon');
  const titleEl = modalRoot.querySelector('#modal-title');
  const subEl = modalRoot.querySelector('#modal-sub');
  const imgEl = modalRoot.querySelector('#modal-img');
  const toggleBtn = modalRoot.querySelector('#modal-view-toggle');
  const summaryEl = modalRoot.querySelector('#modal-summary');
  const highlightsEl = modalRoot.querySelector('#modal-highlights');
  const metaEl = modalRoot.querySelector('#modal-meta-list');
  const stackEl = modalRoot.querySelector('#modal-stack');
  const ctaEl = modalRoot.querySelector('#modal-cta');
  const ctaLabelEl = modalRoot.querySelector('#modal-cta-label');

  iconEl.src = product.icon;
  iconEl.alt = `${product.name} icon`;
  titleEl.textContent = product.name;
  subEl.textContent = `${product.platform} · ${product.packageId}`;

  imgEl.src = product.strip;
  imgEl.alt = `${product.name} screenshots`;

  const hasDistinctFull = product.category !== 'web';
  toggleBtn.style.display = hasDistinctFull ? 'inline-flex' : 'none';
  toggleBtn.textContent = 'View full listing';

  summaryEl.textContent = product.shortDesc;

  highlightsEl.innerHTML = product.highlights.map((item) => `<li>${item}</li>`).join('');
  metaEl.innerHTML = product.meta
    .map(
      (row) => `
      <div class="modal-meta-row">
        <span class="modal-meta-key">${row.key}</span>
        <span class="modal-meta-val">${row.val}</span>
      </div>`
    )
    .join('');

  stackEl.textContent = product.stack;
  ctaEl.href = product.url;
  ctaLabelEl.textContent =
    product.category === 'web' ? 'Visit onuvuti.site' : 'Open on Google Play';

  modalRoot.classList.add('is-open');
  modalRoot.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

export function closeProductModal() {
  if (!modalRoot) return;
  modalRoot.classList.remove('is-open');
  modalRoot.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
