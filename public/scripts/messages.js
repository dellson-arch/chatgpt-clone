// Lightweight message + UI handlers for the chat UI.
// - Mobile-first vanilla JS
// - sendMessage logic documented concisely
// - sidebar open/close for mobile, theme toggle kept as-is

(function () {
  const form = document.getElementById('composer');
  const input = document.getElementById('input');
  const messagesEl = document.getElementById('messages');
  const menuBtn = document.getElementById('menuBtn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const chatsList = document.getElementById('chatsList');
  const themeToggle = document.getElementById('themeToggle');
  const themeToggleDesktop = document.getElementById('themeToggleDesktop');
  const shareBtn = document.getElementById('shareBtn');
  const toastEl = document.getElementById('toast');
  const root = document.querySelector('.app');

  // show small toast
  function showToast(msg = '') {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    toastEl.setAttribute('aria-hidden', 'false');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => {
      toastEl.classList.remove('show');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 1400);
  }

  // render message bubble
  function renderMessage(text, who = 'bot') {
    if (!messagesEl) return;
    const li = document.createElement('li');
    li.className = `msg ${who}`;
    li.textContent = text;
    messagesEl.appendChild(li);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  // sendMessage: validate, render user message, clear+focus input, simulate bot reply
  function sendMessage(value) {
    const text = (value || '').trim();
    if (!text) return; // ignore empty
    renderMessage(text, 'user');          // immediate UX feedback
    if (input) { input.value = ''; input.focus(); }
    
    
    // 🚀 Send message to server via socket.io
  try {
    socket.emit('ai-message',  text );

  } catch (err) {
    console.error("Socket emit failed:", err);
    renderMessage("⚠️ Error: failed to send your message.", 'bot');
  }
  }
 

  // form submit & enter handling
  if (form && input) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      sendMessage(input.value);
    });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) {
        ev.preventDefault();
        sendMessage(input.value);
      }
    });
  }

  // theme toggle (keeps both toggles in sync)
  function toggleTheme() {
    if (!root) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    const icon = next === 'dark' ? '☀️' : '🌙';
    if (themeToggle) themeToggle.textContent = icon;
    if (themeToggleDesktop) themeToggleDesktop.textContent = icon;
  }
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
  if (themeToggleDesktop) themeToggleDesktop.addEventListener('click', toggleTheme);

  // sidebar open/close (mobile)
  function openSidebar() {
    if (!sidebar) return;
    sidebar.classList.add('open');
    sidebar.setAttribute('aria-hidden', 'false');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    if (overlay) { overlay.classList.add('show'); overlay.setAttribute('aria-hidden', 'false'); }
    document.body.classList.add('no-scroll');
    const first = sidebar.querySelector('.chat-item');
    if (first && first.focus) first.focus();
  }
  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove('open');
    sidebar.setAttribute('aria-hidden', 'true');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    if (overlay) { overlay.classList.remove('show'); overlay.setAttribute('aria-hidden', 'true'); }
    document.body.classList.remove('no-scroll');
  }
  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
    });
  }
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // selecting a chat closes sidebar on mobile and marks active
  if (chatsList) {
    chatsList.addEventListener('click', function (ev) {
      const item = ev.target.closest('.chat-item');
      if (!item) return;
      const prev = chatsList.querySelector('.chat-item.active');
      if (prev) prev.classList.remove('active');
      item.classList.add('active');
      // optionally load the conversation here
      if (sidebar && sidebar.classList.contains('open')) closeSidebar();
    });
  }

  // share / copy conversation
  if (shareBtn && messagesEl) {
    shareBtn.addEventListener('click', function () {
      const nodes = Array.from(messagesEl.querySelectorAll('.msg'));
      if (!nodes.length) { showToast('No messages'); return; }
      const text = nodes.map(n => (n.classList.contains('user') ? 'You: ' : 'Bot: ') + n.textContent).join('\n\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Copied'));
      } else {
        window.prompt('Copy conversation', text);
      }
    });
  }

  // initial message
  renderMessage('Hello — ask me anything', 'bot');
   // listen for server AI response
  if (typeof socket !== "undefined") {
    socket.on("ai-message-response", function (data) {
      try {
        renderMessage(data, "bot");
      } catch (err) {
        console.error("Failed to render AI response:", err);
        renderMessage("⚠️ Error showing AI response.", "bot");
      }
    });
  }

})();