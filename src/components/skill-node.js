/**
 * <skill-node> Web Component
 * A single topic tile in the skill tree grid (Street Fighter selector style)
 *
 * Attributes:
 *   topic-id    — unique id
 *   label       — short display name
 *   icon        — emoji or symbol
 *   status      — "locked" | "available" | "in-progress" | "done"
 *   active      — boolean, currently selected
 */
class SkillNode extends HTMLElement {
  static get observedAttributes() {
    return ['topic-id', 'label', 'icon', 'status', 'active'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() { this._render(); }
  attributeChangedCallback() { this._render(); }

  _render() {
    const label  = this.getAttribute('label')  || '??';
    const icon   = this.getAttribute('icon')   || '◈';
    const status = this.getAttribute('status') || 'locked';
    const active = this.hasAttribute('active');
    const topicId = this.getAttribute('topic-id') || '';

    const statusColors = {
      locked:      { border: '#1e2240', bg: '#0b0d14', text: '#3d4268', glow: 'none' },
      available:   { border: '#2a2f5a', bg: '#0f1220', text: '#7c82a8', glow: 'none' },
      'in-progress':{ border: '#6366f1', bg: '#131627', text: '#a5b4fc', glow: 'rgba(99,102,241,0.3)' },
      done:        { border: '#ff1a6c', bg: '#150d14', text: '#fb7185', glow: 'rgba(255,26,108,0.3)' },
    };

    const c = statusColors[status] || statusColors.available;

    const activeStyles = active ? `
      border-color: #ff1a6c !important;
      background: #1a0d18 !important;
      box-shadow: 0 0 0 1px #ff1a6c,
                  0 0 14px rgba(255,26,108,0.5),
                  inset 0 0 10px rgba(255,26,108,0.08) !important;
      transform: scale(1.06) !important;
    ` : '';

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-block; }

        .node {
          width: 72px;
          height: 72px;
          border: 1px solid ${c.border};
          background: ${c.bg};
          color: ${c.text};
          cursor: ${status === 'locked' ? 'not-allowed' : 'pointer'};
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          position: relative;
          transition: all 0.12s ease;
          clip-path: polygon(
            0 0, calc(100% - 6px) 0,
            100% 6px, 100% 100%,
            6px 100%, 0 calc(100% - 6px)
          );
          ${c.glow !== 'none' ? `box-shadow: 0 0 8px ${c.glow}, inset 0 0 8px ${c.glow};` : ''}
          ${activeStyles}
          user-select: none;
          -webkit-user-select: none;
        }

        .node:not(.locked):hover {
          border-color: #6366f1;
          background: #131627;
          box-shadow: 0 0 0 1px #6366f1,
                      0 0 12px rgba(99,102,241,0.4),
                      inset 0 0 8px rgba(99,102,241,0.06);
          transform: scale(1.04);
          color: #c7d2fe;
        }

        .locked { opacity: 0.4; }

        .node-icon {
          font-size: 22px;
          line-height: 1;
          filter: ${status === 'locked' ? 'grayscale(1)' : 'none'};
        }

        .node-label {
          font-family: 'Rajdhani', sans-serif;
          font-size: 8.5px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          text-align: center;
          line-height: 1.1;
          max-width: 60px;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-overflow: unset;
          -webkit-box-orient: vertical;
        }

        /* Status pip */
        .status-pip {
          position: absolute;
          top: 4px;
          right: 4px;
          width: 5px;
          height: 5px;
          border-radius: 0;
        }

        .status-pip.done        { background: #ff1a6c; }
        .status-pip.in-progress { background: #6366f1; animation: blink 1.2s ease infinite; }
        .status-pip.available   { background: #3730a3; }
        .status-pip.locked      { display: none; }

        @keyframes blink {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.2; }
        }

        /* Corner accent lines */
        .node::before, .node::after {
          content: '';
          position: absolute;
          background: currentColor;
          opacity: 0.3;
        }
        .node::before {
          top: 0; left: 0;
          width: 12px; height: 1px;
        }
        .node::after {
          bottom: 0; right: 0;
          width: 12px; height: 1px;
        }
      </style>

      <div class="node ${status === 'locked' ? 'locked' : ''}" role="button" tabindex="${status === 'locked' ? -1 : 0}" aria-label="${label}">
        <div class="status-pip ${status}"></div>
        <div class="node-icon">${icon}</div>
        <div class="node-label">${label}</div>
      </div>
    `;

    // Events
    if (status !== 'locked') {
      const el = this.shadowRoot.querySelector('.node');
      el.addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('node-select', {
          detail: { topicId },
          bubbles: true,
          composed: true
        }));
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
    }
  }
}

customElements.define('skill-node', SkillNode);