/**
 * <highlight-card> Web Component
 * Displays a single video highlight (timestamp + description)
 *
 * Attributes:
 *   timestamp  — "1:23:45"
 *   title      — highlight title
 *   desc       — short description
 *   video-id   — youtube video id
 *   chapter-id — optional, if belongs to a chapter
 */
class HighlightCard extends HTMLElement {
  static get observedAttributes() {
    return ['timestamp', 'title', 'desc', 'video-id'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() { this._render(); }
  attributeChangedCallback() { this._render(); }

  _timestampToSeconds(ts) {
    const parts = ts.split(':').map(Number);
    if (parts.length === 3) return parts[0]*3600 + parts[1]*60 + parts[2];
    if (parts.length === 2) return parts[0]*60 + parts[1];
    return parts[0];
  }

  _render() {
    const timestamp = this.getAttribute('timestamp') || '0:00';
    const title     = this.getAttribute('title')     || 'Highlight';
    const desc      = this.getAttribute('desc')      || '';
    const videoId   = this.getAttribute('video-id')  || '';
    const seconds   = this._timestampToSeconds(timestamp);

    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&display=swap');

        :host { display: block; }

        .card {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 10px 12px;
          border: 1px solid #1e2240;
          background: #0f1220;
          cursor: pointer;
          transition: all 0.1s ease;
          position: relative;
          overflow: hidden;
        }

        .card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: #3730a3;
          transition: background 0.1s ease;
        }

        .card:hover {
          background: #131627;
          border-color: #6366f1;
        }

        .card:hover::before {
          background: #6366f1;
        }

        .timestamp {
          font-family: 'Share Tech Mono', monospace;
          font-size: 11px;
          color: #6366f1;
          white-space: nowrap;
          padding-top: 1px;
          min-width: 50px;
          letter-spacing: 0.5px;
        }

        .info { flex: 1; min-width: 0; }

        .hl-title {
          font-family: 'Rajdhani', sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: #e2e4f0;
          margin-bottom: 2px;
          line-height: 1.3;
        }

        .hl-desc {
          font-size: 11px;
          color: #7c82a8;
          line-height: 1.4;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .play-btn {
          width: 26px;
          height: 26px;
          border: 1px solid #2a2f5a;
          background: #131627;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
          transition: all 0.1s ease;
        }

        .card:hover .play-btn {
          border-color: #6366f1;
          background: rgba(99,102,241,0.15);
        }

        .play-icon {
          font-size: 10px;
          color: #6366f1;
          margin-left: 2px;
        }
      </style>

      <div class="card" role="button" tabindex="0" aria-label="Ir a ${timestamp}: ${title}">
        <div class="timestamp">${timestamp}</div>
        <div class="info">
          <div class="hl-title">${title}</div>
          ${desc ? `<div class="hl-desc">${desc}</div>` : ''}
        </div>
        <div class="play-btn">
          <span class="play-icon">▶</span>
        </div>
      </div>
    `;

    const card = this.shadowRoot.querySelector('.card');
    const seek = () => {
      this.dispatchEvent(new CustomEvent('seek-video', {
        detail: { videoId, seconds, timestamp },
        bubbles: true,
        composed: true
      }));
    };
    card.addEventListener('click', seek);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); seek(); }
    });
  }
}

customElements.define('highlight-card', HighlightCard);