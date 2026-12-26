import { productFilters, shippedProducts } from '../data/products.js';
import { openProductModal } from './modal.js';

export function initShowcase() {
  const filterContainer = document.getElementById('product-filters');
  const grid = document.getElementById('products-grid');
  if (!filterContainer || !grid) return;

  let activeFilter = 'all';

  const initFilters = () => {
    filterContainer.innerHTML = productFilters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-tab ${f.id === activeFilter ? 'is-active' : ''}"
          data-filter="${f.id}"
          aria-pressed="${f.id === activeFilter}"
        >${f.label}</button>`
      )
      .join('');

    filterContainer.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (activeFilter === btn.dataset.filter) return;
        activeFilter = btn.dataset.filter;
        filterContainer.querySelectorAll('.filter-tab').forEach((tab) => {
          const isActive = tab.dataset.filter === activeFilter;
          tab.classList.toggle('is-active', isActive);
          tab.setAttribute('aria-pressed', String(isActive));
        });
        renderCards();
        window.dispatchEvent(new CustomEvent('filter:activechange'));
      });
    });
  };

  const renderCards = () => {
    const items =
      activeFilter === 'all'
        ? shippedProducts
        : shippedProducts.filter((p) => p.category === activeFilter);

    grid.innerHTML = items
      .map((product, idx) => {
        const isFeatured = activeFilter === 'all' && product.featured;
        const frameClass = product.isBleed ? 'visual-frame is-bleed' : 'visual-frame is-strip';
        const previewFeatures = isFeatured
          ? product.highlights
          : product.highlights.slice(0, 2);

        return `
          <article class="product-card is-entering ${isFeatured ? 'is-featured' : ''}" style="animation-delay: ${idx * 65}ms">
            <div class="product-visual ${product.surface}" data-open-product="${product.id}" role="button" tabindex="0" aria-label="Inspect ${product.name}">
              <div class="${frameClass}">
                <img src="${product.strip}" alt="${product.name} preview" loading="lazy" />
              </div>
              <span class="visual-platform">${product.platform}</span>
            </div>
            <div class="product-body">
              <div class="product-header">
                <img src="${product.icon}" alt="${product.name} icon" class="product-icon" loading="lazy" />
                <div class="product-title-group">
                  <h3 class="product-name">${product.name}</h3>
                  <p class="product-subtitle">${product.subtitle}</p>
                </div>
              </div>
              <p class="product-desc">${product.shortDesc}</p>
              <ul class="product-features">
                ${previewFeatures.map((h) => `<li>${h}</li>`).join('')}
              </ul>
              <div class="product-footer">
                <span class="product-stack">${product.stack}</span>
                <div class="product-actions">
                  <button type="button" class="btn btn-secondary btn-sm" data-open-product="${product.id}">
                    Details
                  </button>
                  <a href="${product.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                    <span>${product.ctaLabel}</span>
                    <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-open-product]').forEach((el) => {
      const open = () => {
        const found = shippedProducts.find((p) => p.id === el.dataset.openProduct);
        if (found) openProductModal(found);
      };
      el.addEventListener('click', open);
      if (el.getAttribute('role') === 'button') {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      }
    });
  };

  initFilters();
  renderCards();
}
