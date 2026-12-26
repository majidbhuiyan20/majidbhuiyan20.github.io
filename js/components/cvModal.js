const CV_PATH = 'assets/cv/Majid-Bhuiyan-CV.pdf';

let cvModalRoot = null;

function createCvModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'cv-modal';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.setAttribute('aria-labelledby', 'cv-modal-title');

  backdrop.innerHTML = `
    <div class="modal-dialog cv-modal-dialog" role="document">
      <div class="modal-topbar">
        <div class="modal-identity">
          <span class="brand-mark">CV</span>
          <div>
            <h3 id="cv-modal-title" class="modal-title">Majid Bhuiyan — Curriculum Vitae</h3>
            <p class="modal-sub">2-page PDF · Updated Dec 2026</p>
          </div>
        </div>
        <div class="cv-modal-head-actions">
          <a href="${CV_PATH}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            <span>Open Tab</span>
          </a>
          <a href="${CV_PATH}" download="Majid-Bhuiyan-CV.pdf" class="btn btn-primary btn-sm">
            <i class="fa-solid fa-download" aria-hidden="true"></i>
            <span>Download</span>
          </a>
          <button id="cv-modal-close" class="icon-btn" type="button" aria-label="Close CV preview">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>
      <div class="cv-modal-body">
        <iframe
          id="cv-preview-frame"
          title="Majid Bhuiyan CV Preview"
          class="cv-iframe"
          src="about:blank"
          loading="lazy"
        ></iframe>
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);

  backdrop.querySelector('#cv-modal-close').addEventListener('click', closeCvModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCvModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeCvModal();
    }
  });

  return backdrop;
}

export function openCvModal() {
  if (!cvModalRoot) cvModalRoot = createCvModal();
  const frame = cvModalRoot.querySelector('#cv-preview-frame');
  if (frame && frame.getAttribute('src') === 'about:blank') {
    frame.setAttribute('src', `${CV_PATH}#view=FitH`);
  }
  cvModalRoot.classList.add('is-open');
  cvModalRoot.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

export function closeCvModal() {
  if (!cvModalRoot) return;
  cvModalRoot.classList.remove('is-open');
  cvModalRoot.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

export function initCvPreview() {
  document.querySelectorAll('[data-preview-cv]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openCvModal();
    });
  });
}
