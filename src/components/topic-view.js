/**
 * <topic-view> Web Component
 * Main content panel for a selected topic.
 * Call .loadTopic(topicData) to populate.
 */
class TopicView extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._topic = null;
    this._player = null;
  }

  connectedCallback() {
    this._renderEmpty();

    // Listen for seek events
    this.addEventListener('seek-video', (e) => {
      this._seekPlayer(e.detail.seconds, e.detail.videoId);
    });

    this.addEventListener('play-chapter-video', (e) => {
      this._loadVideo(e.detail.videoId);
    });
  }

  loadTopic(topic) {
    this._topic = topic;
    this._currentVideoId = topic.videoId;
    this._render();
  }

  _seekPlayer(seconds, videoId) {
    if (videoId && videoId !== this._currentVideoId) {
      this._currentVideoId = videoId;
      this._updateIframeSrc(videoId, seconds);
    } else {
      this._updateIframeSrc(this._currentVideoId, seconds);
    }

    // Scroll to player
    const iframe = this.shadowRoot.getElementById('yt-player');
    if (iframe) {
      iframe.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  _loadVideo(videoId) {
    this._currentVideoId = videoId;
    this._updateIframeSrc(videoId, 0);
  }

  _updateIframeSrc(videoId, startSeconds = 0) {
    const iframe = this.shadowRoot.getElementById('yt-player');
    if (iframe) {
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&start=${startSeconds}&rel=0&modestbranding=1`;
    }
  }

  _renderEmpty() {
    this.shadowRoot.innerHTML = `<style>:host{display:block}</style>`;
  }

  _render() {
    const t = this._topic;
    if (!t) return;

    const hasChapters = t.chapters && t.chapters.length > 0;

    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;500;600;700&family=Orbitron:wght@400;700;900&display=swap');

        :host { display: block; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .topic-wrap {
          max-width: 900px;
          margin: 0 auto;
          padding: 32px 36px 60px;
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── BREADCRUMB ── */
        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: 'Share Tech Mono', monospace;
          font-size: 10px;
          color: #3d4268;
          letter-spacing: 1px;
          margin-bottom: 20px;
        }
        .breadcrumb span { color: #7c82a8; }
        .bc-sep { color: #1e2240; }

        /* ── TOPIC HEADER ── */
        .topic-header {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 28px;
          padding-bottom: 20px;
          border-bottom: 1px solid #1e2240;
        }

        .topic-icon-big {
          font-size: 42px;
          line-height: 1;
          padding: 12px;
          border: 1px solid #1e2240;
          background: #0f1220;
          flex-shrink: 0;
          clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
        }

        .topic-info { flex: 1; min-width: 0; }

        .topic-phase-tag {
          font-family: 'Share Tech Mono', monospace;
          font-size: 9px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #6366f1;
          margin-bottom: 6px;
        }

        .topic-title {
          font-family: 'Orbitron', monospace;
          font-size: 22px;
          font-weight: 900;
          color: #e2e4f0;
          letter-spacing: 1px;
          margin-bottom: 10px;
          line-height: 1.2;
        }

        .topic-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .tag {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 2px 8px;
          font-family: 'Share Tech Mono', monospace;
          font-size: 9px;
          letter-spacing: 1px;
          border: 1px solid;
          text-transform: uppercase;
        }

        .tag-indigo { color: #6366f1; border-color: #3730a3; background: rgba(99,102,241,0.08); }
        .tag-pink   { color: #ff1a6c; border-color: #9d1240; background: rgba(255,26,108,0.08); }
        .tag-muted  { color: #7c82a8; border-color: #1e2240; background: transparent; }

        /* ── VIDEO PLAYER ── */
        .player-section {
          margin-bottom: 32px;
        }

        .section-label {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Share Tech Mono', monospace;
          font-size: 9px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #3d4268;
          margin-bottom: 12px;
        }

        .section-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #1e2240;
        }

        .section-label .sl-accent {
          color: #6366f1;
          margin-right: 2px;
        }

        .player-wrapper {
          position: relative;
          width: 100%;
          padding-bottom: 56.25%;
          background: #000;
          border: 1px solid #1e2240;
          overflow: hidden;
        }

        .player-wrapper::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #6366f1, #ff1a6c);
          z-index: 2;
        }

        .player-wrapper iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: none;
        }

        .player-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 12px;
          background: #0b0d14;
          border: 1px solid #1e2240;
          border-top: none;
          font-family: 'Share Tech Mono', monospace;
          font-size: 10px;
          color: #3d4268;
        }

        .player-meta span { color: #6366f1; }

        /* ── TABS ── */
        .tabs {
          display: flex;
          border-bottom: 1px solid #1e2240;
          margin-bottom: 20px;
          gap: 0;
        }

        .tab-btn {
          font-family: 'Rajdhani', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          padding: 10px 20px;
          cursor: pointer;
          background: none;
          border: none;
          color: #3d4268;
          border-bottom: 2px solid transparent;
          margin-bottom: -1px;
          transition: all 0.1s ease;
        }

        .tab-btn:hover { color: #7c82a8; }
        .tab-btn.active {
          color: #e2e4f0;
          border-bottom-color: #ff1a6c;
        }

        .tab-panel { display: none; }
        .tab-panel.active { display: block; }

        /* ── HIGHLIGHT LIST ── */
        .highlight-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        /* ── CHAPTER LIST ── */
        .chapter-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .no-chapters {
          text-align: center;
          padding: 40px;
          font-family: 'Share Tech Mono', monospace;
          font-size: 11px;
          color: #3d4268;
          letter-spacing: 1px;
          border: 1px dashed #1e2240;
        }

        /* ── STATS BAR ── */
        .stats-bar {
          display: flex;
          gap: 1px;
          margin-bottom: 28px;
        }

        .stat-item {
          flex: 1;
          padding: 12px;
          background: #0b0d14;
          border: 1px solid #1e2240;
          text-align: center;
        }

        .stat-num {
          font-family: 'Orbitron', monospace;
          font-size: 20px;
          font-weight: 900;
          display: block;
        }

        .stat-num.indigo { color: #6366f1; }
        .stat-num.pink   { color: #ff1a6c; }
        .stat-num.muted  { color: #7c82a8; }

        .stat-lbl {
          font-family: 'Share Tech Mono', monospace;
          font-size: 8px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #3d4268;
          margin-top: 3px;
          display: block;
        }
      </style>

      <div class="topic-wrap">

        <!-- BREADCRUMB -->
        <div class="breadcrumb">
          ${t.phase}<span class="bc-sep">/</span><span>${t.title}</span>
        </div>

        <!-- HEADER -->
        <div class="topic-header">
          <div class="topic-icon-big">${t.icon}</div>
          <div class="topic-info">
            <div class="topic-phase-tag">// ${t.phase}</div>
            <h1 class="topic-title">${t.title}</h1>
            <div class="topic-tags">
              <span class="tag tag-muted">⏱ ${t.duration || '4h+'}</span>
              <span class="tag tag-indigo">⬡ ${t.highlights.length} highlights</span>
              ${hasChapters ? `<span class="tag tag-pink">◈ ${t.chapters.length} capítulos</span>` : ''}
              <span class="tag tag-muted ${t.status === 'done' ? 'tag-pink' : ''}">${this._statusLabel(t.status)}</span>
            </div>
          </div>
        </div>

        <!-- STATS -->
        <div class="stats-bar">
          <div class="stat-item">
            <span class="stat-num indigo">${t.highlights.length}</span>
            <span class="stat-lbl">Highlights</span>
          </div>
          <div class="stat-item">
            <span class="stat-num pink">${hasChapters ? t.chapters.length : '—'}</span>
            <span class="stat-lbl">Capítulos</span>
          </div>
          <div class="stat-item">
            <span class="stat-num muted">${t.duration || 'N/A'}</span>
            <span class="stat-lbl">Duración</span>
          </div>
        </div>

        <!-- VIDEO PLAYER -->
        <div class="player-section">
          <div class="section-label"><span class="sl-accent">▶</span> Video principal</div>
          <div class="player-wrapper">
            <iframe
              id="yt-player"
              src="https://www.youtube.com/embed/${t.videoId}?rel=0&modestbranding=1"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              loading="lazy"
            ></iframe>
          </div>
          <div class="player-meta">
            <span>youtube.com/watch?v=${t.videoId}</span>
            <span>${t.duration || ''}</span>
          </div>
        </div>

        <!-- TABS: HIGHLIGHTS / CHAPTERS -->
        <div class="tabs">
          <button class="tab-btn active" data-tab="highlights">
            Highlights (${t.highlights.length})
          </button>
          ${hasChapters ? `
            <button class="tab-btn" data-tab="chapters">
              Capítulos (${t.chapters.length})
            </button>
          ` : ''}
        </div>

        <!-- HIGHLIGHTS PANEL -->
        <div class="tab-panel active" id="panel-highlights">
          <div class="highlight-list" id="highlight-list"></div>
        </div>

        <!-- CHAPTERS PANEL -->
        ${hasChapters ? `
          <div class="tab-panel" id="panel-chapters">
            <div class="chapter-list" id="chapter-list"></div>
          </div>
        ` : ''}

      </div>
    `;

    // Build highlight cards
    const hlList = this.shadowRoot.getElementById('highlight-list');
    t.highlights.forEach(hl => {
      const card = document.createElement('highlight-card');
      card.setAttribute('timestamp', hl.timestamp);
      card.setAttribute('title', hl.title);
      card.setAttribute('desc', hl.desc || '');
      card.setAttribute('video-id', hl.videoId || t.videoId);
      hlList.appendChild(card);
    });

    // Build chapter cards
    if (hasChapters) {
      const chList = this.shadowRoot.getElementById('chapter-list');
      t.chapters.forEach((ch, i) => {
        const card = document.createElement('chapter-card');
        card.setAttribute('chapter-num', i + 1);
        card.setAttribute('title', ch.title);
        if (ch.duration) card.setAttribute('duration', ch.duration);
        if (ch.videoId)  card.setAttribute('video-id', ch.videoId);

        // Add chapter's own highlights
        (ch.highlights || []).forEach(hl => {
          const hlCard = document.createElement('highlight-card');
          hlCard.setAttribute('timestamp', hl.timestamp);
          hlCard.setAttribute('title', hl.title);
          hlCard.setAttribute('desc', hl.desc || '');
          hlCard.setAttribute('video-id', hl.videoId || ch.videoId || t.videoId);
          card.appendChild(hlCard);
        });

        chList.appendChild(card);
      });
    }

    // Tab switching
    this.shadowRoot.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.shadowRoot.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        this.shadowRoot.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const panel = this.shadowRoot.getElementById(`panel-${btn.dataset.tab}`);
        if (panel) panel.classList.add('active');
      });
    });
  }

  _statusLabel(status) {
    const map = {
      'locked':      '🔒 Bloqueado',
      'available':   '● Disponible',
      'in-progress': '◐ En progreso',
      'done':        '✓ Completado',
    };
    return map[status] || status;
  }
}

customElements.define('topic-view', TopicView);