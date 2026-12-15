(function () {
  const STORAGE_KEY = 'rastro_oculto_save_v1';

  const PIX_CONFIG = {
    merchantName: 'RASTRO OCULTO GAMES',
    pixKeyDisplay: 'pix@rastrooculto.com.br',
    retryPrice: '1,90',
    singlePrice: '2,90',
    vipPrice: '16,90',
    mpLinkRetry: 'https://mpago.la/2iaYP1B',
    mpLinkSingle: 'https://mpago.la/1FVM7Qu',
    mpLinkVip: 'https://mpago.la/1nzr5SN'
  };

  let state = loadState();
  let activeCase = null;
  let caseStartTimestamp = null;
  let currentPinInput = '';
  let quizSelections = {};
  let toastTimer = null;
  let audioCtx = null;

  function loadState() {
    const defaults = {
      soundEnabled: true,
      isVip: false,
      unlockedCases: ['case_01', 'case_02'],
      lockedForRetry: {},
      solvedCases: {},
      cluesByCase: {},
      vaultUnlockedByCase: {},
      hintsByCase: {}
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Object.assign({}, defaults, parsed, {
          lockedForRetry: parsed.lockedForRetry || {}
        });
      }
    } catch (e) {}
    return defaults;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  /* ================= PROCEDURAL SOUND ENGINE ================= */
  function playTone(type) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;

      const makeBeep = (freq, start, dur, vol = 0.06, wave = 'sine') => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(vol, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };

      if (type === 'tap') {
        makeBeep(520, now, 0.045, 0.035, 'triangle');
      } else if (type === 'key') {
        makeBeep(740, now, 0.06, 0.05, 'sine');
      } else if (type === 'error') {
        makeBeep(170, now, 0.12, 0.08, 'sawtooth');
        makeBeep(140, now + 0.13, 0.16, 0.08, 'sawtooth');
      } else if (type === 'clue') {
        makeBeep(587.33, now, 0.11, 0.06, 'sine');
        makeBeep(880, now + 0.1, 0.22, 0.07, 'sine');
      } else if (type === 'unlock') {
        makeBeep(523.25, now, 0.09, 0.07);
        makeBeep(659.25, now + 0.09, 0.09, 0.07);
        makeBeep(1046.5, now + 0.18, 0.28, 0.08);
      } else if (type === 'win') {
        makeBeep(523.25, now, 0.12, 0.08);
        makeBeep(659.25, now + 0.12, 0.12, 0.08);
        makeBeep(783.99, now + 0.24, 0.12, 0.08);
        makeBeep(1046.5, now + 0.36, 0.4, 0.09);
      }
    } catch (e) {}
  }

  /* ================= DOM REFERENCES ================= */
  const hubScreen = document.getElementById('hubScreen');
  const phoneScreen = document.getElementById('phoneScreen');
  const casesListEl = document.getElementById('casesList');
  const vipStatusLabel = document.getElementById('vipStatusLabel');
  const btnToggleSound = document.getElementById('btnToggleSound');
  const btnOpenVipHeader = document.getElementById('btnOpenVipHeader');

  const phoneHomeView = document.getElementById('phoneHomeView');
  const activeAppView = document.getElementById('activeAppView');
  const activeAppTitle = document.getElementById('activeAppTitle');
  const activeAppBody = document.getElementById('activeAppBody');
  const btnCloseApp = document.getElementById('btnCloseApp');
  const clueCounter = document.getElementById('clueCounter');
  const clueToast = document.getElementById('clueToast');
  const clueToastText = document.getElementById('clueToastText');

  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const btnCloseModal = document.getElementById('btnCloseModal');

  /* ================= HUB RENDERING ================= */
  function isCaseUnlocked(caseObj) {
    return caseObj.isFree || state.isVip || state.unlockedCases.includes(caseObj.id);
  }

  function renderHub() {
    btnToggleSound.textContent = state.soundEnabled ? '🔊' : '🔇';
    if (state.isVip) {
      vipStatusLabel.textContent = '👑 Passe Investigador VIP Ativo';
      vipStatusLabel.className = 'status-vip';
      btnOpenVipHeader.textContent = '👑 VIP Ativo';
    } else {
      vipStatusLabel.textContent = 'Acesso Padrão';
      vipStatusLabel.className = 'status-free';
      btnOpenVipHeader.textContent = '👑 Passe VIP';
    }

    casesListEl.innerHTML = '';
    window.CASES_DATA.forEach((c) => {
      const unlocked = isCaseUnlocked(c);
      const solved = Boolean(state.solvedCases[c.id]);
      const retryBlocked = !c.freeRetries && !state.isVip && Boolean(state.lockedForRetry[c.id]) && !solved;
      const foundCount = (state.cluesByCase[c.id] || []).length;
      const totalClues = c.clues ? c.clues.length : 0;

      const card = document.createElement('div');
      card.className = 'case-card' + (solved ? ' solved' : '');

      let badgeHtml = '';
      if (solved) {
        badgeHtml = `<span class="case-badge badge-solved">✓ CASO ENCERRADO</span>`;
      } else if (retryBlocked) {
        badgeHtml = `<span class="case-badge badge-locked">🔄 REAVALIAR: R$ ${PIX_CONFIG.retryPrice}</span>`;
      } else if (c.isFree && c.freeRetries) {
        badgeHtml = `<span class="case-badge badge-free">GRÁTIS • LIVRE</span>`;
      } else if (c.isFree && !c.freeRetries) {
        badgeHtml = `<span class="case-badge badge-free">GRÁTIS • 1 CHANCE</span>`;
      } else if (unlocked && c.playable) {
        badgeHtml = `<span class="case-badge badge-free">LIBERADO</span>`;
      } else if (unlocked && !c.playable) {
        badgeHtml = `<span class="case-badge badge-locked">INCLUÍDO NO VIP</span>`;
      } else {
        badgeHtml = `<span class="case-badge badge-locked">🔒 R$ ${c.priceSingle || PIX_CONFIG.singlePrice}</span>`;
      }

      let ctaText = 'Investigar Celular ›';
      let ctaClass = 'btn-case-cta';
      if (!unlocked) {
        ctaText = `Comprar R$ ${c.priceSingle || PIX_CONFIG.singlePrice} ›`;
        ctaClass = 'btn-case-cta vip-cta';
      } else if (!c.playable) {
        ctaText = 'Ver Prévia ›';
      } else if (solved) {
        ctaText = 'Reabrir Caso ›';
      } else if (retryBlocked) {
        ctaText = 'Revisar / Reavaliar ›';
      }

      const progressInfo = c.playable
        ? `<span>🔍 Pistas: ${foundCount}/${totalClues} • ${c.duration}</span>`
        : `<span>📅 ${c.releaseNote}</span>`;

      card.innerHTML = `
        <div class="case-top">
          <span class="case-number">${c.number} • ${c.difficulty}</span>
          ${badgeHtml}
        </div>
        <h4>${c.title}</h4>
        <p>${c.teaser}</p>
        <div class="case-meta">
          ${progressInfo}
          <span class="${ctaClass}">${ctaText}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        playTone('tap');
        if (!unlocked) {
          openPaywallModal(c);
        } else if (!c.playable) {
          openUpcomingModal(c);
        } else {
          launchCase(c.id);
        }
      });

      casesListEl.appendChild(card);
    });
  }

  /* ================= LAUNCH CASE & PHONE HOME ================= */
  function launchCase(caseId) {
    activeCase = window.CASES_DATA.find((c) => c.id === caseId);
    if (!activeCase) return;

    if (!state.cluesByCase[caseId]) state.cluesByCase[caseId] = [];
    if (!state.hintsByCase[caseId]) state.hintsByCase[caseId] = 0;
    currentPinInput = '';
    quizSelections = {};
    caseStartTimestamp = Date.now();

    document.getElementById('phoneClock').textContent = activeCase.clockTime;
    document.getElementById('bigClockTime').textContent = activeCase.clockTime;
    document.getElementById('bigClockDate').textContent = activeCase.clockDate;
    document.getElementById('phoneBattery').textContent = activeCase.battery;
    document.getElementById('victimDeviceName').textContent = activeCase.deviceName;
    document.getElementById('logsAppLabel').textContent = activeCase.logsAppLabel || 'SmartLog';

    const unreadChats = activeCase.chats.reduce((acc, ch) => acc + (ch.unread || 0), 0);
    const badgeChat = document.getElementById('badgeChat');
    badgeChat.textContent = unreadChats;
    badgeChat.style.display = unreadChats > 0 ? 'flex' : 'none';

    const badgeMail = document.getElementById('badgeMail');
    badgeMail.textContent = activeCase.mails.length;

    updateVaultBadge();
    updateClueCounter();
    renderNotifications();
    closePhoneApp();

    hubScreen.classList.remove('active');
    phoneScreen.classList.add('active');

    // Show briefing automatically first time entering the case
    if ((state.cluesByCase[caseId] || []).length === 0 && !state.solvedCases[caseId]) {
      openBriefingModal();
    }
  }

  function updateVaultBadge() {
    const badgeVault = document.getElementById('badgeVault');
    const isUnlocked = Boolean(state.vaultUnlockedByCase[activeCase.id]);
    badgeVault.textContent = isUnlocked ? '🔓' : '🔒';
  }

  function renderNotifications() {
    const stack = document.getElementById('notifStack');
    stack.innerHTML = '';
    (activeCase.notifications || []).forEach((n) => {
      const div = document.createElement('div');
      div.className = 'notif-card';
      div.innerHTML = `
        <div class="notif-head"><span>${n.source}</span><span>Toque para abrir</span></div>
        <div class="notif-body">${n.text}</div>
      `;
      div.addEventListener('click', () => {
        playTone('tap');
        openPhoneApp(n.app);
      });
      stack.appendChild(div);
    });
  }

  /* ================= CLUE DISCOVERY SYSTEM ================= */
  function registerClue(clueId) {
    if (!activeCase || !clueId) return;
    const list = state.cluesByCase[activeCase.id] || [];
    if (list.includes(clueId)) return;

    const clueObj = activeCase.clues.find((c) => c.id === clueId);
    if (!clueObj) return;

    list.push(clueId);
    state.cluesByCase[activeCase.id] = list;
    saveState();
    updateClueCounter();
    playTone('clue');

    clueToastText.textContent = clueObj.label;
    clueToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      clueToast.classList.remove('show');
    }, 3400);
  }

  function updateClueCounter() {
    if (!activeCase) return;
    const found = (state.cluesByCase[activeCase.id] || []).length;
    const total = activeCase.clues.length;
    clueCounter.textContent = `${found}/${total}`;
  }

  /* ================= SMARTPHONE APPS ================= */
  function openPhoneApp(appKey) {
    phoneHomeView.classList.add('hidden');
    activeAppView.classList.remove('hidden');
    btnCloseApp.onclick = () => {
      playTone('tap');
      closePhoneApp();
    };
    btnCloseApp.textContent = '‹ Início';

    if (appKey === 'chat') renderChatList();
    else if (appKey === 'photos') renderGallery();
    else if (appKey === 'bank') renderBank();
    else if (appKey === 'vault') renderVault();
    else if (appKey === 'mail') renderMailList();
    else if (appKey === 'logs') renderLogs();
  }

  function closePhoneApp() {
    activeAppView.classList.add('hidden');
    phoneHomeView.classList.remove('hidden');
  }

  /* --- 1. ZAPCHAT --- */
  function renderChatList() {
    activeAppTitle.textContent = '💬 ZapChat';
    btnCloseApp.textContent = '‹ Início';
    btnCloseApp.onclick = () => { playTone('tap'); closePhoneApp(); };

    activeAppBody.innerHTML = '';
    activeCase.chats.forEach((ch) => {
      const row = document.createElement('div');
      row.className = 'chat-list-item';
      row.innerHTML = `
        <div class="chat-avatar">${ch.avatar}</div>
        <div class="chat-info">
          <div class="chat-row-top">
            <span class="chat-name">${ch.name}</span>
            <span class="chat-time">${ch.time}</span>
          </div>
          <div class="chat-preview">${ch.preview}</div>
        </div>
      `;
      row.addEventListener('click', () => {
        playTone('tap');
        renderChatThread(ch);
      });
      activeAppBody.appendChild(row);
    });
  }

  function renderChatThread(chat) {
    activeAppTitle.textContent = chat.name;
    btnCloseApp.textContent = '‹ Conversas';
    btnCloseApp.onclick = () => { playTone('tap'); renderChatList(); };

    if (chat.clueId) registerClue(chat.clueId);

    const wrap = document.createElement('div');
    wrap.className = 'chat-thread';
    wrap.innerHTML = `<div class="chat-role-banner">Vínculo identificado: <strong>${chat.role}</strong></div>`;

    chat.messages.forEach((m) => {
      const b = document.createElement('div');
      b.className = 'msg-bubble ' + (m.dir === 'out' ? 'msg-out' : 'msg-in');

      if (m.audioTranscript) {
        b.innerHTML = `
          <div class="msg-audio-box">
            <div class="audio-row">
              <span class="audio-play-icon">▶ Áudio (${m.audioDuration})</span>
              <div class="audio-bars"></div>
            </div>
            <div class="audio-transcript hidden">${m.audioTranscript}</div>
            <small style="font-size:0.67rem;color:#93c5fd;">Toque para ouvir / transcrever perícia</small>
          </div>
          <span class="msg-time">${m.time}</span>
        `;
        const box = b.querySelector('.msg-audio-box');
        const tr = b.querySelector('.audio-transcript');
        const icon = b.querySelector('.audio-play-icon');
        box.addEventListener('click', () => {
          playTone('key');
          tr.classList.toggle('hidden');
          icon.textContent = tr.classList.contains('hidden')
            ? `▶ Áudio (${m.audioDuration})`
            : `🔊 Transcrição (${m.audioDuration})`;
        });
      } else {
        b.innerHTML = `<div>${m.text}</div><span class="msg-time">${m.time}</span>`;
      }

      wrap.appendChild(b);
    });

    activeAppBody.innerHTML = '';
    activeAppBody.appendChild(wrap);
  }

  /* --- 2. GALERIA --- */
  function renderGallery() {
    activeAppTitle.textContent = '📸 Galeria';
    btnCloseApp.textContent = '‹ Início';
    btnCloseApp.onclick = () => { playTone('tap'); closePhoneApp(); };

    const grid = document.createElement('div');
    grid.className = 'gallery-grid';

    activeCase.photos.forEach((p) => {
      const item = document.createElement('div');
      item.className = 'photo-thumb';
      const mediaHtml = p.img
        ? `<img src="${p.img}" alt="${p.title}" loading="lazy" />`
        : p.svg;
      item.innerHTML = `
        <div class="photo-art">${mediaHtml}</div>
        <div class="photo-caption-mini">${p.title}</div>
      `;
      item.addEventListener('click', () => {
        playTone('tap');
        renderPhotoDetail(p);
      });
      grid.appendChild(item);
    });

    activeAppBody.innerHTML = '';
    activeAppBody.appendChild(grid);
  }

  function renderPhotoDetail(photo) {
    activeAppTitle.textContent = photo.title;
    btnCloseApp.textContent = '‹ Galeria';
    btnCloseApp.onclick = () => { playTone('tap'); renderGallery(); };

    if (photo.clueId) registerClue(photo.clueId);

    const mediaHtml = photo.img
      ? `<img src="${photo.img}" alt="${photo.title}" />`
      : photo.svg;

    activeAppBody.innerHTML = `
      <div class="photo-detail-view">
        <div class="photo-detail-art">${mediaHtml}</div>
        <div class="photo-exif">
          <div class="photo-exif-meta">📍 METADADOS EXIF: ${photo.exif}</div>
          <p><strong>Análise Pericial da Imagem:</strong><br/>${photo.description}</p>
        </div>
      </div>
    `;
  }

  /* --- 3. VELOXBANK --- */
  function renderBank() {
    activeAppTitle.textContent = '🏦 VeloxBank';
    const b = activeCase.bank;

    let txHtml = '';
    b.transactions.forEach((t) => {
      if (t.clueId) registerClue(t.clueId);
      txHtml += `
        <div class="tx-item">
          <div>
            <div class="tx-title">${t.title}</div>
            <div class="tx-sub">${t.time} • ${t.sub}</div>
          </div>
          <div class="tx-amount ${t.type === 'out' ? 'tx-out' : 'tx-in'}">${t.amount}</div>
        </div>
      `;
    });

    activeAppBody.innerHTML = `
      <div class="bank-hero">
        <small>${b.accountOwner}</small>
        <div class="bank-balance">${b.balance}</div>
        <div class="bank-alert">${b.alert}</div>
      </div>
      <div class="tx-list">
        <h5 style="font-size:0.78rem;color:#94a3b8;margin-bottom:6px;">EXTRATO RECENTE</h5>
        ${txHtml}
      </div>
    `;
  }

  /* --- 4. COFRENOTAS (COM SENHA DE 4 DÍGITOS) --- */
  function renderVault() {
    activeAppTitle.textContent = '🔐 CofreNotas';
    const v = activeCase.vault;
    const isUnlocked = Boolean(state.vaultUnlockedByCase[activeCase.id]);

    let html = `<div class="notes-wrap">`;
    v.publicNotes.forEach((n) => {
      html += `
        <div class="note-card">
          <h5>${n.title}</h5>
          <p>${n.body}</p>
        </div>
      `;
    });

    if (isUnlocked) {
      v.secretNotes.forEach((sn) => {
        html += `
          <div class="note-card secret-note">
            <h5>🔓 ${sn.title}</h5>
            <p>${sn.body}</p>
          </div>
        `;
      });
      html += `</div>`;
      activeAppBody.innerHTML = html;
      return;
    }

    html += `
      <div class="vault-lock-box">
        <strong style="color:#fbbf24;font-size:0.9rem;">🔒 PASTA OCULTA CRIPTOGRAFADA</strong>
        <p style="font-size:0.76rem;color:#94a3b8;margin-top:4px;">Digite o PIN de 4 dígitos do proprietário</p>
        <div class="vault-pin-dots" id="pinDots">
          <div class="pin-dot"></div>
          <div class="pin-dot"></div>
          <div class="pin-dot"></div>
          <div class="pin-dot"></div>
        </div>
        <div class="keypad-grid" id="keypadGrid">
          ${[1,2,3,4,5,6,7,8,9,'C',0,'⌫'].map((k) => `<button class="key-btn" data-key="${k}">${k}</button>`).join('')}
        </div>
      </div>
    </div>`;

    activeAppBody.innerHTML = html;
    currentPinInput = '';

    activeAppBody.querySelectorAll('.key-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleKeypadPress(btn.dataset.key));
    });
  }

  function handleKeypadPress(key) {
    const dots = activeAppBody.querySelectorAll('.pin-dot');
    dots.forEach((d) => d.classList.remove('error'));

    if (key === 'C') {
      playTone('tap');
      currentPinInput = '';
    } else if (key === '⌫') {
      playTone('tap');
      currentPinInput = currentPinInput.slice(0, -1);
    } else if (currentPinInput.length < 4) {
      playTone('key');
      currentPinInput += key;
    }

    dots.forEach((d, idx) => {
      d.textContent = currentPinInput[idx] ? currentPinInput[idx] : '';
    });

    if (currentPinInput.length === 4) {
      if (currentPinInput === activeCase.vault.pin) {
        playTone('unlock');
        state.vaultUnlockedByCase[activeCase.id] = true;
        saveState();
        updateVaultBadge();
        if (activeCase.vault.clueId) registerClue(activeCase.vault.clueId);
        setTimeout(() => renderVault(), 220);
      } else {
        playTone('error');
        dots.forEach((d) => d.classList.add('error'));
        setTimeout(() => {
          currentPinInput = '';
          dots.forEach((d) => {
            d.textContent = '';
            d.classList.remove('error');
          });
        }, 480);
      }
    }
  }

  /* --- 5. MAILBOX --- */
  function renderMailList() {
    activeAppTitle.textContent = '📧 MailBox';
    btnCloseApp.textContent = '‹ Início';
    btnCloseApp.onclick = () => { playTone('tap'); closePhoneApp(); };

    activeAppBody.innerHTML = '';
    activeCase.mails.forEach((m) => {
      const div = document.createElement('div');
      div.className = 'mail-item';
      div.innerHTML = `
        <div style="display:flex;justify-content:space-between;">
          <span class="mail-sender">${m.sender.split('<')[0]}</span>
          <span style="font-size:0.7rem;color:#64748b;">${m.time}</span>
        </div>
        <div class="mail-subject">${m.subject}</div>
        <div class="mail-snippet">${m.snippet}</div>
      `;
      div.addEventListener('click', () => {
        playTone('tap');
        renderMailReader(m);
      });
      activeAppBody.appendChild(div);
    });
  }

  function renderMailReader(mail) {
    activeAppTitle.textContent = 'E-mail';
    btnCloseApp.textContent = '‹ Caixa';
    btnCloseApp.onclick = () => { playTone('tap'); renderMailList(); };

    if (mail.clueId) registerClue(mail.clueId);

    activeAppBody.innerHTML = `
      <div class="mail-reader">
        <h4>${mail.subject}</h4>
        <div class="mail-reader-meta">
          <strong>De:</strong> ${mail.sender.replace('<', '&lt;').replace('>', '&gt;')}<br/>
          <strong>Data:</strong> ${mail.time}
        </div>
        <div class="mail-reader-body">${mail.body}</div>
      </div>
    `;
  }

  /* --- 6. SMARTLOG / PORTARIA --- */
  function renderLogs() {
    activeAppTitle.textContent = '🏢 ' + (activeCase.logsAppLabel || 'SmartLog');
    let html = `<div class="log-timeline">`;
    activeCase.logs.forEach((l) => {
      if (l.clueId) registerClue(l.clueId);
      html += `
        <div class="log-entry ${l.alert ? 'alert' : ''}">
          <div class="log-time">⏱ ${l.time}</div>
          <div class="log-text">${l.text}</div>
        </div>
      `;
    });
    html += `</div>`;
    activeAppBody.innerHTML = html;
  }

  /* ================= MODALS: BRIEFING, NOTEBOOK, HINTS, ACCUSE ================= */
  function showModal(title, htmlContent) {
    modalTitle.textContent = title;
    modalContent.innerHTML = htmlContent;
    modalOverlay.classList.remove('hidden');
  }

  function hideModal() {
    modalOverlay.classList.add('hidden');
  }

  function openBriefingModal() {
    const b = activeCase.briefing;
    showModal(`📋 ${activeCase.number}: ${activeCase.title}`, `
      <div style="background:rgba(225,29,72,0.12);border:1px solid rgba(225,29,72,0.3);padding:12px;border-radius:12px;margin-bottom:12px;">
        <div><strong>Investigado:</strong> ${b.victim}</div>
        <div><strong>Local:</strong> ${b.location}</div>
        <div><strong>Horário Crítico:</strong> ${b.incidentTime}</div>
      </div>
      <p style="white-space:pre-line;color:#e2e8f0;">${b.summary}</p>
      <button class="primary-btn" id="btnStartInvestigating">Acessar Celular Apreendido ›</button>
    `);
    document.getElementById('btnStartInvestigating').onclick = () => {
      playTone('tap');
      hideModal();
    };
  }

  function openNotebookModal() {
    const discovered = state.cluesByCase[activeCase.id] || [];
    let rows = '';
    activeCase.clues.forEach((c, idx) => {
      const has = discovered.includes(c.id);
      rows += `
        <div class="clue-item-row" style="opacity:${has ? '1' : '0.45'}">
          <span>${has ? '✅' : '⬜'}</span>
          <div>${has ? c.label : `Evidência Oculta #${idx + 1} — continue vasculhando os apps do aparelho.`}</div>
        </div>
      `;
    });
    showModal(`🗂️ Caderno Pericial (${discovered.length}/${activeCase.clues.length})`, `
      <p style="margin-bottom:12px;color:#94a3b8;font-size:0.8rem;">As pistas abaixo são registradas automaticamente conforme você examina conversas, fotos, e-mails, logs e cofres.</p>
      ${rows}
      <button class="secondary-btn" id="btnCloseNb">Continuar Investigação</button>
    `);
    document.getElementById('btnCloseNb').onclick = hideModal;
  }

  function openHintsModal() {
    const count = state.hintsByCase[activeCase.id] || 0;
    const total = activeCase.hints.length;

    let hintsHtml = '';
    for (let i = 0; i < count; i++) {
      hintsHtml += `
        <div class="note-card" style="margin-bottom:10px;">
          <p>${activeCase.hints[i]}</p>
        </div>
      `;
    }

    if (count === 0) {
      hintsHtml = `<p style="color:#94a3b8;margin-bottom:10px;">Travou em alguma senha ou contradição? Você pode solicitar até ${total} dicas da equipe forense sem estragar a experiência.</p>`;
    }

    const btnHtml = count < total
      ? `<button class="gold-btn" id="btnRevealNextHint">💡 Revelar Dica ${count + 1} de ${total}</button>`
      : `<p style="text-align:center;color:#fbbf24;font-weight:700;margin-top:8px;">Todas as dicas deste caso já foram reveladas.</p>`;

    showModal('💡 Auxílio da Perícia', `
      ${hintsHtml}
      ${btnHtml}
      <button class="secondary-btn" id="btnCloseHint">Voltar ao Celular</button>
    `);

    document.getElementById('btnCloseHint').onclick = hideModal;
    const btnNext = document.getElementById('btnRevealNextHint');
    if (btnNext) {
      btnNext.onclick = () => {
        playTone('clue');
        state.hintsByCase[activeCase.id] = count + 1;
        saveState();
        openHintsModal();
      };
    }
  }

  function openAccuseModal() {
    const isSolved = Boolean(state.solvedCases[activeCase.id]);
    const hasUnlimitedRetries = Boolean(activeCase.freeRetries) || Boolean(state.isVip);
    const isRetryLocked = !hasUnlimitedRetries && Boolean(state.lockedForRetry[activeCase.id]) && !isSolved;

    if (isRetryLocked) {
      openRetryPaywallModal(activeCase, null, activeCase.quiz.length);
      return;
    }

    const ruleBanner = hasUnlimitedRetries
      ? `<div style="background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3);padding:10px 12px;border-radius:11px;margin-bottom:12px;font-size:0.77rem;color:#a7f3d0;">
           🟢 <strong>Tentativas Livres:</strong> ${state.isVip ? 'Seu Pacote VIP garante reavaliações ilimitadas.' : 'Neste Caso #01 introdutório você pode reavaliar o laudo livremente até acertar.'}
         </div>`
      : `<div style="background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.4);padding:10px 12px;border-radius:11px;margin-bottom:12px;font-size:0.77rem;color:#fde68a;">
           ⚠️ <strong>ATENÇÃO — 1 TENTATIVA OFICIAL:</strong> Revise bem as provas! Se o promotor rejeitar seu laudo, uma nova reavaliação custará <strong>R$ ${activeCase.retryPrice || PIX_CONFIG.retryPrice}</strong> (ou ilimitada no VIP).
         </div>`;

    let formHtml = `
      ${ruleBanner}
      <p style="color:#94a3b8;font-size:0.8rem;margin-bottom:14px;">Para encerrar o inquérito e emitir o mandado oficial, responda corretamente às 3 conclusões da perícia:</p>
    `;

    activeCase.quiz.forEach((q, qIdx) => {
      formHtml += `<div class="quiz-group"><label class="q-title">${q.question}</label>`;
      q.options.forEach((opt, oIdx) => {
        const selected = quizSelections[qIdx] === oIdx ? 'selected' : '';
        formHtml += `<button class="quiz-option ${selected}" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>`;
      });
      formHtml += `</div>`;
    });

    formHtml += `
      <div id="accuseFeedback" style="margin:8px 0;font-weight:700;font-size:0.82rem;color:#fb7185;"></div>
      <button class="primary-btn" id="btnSubmitVerdict">🚨 Emitir Laudo Oficial</button>
    `;

    showModal('🚨 Solucionar Caso', formHtml);

    modalContent.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        playTone('tap');
        const q = Number(btn.dataset.q);
        const o = Number(btn.dataset.o);
        quizSelections[q] = o;
        modalContent.querySelectorAll(`.quiz-option[data-q="${q}"]`).forEach((el) => el.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    document.getElementById('btnSubmitVerdict').onclick = submitVerdict;
  }

  function submitVerdict() {
    const fb = document.getElementById('accuseFeedback');
    const totalQ = activeCase.quiz.length;

    if (Object.keys(quizSelections).length < totalQ) {
      playTone('error');
      fb.textContent = '⚠️ Selecione uma resposta para todas as 3 perguntas antes de enviar o laudo.';
      return;
    }

    let correctCount = 0;
    activeCase.quiz.forEach((q, idx) => {
      if (quizSelections[idx] === q.correctIndex) correctCount++;
    });

    if (correctCount < totalQ) {
      playTone('error');
      const hasUnlimitedRetries = Boolean(activeCase.freeRetries) || Boolean(state.isVip);

      if (hasUnlimitedRetries) {
        fb.textContent = `❌ Laudo rejeitado pelo promotor: você acertou ${correctCount} de ${totalQ} pontos. Revise os horários dos logs e o CofreNotas e tente novamente!`;
        return;
      }

      // Lock for R$ 1,90 retry!
      state.lockedForRetry[activeCase.id] = true;
      saveState();
      openRetryPaywallModal(activeCase, correctCount, totalQ);
      return;
    }

    // VICTORY!
    playTone('win');
    state.lockedForRetry[activeCase.id] = false;
    const elapsedSec = Math.max(45, Math.round((Date.now() - (caseStartTimestamp || Date.now())) / 1000));
    const mins = Math.floor(elapsedSec / 60);
    const secs = elapsedSec % 60;
    const timeFormatted = `${mins}m${secs < 10 ? '0' : ''}${secs}s`;
    const hintsUsed = state.hintsByCase[activeCase.id] || 0;

    if (!state.solvedCases[activeCase.id]) {
      state.solvedCases[activeCase.id] = { timeFormatted, hintsUsed };
    }
    saveState();

    // Find next unsolved case in sequence
    const currentIdx = window.CASES_DATA.findIndex((c) => c.id === activeCase.id);
    const nextCase = window.CASES_DATA.slice(currentIdx + 1).find((c) => !state.solvedCases[c.id]);
    let nextCtaHtml = '';
    if (nextCase) {
      if (isCaseUnlocked(nextCase) && nextCase.playable) {
        nextCtaHtml = `
          <button class="gold-btn" id="btnPlayNextCase">
            🕵️‍♂️ Jogar Grátis ${nextCase.number}: "${nextCase.title}" ›
          </button>
        `;
      } else {
        const p = nextCase.priceSingle || PIX_CONFIG.singlePrice;
        nextCtaHtml = `
          <button class="gold-btn" id="btnPlayNextCase">
            🔓 Abrir ${nextCase.number} por R$ ${p} (ou Pacote VIP) ›
          </button>
        `;
      }
    }

    showModal('🏆 INQUÉRITO SOLUCIONADO!', `
      <div style="background:rgba(16,185,129,0.16);border:1px solid rgba(16,185,129,0.45);padding:14px;border-radius:14px;margin-bottom:14px;">
        <div style="font-size:0.74rem;color:#6ee7b7;font-weight:800;">LAUDO PERICIAL APROVADO • ${activeCase.number}</div>
        <h4 style="font-size:1.05rem;margin:4px 0 8px;">${activeCase.title}</h4>
        <p style="font-size:0.82rem;color:#ecfdf5;">${activeCase.conclusion}</p>
        <div style="display:flex;gap:12px;margin-top:10px;font-size:0.76rem;color:#a7f3d0;font-family:'JetBrains Mono',monospace;">
          <span>⏱ Tempo: ${timeFormatted}</span>
          <span>💡 Dicas: ${hintsUsed}</span>
        </div>
      </div>

      <button class="secondary-btn" id="btnShareResult" style="border-color:#38bdf8;color:#93c5fd;">
        📲 Desafiar Amigos (WhatsApp / Stories)
      </button>

      ${nextCtaHtml}

      <button class="secondary-btn" id="btnReturnHubWin">Voltar à Central de Dossiês</button>
    `);

    document.getElementById('btnShareResult').onclick = () => shareViralCard(activeCase, timeFormatted, hintsUsed);

    const btnNext = document.getElementById('btnPlayNextCase');
    if (btnNext && nextCase) {
      btnNext.onclick = () => {
        playTone('tap');
        if (isCaseUnlocked(nextCase) && nextCase.playable) {
          hideModal();
          launchCase(nextCase.id);
        } else {
          openPaywallModal(nextCase);
        }
      };
    }

    document.getElementById('btnReturnHubWin').onclick = () => {
      playTone('tap');
      hideModal();
      exitToHub();
    };
  }

  function shareViralCard(caseObj, timeStr, hints) {
    const shareUrl = window.location.href.startsWith('http') ? window.location.href : 'https://rastrooculto.app';
    const text = `🕵️‍♂️ Resolvi o ${caseObj.number} ("${caseObj.title}") no RASTRO OCULTO em ${timeStr} usando ${hints} dica(s)!\n\n📱 Vasculhei o celular da cena do crime e descobri a mentira. Duvido você acertar de primeira:\n${shareUrl}`;

    if (navigator.share) {
      navigator.share({ title: 'Rastro Oculto', text }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      const btn = document.getElementById('btnShareResult');
      if (btn) btn.textContent = '✅ Desafio copiado! Cole no WhatsApp ou Stories';
    }
  }

  /* ================= RETRY PAYWALL MODAL (R$ 1,90) ================= */
  function openRetryPaywallModal(caseObj, correctCount, totalQ) {
    let selectedOption = 'retry'; // 'retry' (1,90) or 'vip' (14,90)
    const rPrice = caseObj.retryPrice || PIX_CONFIG.retryPrice;
    const scoreMsg = correctCount !== null
      ? `Você acertou <strong>${correctCount} de ${totalQ}</strong> conclusões do inquérito.`
      : `Sua tentativa oficial neste caso já foi utilizada.`;

    function renderRetryChoice() {
      showModal('🔒 Laudo Rejeitado — Reavaliar', `
        <div style="background:rgba(244,63,94,0.14);border:1px solid rgba(244,63,94,0.4);padding:12px;border-radius:13px;margin-bottom:14px;">
          <strong style="color:#fda4af;display:block;margin-bottom:3px;">❌ O Promotor arquivou sua acusação!</strong>
          <p style="font-size:0.8rem;color:#fecdd3;">${scoreMsg} Você ainda pode vasculhar o celular gratuitamente para achar o detalhe que faltou, e liberar uma nova avaliação abaixo:</p>
        </div>

        <div class="plan-box ${selectedOption === 'retry' ? 'featured' : ''}" id="optRetrySingle">
          <span class="plan-tag">ACESSO IMEDIATO</span>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <strong style="font-size:0.92rem;color:#fff;">🔄 Nova Tentativa de Laudo</strong>
              <p style="font-size:0.75rem;color:#cbd5e1;margin-top:2px;">Libera nova avaliação oficial no ${caseObj.number}</p>
            </div>
            <div style="font-size:1.2rem;font-weight:900;color:#34d399;">R$ ${rPrice}</div>
          </div>
        </div>

        <div class="plan-box ${selectedOption === 'vip' ? 'featured' : ''}" id="optRetryVip">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <strong style="font-size:0.9rem;color:#fbbf24;">👑 Pacote VIP (Todos os 10 Casos)</strong>
              <p style="font-size:0.74rem;color:#94a3b8;margin-top:2px;">Desbloqueia TODOS os casos + <strong>Tentativas Ilimitadas</strong> sem pagar R$ 1,90</p>
            </div>
            <div style="font-size:1.1rem;font-weight:900;color:#fbbf24;">R$ ${PIX_CONFIG.vipPrice}</div>
          </div>
        </div>

        <button class="gold-btn" id="btnProceedRetryPix">
          ⚡ Liberar via Pix (${selectedOption === 'retry' ? 'R$ ' + rPrice : 'R$ ' + PIX_CONFIG.vipPrice})
        </button>
        <button class="secondary-btn" id="btnBackToPhoneClues">🔍 Revisar Pistas no Celular Antes</button>
      `);

      document.getElementById('optRetrySingle').onclick = () => {
        playTone('tap');
        selectedOption = 'retry';
        renderRetryChoice();
      };
      document.getElementById('optRetryVip').onclick = () => {
        playTone('tap');
        selectedOption = 'vip';
        renderRetryChoice();
      };
      document.getElementById('btnBackToPhoneClues').onclick = () => {
        playTone('tap');
        hideModal();
      };
      document.getElementById('btnProceedRetryPix').onclick = () => {
        playTone('clue');
        if (selectedOption === 'vip') {
          renderPixCheckout({
            title: `Pacote VIP (Todos os ${window.CASES_DATA.length} Casos + Tentativas Livres)`,
            price: PIX_CONFIG.vipPrice,
            mpUrl: PIX_CONFIG.mpLinkVip,
            onApproved: () => {
              state.isVip = true;
              state.lockedForRetry[caseObj.id] = false;
              saveState();
              renderHub();
              openAccuseModal();
            }
          });
        } else {
          renderPixCheckout({
            title: `Nova Tentativa de Laudo — ${caseObj.number}`,
            price: rPrice,
            mpUrl: PIX_CONFIG.mpLinkRetry,
            onApproved: () => {
              state.lockedForRetry[caseObj.id] = false;
              saveState();
              renderHub();
              openAccuseModal();
            }
          });
        }
      };
    }

    renderRetryChoice();
  }

  /* ================= CASE UNLOCK (R$ 2,90) & VIP PACKAGE PAYWALL ================= */
  function openPaywallModal(targetCase) {
    const canBuySingle = Boolean(targetCase && !targetCase.isFree && !isCaseUnlocked(targetCase));
    let selectedPlan = canBuySingle ? 'single' : 'vip';
    const singlePrice = (targetCase && targetCase.priceSingle) ? targetCase.priceSingle : PIX_CONFIG.singlePrice;
    const singleTitle = targetCase ? `${targetCase.number}: ${targetCase.title}` : 'Caso Avulso';
    const totalCasesCount = window.CASES_DATA.length;

    function renderOfferStep() {
      showModal('🔓 Liberar Investigação', `
        <div style="text-align:center;margin-bottom:14px;">
          <span class="tag-live">PREÇO ACESSÍVEL • PIX INSTANTÂNEO</span>
          <h4 style="font-size:1.1rem;margin-top:4px;">Escolha como deseja investigar</h4>
          <p style="font-size:0.79rem;color:#94a3b8;margin-top:3px;">Liberação imediata no navegador, sem cadastro e sem mensalidade.</p>
        </div>

        ${canBuySingle ? `
        <div class="plan-box ${selectedPlan === 'single' ? 'featured' : ''}" id="planSingleBox">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <strong style="font-size:0.92rem;color:#fff;">🕵️‍♂️ Desbloquear ${singleTitle}</strong>
              <p style="font-size:0.74rem;color:#cbd5e1;margin-top:2px;">Inclui acesso completo ao celular + 1 tentativa oficial de laudo</p>
            </div>
            <div style="font-size:1.2rem;font-weight:900;color:#34d399;white-space:nowrap;margin-left:8px;">R$ ${singlePrice}</div>
          </div>
        </div>` : ''}

        <div class="plan-box ${selectedPlan === 'vip' ? 'featured' : ''}" id="planVipBox">
          <span class="plan-tag">MELHOR CUSTO-BENEFÍCIO</span>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <strong style="font-size:0.94rem;color:#fbbf24;">👑 Pacote VIP (${totalCasesCount} Casos)</strong>
              <p style="font-size:0.75rem;color:#cbd5e1;margin-top:2px;">Libera <strong>TODOS os ${totalCasesCount} dossiês</strong> da temporada + <strong>Tentativas Ilimitadas</strong> (sem pagar R$ ${PIX_CONFIG.retryPrice} se errar)</p>
            </div>
            <div style="text-align:right;white-space:nowrap;margin-left:8px;">
              <span style="font-size:0.69rem;text-decoration:line-through;color:#64748b;">R$ 29,00</span>
              <div style="font-size:1.18rem;font-weight:900;color:#fbbf24;">R$ ${PIX_CONFIG.vipPrice}</div>
            </div>
          </div>
        </div>

        <button class="gold-btn" id="btnGeneratePix">
          ⚡ Pagar R$ ${selectedPlan === 'vip' ? PIX_CONFIG.vipPrice : singlePrice} via Pix
        </button>
        <p style="text-align:center;font-size:0.71rem;color:#64748b;margin-top:10px;">🔒 Pagamento único via Pix • Progresso salvo no seu aparelho</p>
      `);

      const vipBox = document.getElementById('planVipBox');
      const singleBox = document.getElementById('planSingleBox');
      if (vipBox) {
        vipBox.onclick = () => { playTone('tap'); selectedPlan = 'vip'; renderOfferStep(); };
      }
      if (singleBox) {
        singleBox.onclick = () => { playTone('tap'); selectedPlan = 'single'; renderOfferStep(); };
      }

      document.getElementById('btnGeneratePix').onclick = () => {
        playTone('clue');
        if (selectedPlan === 'vip') {
          renderPixCheckout({
            title: `Pacote VIP Completo (${totalCasesCount} Casos + Tentativas Livres)`,
            price: PIX_CONFIG.vipPrice,
            mpUrl: PIX_CONFIG.mpLinkVip,
            onApproved: () => {
              state.isVip = true;
              saveState();
              renderHub();
              hideModal();
              if (targetCase && targetCase.playable) launchCase(targetCase.id);
            }
          });
        } else {
          renderPixCheckout({
            title: `Desbloqueio ${singleTitle}`,
            price: singlePrice,
            mpUrl: PIX_CONFIG.mpLinkSingle,
            onApproved: () => {
              if (targetCase && !state.unlockedCases.includes(targetCase.id)) {
                state.unlockedCases.push(targetCase.id);
              }
              saveState();
              renderHub();
              hideModal();
              if (targetCase && targetCase.playable) launchCase(targetCase.id);
            }
          });
        }
      };
    }

    renderOfferStep();
  }

  function renderPixCheckout({ title, price, mpUrl, onApproved }) {
    showModal('💠 Pagamento Seguro — Mercado Pago', `
      <div style="text-align:center;">
        <p style="font-size:0.82rem;color:#cbd5e1;"><strong>${title}</strong></p>
        <div style="font-size:1.7rem;font-weight:900;color:#34d399;margin:6px 0 12px;">R$ ${price}</div>

        <div style="background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.3);border-radius:14px;padding:13px;margin-bottom:14px;text-align:left;font-size:0.79rem;color:#e2e8f0;line-height:1.45;">
          <strong>Como funciona:</strong><br/>
          1. Clique no botão dourado abaixo para abrir o checkout oficial do <strong>Mercado Pago</strong> (Pix instantâneo ou Cartão).<br/>
          2. Após concluir o pagamento, volte para esta aba e clique em <strong>"Já paguei — Liberar Acesso"</strong>.
        </div>

        <a href="${mpUrl}" target="_blank" rel="noopener noreferrer" id="btnOpenMpLink" class="gold-btn" style="display:block;text-decoration:none;text-align:center;">
          💳 Pagar R$ ${price} no Mercado Pago ›
        </a>

        <button class="secondary-btn" id="btnConfirmMpPaid" style="border-color:rgba(16,185,129,0.5);color:#6ee7b7;margin-top:12px;">
          ✅ Já paguei — Liberar Acesso Agora
        </button>

        <p style="font-size:0.7rem;color:#64748b;margin-top:10px;">🔒 Ambiente oficial Mercado Pago • Liberação imediata</p>
      </div>
    `);

    const btnOpen = document.getElementById('btnOpenMpLink');
    if (btnOpen) {
      btnOpen.onclick = () => {
        playTone('clue');
      };
    }

    document.getElementById('btnConfirmMpPaid').onclick = () => {
      playTone('win');
      onApproved();
    };
  }

  function openUpcomingModal(caseObj) {
    showModal(`📅 ${caseObj.number}: ${caseObj.title}`, `
      <p style="color:#e2e8f0;margin-bottom:10px;">${caseObj.teaser}</p>
      <div class="note-card">
        <h5>👑 Seu Pacote VIP já garante acesso total</h5>
        <p>${caseObj.releaseNote}. Enquanto a perícia finaliza a extração deste aparelho, você já pode jogar os Dossiês #01, #02 e #03 completos com tentativas ilimitadas!</p>
      </div>
      <button class="primary-btn" id="btnOkUpcoming">Entendido</button>
    `);
    document.getElementById('btnOkUpcoming').onclick = hideModal;
  }

  function exitToHub() {
    phoneScreen.classList.remove('active');
    hubScreen.classList.add('active');
    renderHub();
  }

  /* ================= GLOBAL EVENT LISTENERS ================= */
  btnToggleSound.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    btnToggleSound.textContent = state.soundEnabled ? '🔊' : '🔇';
    if (state.soundEnabled) playTone('tap');
  });

  btnOpenVipHeader.addEventListener('click', () => {
    playTone('tap');
    const nextPaid = window.CASES_DATA.find((c) => !isCaseUnlocked(c)) || null;
    openPaywallModal(nextPaid);
  });

  document.getElementById('btnBackToHub').addEventListener('click', () => {
    playTone('tap');
    exitToHub();
  });

  document.getElementById('btnShowBriefing').addEventListener('click', () => {
    playTone('tap');
    openBriefingModal();
  });

  document.querySelectorAll('.phone-app-icon').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTone('tap');
      openPhoneApp(btn.dataset.app);
    });
  });

  document.getElementById('dockHome').addEventListener('click', () => {
    playTone('tap');
    closePhoneApp();
  });

  document.getElementById('dockNotebook').addEventListener('click', () => {
    playTone('tap');
    openNotebookModal();
  });

  document.getElementById('dockHint').addEventListener('click', () => {
    playTone('tap');
    openHintsModal();
  });

  document.getElementById('dockAccuse').addEventListener('click', () => {
    playTone('tap');
    openAccuseModal();
  });

  btnCloseModal.addEventListener('click', () => {
    playTone('tap');
    hideModal();
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) hideModal();
  });

  // Register Service Worker when served over http/https
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const btnDevReset = document.getElementById('btnDevReset');
  if (btnDevReset) {
    btnDevReset.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      renderHub();
    });
  }

  renderHub();
})();
