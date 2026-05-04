/**
 * <skill-tree> Web Component
 * Renders all phases and their topic nodes.
 * Reads course data from window.COURSE_DATA
 */
class SkillTree extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._activeId = null;
  }

  connectedCallback() {
    // Wait for data
    if (window.COURSE_DATA) {
      this._render();
    } else {
      window.addEventListener('course-data-ready', () => this._render(), { once: true });
    }

    // Listen for selection events bubbling through shadow DOM
    this.addEventListener('node-select', (e) => {
      this._setActive(e.detail.topicId);
    });
  }

  _setActive(id) {
    this._activeId = id;
    this._updateActiveStates();

    // Dispatch to app
    this.dispatchEvent(new CustomEvent('topic-selected', {
      detail: { topicId: id },
      bubbles: true,
      composed: true
    }));
  }

  _updateActiveStates() {
    this.shadowRoot.querySelectorAll('skill-node').forEach(node => {
      const id = node.getAttribute('topic-id');
      if (id === this._activeId) {
        node.setAttribute('active', '');
      } else {
        node.removeAttribute('active');
      }
    });
  }

  _render() {
    const data = window.COURSE_DATA;
    if (!data) return;

    const phaseColors = [
      '#6366f1', '#818cf8', '#ff1a6c', '#f43f5e', '#a78bfa', '#38bdf8'
    ];

    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Orbitron:wght@400;700&display=swap');

        :host { display: block; }

        .phase { margin-bottom: 20px; }

        .phase-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
          cursor: pointer;
          user-select: none;
        }

        .phase-badge {
          font-family: 'Orbitron', monospace;
          font-size: 7px;
          font-weight: 700;
          letter-spacing: 1px;
          padding: 2px 5px;
          border: 1px solid currentColor;
          opacity: 0.7;
        }

        .phase-name {
          font-family: 'Share Tech Mono', monospace;
          font-size: 9.5px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #7c82a8;
          flex: 1;
        }

        .phase-line {
          flex: 1;
          height: 1px;
          background: #1e2240;
        }

        .phase-count {
          font-family: 'Share Tech Mono', monospace;
          font-size: 9px;
          color: #3d4268;
        }

        .node-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        /* Connector line between nodes */
        .connector-row {
          display: flex;
          align-items: center;
        }

        .phase-divider {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, #1e2240 20%, #1e2240 80%, transparent);
          margin: 4px 0 20px;
        }
      </style>
    `;

    const container = document.createElement('div');

    data.phases.forEach((phase, pi) => {
      const phaseEl = document.createElement('div');
      phaseEl.className = 'phase';

      const color = phaseColors[pi % phaseColors.length];

      phaseEl.innerHTML = `
        <div class="phase-header">
          <span class="phase-badge" style="color:${color}; border-color:${color}">F${pi + 1}</span>
          <span class="phase-name">${phase.name}</span>
          <span class="phase-count">${phase.topics.length}</span>
        </div>
        <div class="node-grid" id="grid-${pi}"></div>
      `;

      const grid = phaseEl.querySelector(`#grid-${pi}`);

      phase.topics.forEach(topic => {
        const node = document.createElement('skill-node');
        node.setAttribute('topic-id', topic.id);
        node.setAttribute('label', topic.label);
        node.setAttribute('icon', topic.icon);
        node.setAttribute('status', topic.status || 'available');
        grid.appendChild(node);
      });

      container.appendChild(phaseEl);

      if (pi < data.phases.length - 1) {
        const div = document.createElement('div');
        div.className = 'phase-divider';
        container.appendChild(div);
      }
    });

    this.shadowRoot.appendChild(container);
  }
}

customElements.define('skill-tree', SkillTree);