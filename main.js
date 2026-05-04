/**
 * app.js — Main application controller
 */

(function () {
  'use strict';

  // ── HELPERS ──────────────────────────────────────────────────────────
  function flatTopics() {
    const data = window.COURSE_DATA;
    if (!data) return [];
    return data.phases.flatMap(p => p.topics);
  }

  function findTopic(id) {
    return flatTopics().find(t => t.id === id);
  }

  // ── INIT ─────────────────────────────────────────────────────────────
  function init() {
    const skillTree  = document.getElementById('main-skill-tree');
    const topicView  = document.getElementById('topic-view');
    const welcome    = document.getElementById('welcome-screen');

    if (!skillTree || !topicView || !welcome) return;

    // Listen for topic selection from the skill tree
    document.addEventListener('topic-selected', (e) => {
      const { topicId } = e.detail;
      const topic = findTopic(topicId);
      if (!topic) return;

      // Show topic view, hide welcome
      welcome.style.display = 'none';
      topicView.removeAttribute('hidden');

      // Load content
      topicView.loadTopic(topic);

      // Scroll content area to top
      const contentArea = document.getElementById('content-area');
      if (contentArea) contentArea.scrollTop = 0;

      // Update page title
      document.title = `${topic.title} — DevPath`;

      // Save last opened topic
      try { sessionStorage.setItem('lastTopic', topicId); } catch (_) {}
    });

    // Restore last topic if any
    try {
      const lastId = sessionStorage.getItem('lastTopic');
      if (lastId && findTopic(lastId)) {
        // Small delay to let components mount
        setTimeout(() => {
          document.dispatchEvent(new CustomEvent('topic-selected', {
            detail: { topicId: lastId }
          }));
          // Also mark node as active inside skill tree
          const tree = document.getElementById('main-skill-tree');
          if (tree && tree._setActive) tree._setActive(lastId);
        }, 100);
      }
    } catch (_) {}
  }

  // ── RUN ──────────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();