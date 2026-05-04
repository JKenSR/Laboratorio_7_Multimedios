/**
 * <chapter-card> Web Component
 * A collapsible chapter that contains a set of highlights
 *
 * Attributes:
 *   chapter-num  — number
 *   title        — chapter title
 *   duration     — e.g. "32 min"
 *   video-id     — youtube video id for this chapter (optional separate video)
 *
 * Slot: highlights go here as highlight-card elements
 */
class ChapterCard extends HTMLElement {
  static get observedAttributes() {
    return ['chapter-num', 'title', 'duration', 'video-id'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._open = false;
  }

  connectedCallback() { this._render(); }
  attributeChangedCallback() { this._render(); }

  _render() {
    const num      = this.getAttribute('chapter-num') || '1';
    const title    = this.getAttribute('title')       || 'Capítulo';
    const duration = this.getAttribute('duration')    || '';
    const videoId  = this.getAttribute('video-id')    || '';

    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Orbitron:wght@400;700&display=swap');

        :host { display: block; }

        .chapter {
          border: 1px solid #1e2240;
          background: #0b0d14;
          overflow: hidden;
        }

        .chapter-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          cursor: pointer;
          user-select: none;
          transition: background 0.1s ease;
          border-bottom: 1px solid transparent;
        }

        .chapter-header:hover {
          background: #0f1220;
        }

        .chapter-header.open {
          border-bottom-color: #1e2240;
        }

        .chapter-num {
          font-family: 'Orbitron', monospace;
          font-size: 10px;
          font-weight: 700;
          color: #ff1a6c;
          min-width: 22px;
        }

        .chapter-title {
          font-family: 'Rajdhani', sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #e2e4f0;
          flex: 1;
          letter-spacing: 0.3px;
        }

        .chapter-meta {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .duration {
          font-family: 'Share Tech Mono', monospace;
          font-size: 10px;
          color: #3d4268;
        }

        .chevron {
          font-size: 10px;
          color: #3d4268;
          transition: transform 0.2s ease;
        }

        .chevron.open { transform: rotate(90deg); color: #ff1a6c; }

        .chapter-body {
          display: none;
          flex-direction: column;
          gap: 1px;
          background: #080a0f;
          padding: 1px 0;
        }

        .chapter-body.open { display: flex; }

        .chapter-video-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          background: rgba(255,26,108,0.05);
          border-bottom: 1px solid #1e2240;
          cursor: pointer;
          font-family: 'Share Tech Mono', monospace;
          font-size: 10px;
          color: #ff1a6c;
          letter-spacing: 1px;
          transition: background 0.1s;
        }

        .chapter-video-btn:hover {
          background: rgba(255,26,108,0.1);
        }

        ::slotted(highlight-card) {
          margin: 1px 0;
        }
      </style>

      <div class="chapter">
        <div class="chapter-header ${this._open ? 'open' : ''}" id="header">
          <span class="chapter-num">C${num}</span>
          <span class="chapter-title">${title}</span>
          <div class="chapter-meta">
            ${duration ? `<span class="duration">${duration}</span>` : ''}
            <span class="chevron ${this._open ? 'open' : ''}">▶</span>
          </div>
        </div>
        <div class="chapter-body ${this._open ? 'open' : ''}" id="body">
          ${videoId ? `
            <div class="chapter-video-btn" id="play-chapter">
              ▶ Ver video del capítulo
            </div>
          ` : ''}
          <slot></slot>
        </div>
      </div>
    `;

    this.shadowRoot.getElementById('header').addEventListener('click', () => {
      this._open = !this._open;
      this._render();
    });

    if (videoId) {
      const btn = this.shadowRoot.getElementById('play-chapter');
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.dispatchEvent(new CustomEvent('play-chapter-video', {
            detail: { videoId },
            bubbles: true,
            composed: true
          }));
        });
      }
    }
  }
}

customElements.define('chapter-card', ChapterCard);