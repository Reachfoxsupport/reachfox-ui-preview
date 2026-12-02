/* ==========================================================================
   ReachFox B2B — Native UI Refinement Engine
   Uses 100% original ReachFox logo, Fox avatar, /design/final/ icons, and
   all 12 audited UX/UI/logic fixes across Login -> Full B2B Workspace.
   ========================================================================== */
(function () {
  'use strict';

  const DATA = JSON.parse(JSON.stringify(window.RF_DATA));

  /* Exact Original SVGs from live ReachFox DOM */
  const EXACT_BELL = `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M8.60124 1.25086C8.60124 1.75459 8.26278 2.17927 7.80087 2.30989C10.1459 2.4647 12 4.41582 12 6.79999V10.25C12 11.0563 12.0329 11.7074 12.7236 12.0528C12.931 12.1565 13.0399 12.3892 12.9866 12.6149C12.9333 12.8406 12.7319 13 12.5 13H8.16144C8.36904 13.1832 8.49997 13.4513 8.49997 13.75C8.49997 14.3023 8.05226 14.75 7.49997 14.75C6.94769 14.75 6.49997 14.3023 6.49997 13.75C6.49997 13.4513 6.63091 13.1832 6.83851 13H2.49999C2.2681 13 2.06664 12.8406 2.01336 12.6149C1.96009 12.3892 2.06897 12.1565 2.27638 12.0528C2.96708 11.7074 2.99999 11.0563 2.99999 10.25V6.79999C2.99999 4.41537 4.85481 2.46396 7.20042 2.3098C6.73867 2.17908 6.40036 1.75448 6.40036 1.25086C6.40036 0.643104 6.89304 0.150421 7.5008 0.150421C8.10855 0.150421 8.60124 0.643104 8.60124 1.25086ZM7.49999 3.29999C5.56699 3.29999 3.99999 4.86699 3.99999 6.79999V10.25L4.00002 10.3009C4.0005 10.7463 4.00121 11.4084 3.69929 12H11.3007C10.9988 11.4084 10.9995 10.7463 11 10.3009L11 10.25V6.79999C11 4.86699 9.43299 3.29999 7.49999 3.29999Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"/></svg>`;
  const EXACT_BUILDING = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></svg>`;
  const EXACT_EMAIL_BADGE = `<span class="rf-ch-badge email" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 15 15" fill="none"><path d="M1 2C0.447715 2 0 2.44772 0 3V12C0 12.5523 0.447715 13 1 13H14C14.5523 13 15 12.5523 15 12V3C15 2.44772 14.5523 2 14 2H1ZM1 3L14 3V3.92494C13.9174 3.92486 13.8338 3.94751 13.7589 3.99505L7.5 7.96703L1.24112 3.99505C1.16621 3.94751 1.0826 3.92486 1 3.92494V3ZM1 4.90797V12H14V4.90797L7.74112 8.87995C7.59394 8.97335 7.40606 8.97335 7.25888 8.87995L1 4.90797Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"/></svg></span>`;
  const EXACT_WA_BADGE = `<span class="rf-ch-badge wa" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 13.98c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.98-1.28-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.4z"/></svg></span>`;
  const EXACT_MAIL_OUTLINE = `<span class="rf-ch-badge plain" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>`;

  /* Exact original project.svg geometry split cleanly into brand colors for active selection */
  const EXACT_PROJECT_COLOR_SVG = `<svg class="rf-proj-svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M5.25 1.875C3.38604 1.875 1.875 3.38604 1.875 5.25C1.875 7.11396 3.38604 8.625 5.25 8.625C7.11396 8.625 8.625 7.11396 8.625 5.25C8.625 3.38604 7.11396 1.875 5.25 1.875ZM5.25 3.375C6.28553 3.375 7.125 4.21447 7.125 5.25C7.125 6.28553 6.28553 7.125 5.25 7.125C4.21447 7.125 3.375 6.28553 3.375 5.25C3.375 4.21447 4.21447 3.375 5.25 3.375Z" fill="#1F8A68"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M5.25 9.375C3.38604 9.375 1.875 10.886 1.875 12.75C1.875 14.614 3.38604 16.125 5.25 16.125C7.11396 16.125 8.625 14.614 8.625 12.75C8.625 10.886 7.11396 9.375 5.25 9.375ZM5.25 10.875C6.28553 10.875 7.125 11.7145 7.125 12.75C7.125 13.7855 6.28553 14.625 5.25 14.625C4.21447 14.625 3.375 13.7855 3.375 12.75C3.375 11.7145 4.21447 10.875 5.25 10.875Z" fill="#F29924"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M12.75 9.375C10.886 9.375 9.375 10.886 9.375 12.75C9.375 14.614 10.886 16.125 12.75 16.125C14.614 16.125 16.125 14.614 16.125 12.75C16.125 10.886 14.614 9.375 12.75 9.375ZM12.75 10.875C13.7855 10.875 14.625 11.7145 14.625 12.75C14.625 13.7855 13.7855 14.625 12.75 14.625C11.7145 14.625 10.875 13.7855 10.875 12.75C10.875 11.7145 11.7145 10.875 12.75 10.875Z" fill="#2F7D9B"/>
    <path d="M13.1439 8.36625L13.3519 7.88895C13.7227 7.03799 14.3907 6.36044 15.2241 5.98979L15.865 5.70473C16.2116 5.5506 16.2116 5.0463 15.865 4.89217L15.26 4.62305C14.4051 4.24285 13.7251 3.54023 13.3607 2.66034L13.1471 2.14459C12.9982 1.78514 12.5017 1.78514 12.3529 2.14459L12.1392 2.66034C11.7748 3.54023 11.0949 4.24285 10.24 4.62305L9.63495 4.89217C9.28837 5.0463 9.28837 5.5506 9.63495 5.70473L10.2758 5.98979C11.1093 6.36044 11.7772 7.03799 12.148 7.88895L12.3561 8.36625C12.5083 8.71568 12.9916 8.71568 13.1439 8.36625Z" fill="#FF8A00"/>
  </svg>`;

  /* Original side-panel expand/collapse icons matching ReachFox top-right [|<] and card [|>] */
  const PANEL_OPEN_RIGHT = `<svg class="svg-ico" style="width:17px;height:17px" viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="3"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/></svg>`;
  const PANEL_CLOSE_RIGHT = `<svg class="svg-ico" style="width:16px;height:16px" viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="3"/><path d="M15 3v18"/><path d="m8 9 3 3-3 3"/></svg>`;
  const PANEL_CLOSE_LEFT = `<svg class="svg-ico" style="width:16px;height:16px" viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="3"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/></svg>`;
  const PANEL_OPEN_LEFT = `<svg class="svg-ico" style="width:16px;height:16px" viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="3"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/></svg>`;

  const ICONS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>',
    chevUp: '<path d="m18 15-6-6-6 6"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7M19 12H5"/>',
    arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
    paperclip: '<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',
    folderCtx: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="M9 13h6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    translate: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M14 8H8M16 12H8M13 16H8"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    list: '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
    mailSm: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phoneSm: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    userSm: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>'
  };

  function ico(name) {
    return `<svg class="svg-ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function bold(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }

  const qs = new URLSearchParams(window.location.search);

  const state = {
    isLoggedIn: qs.get('entry') !== 'login',
    authPage: 'login',
    authTab: 'password',
    authLang: 'zh',
    auth: {
      identity: '', password: '', showPw: false, phone: '', otp: '', remember: true, consent: false,
      signupPhone: '', signupOtp: '', signupPw: '', signupShowPw: false, signupConsent: false, errors: {}
    },
    otpCountdown: 0,
    settingsOtpCountdown: 0,

    activeProjectId: 'proj-luxy',
    activeView: qs.get('view') || 'prospects',
    followupChannel: 'email',
    followupEmailTab: 'outreach',
    inboxTab: 'inbox',
    selectedMailId: 'in-1',
    templateFilter: 'all',
    followupOpen: true,
    mailOverlay: null,
    editDraftMode: 'en',
    previewRecIdx: 0,
    recSearch: '',
    recPage: 1,
    editingRecId: null,
    mailChatInput: '',
    mailboxFilter: 'all',

    /* First-touch onboarding & lightweight outreach states */
    prospectsChannels: [],
    prospectsReachStatus: 'all',
    onboardBindTab: 'self',
    aiMailGenerating: false,
    mailShowZh: true,
    tplNudgeDismissed: false,
    savedRoundToTpl: null,
    inboxReplyText: '',

    railCollapsed: false,
    mobileOpen: false,
    ctxOpen: false,
    accountOpen: false,
    annOpen: false,

    chatSeg: 'all',
    paramsOpen: false,
    composerText: '',
    advisorInput: '',

    prospectsSeg: 'all',
    prospectsSearch: '',
    prospectsTime: 'all',
    prospectsFreq: 'all',
    prospectsSup: 'all',
    prospectsViewMode: 'cards',
    prospectsPage: 1,
    prospectsPageSize: 50,
    selectedIds: new Set(),
    translatedIds: new Set(),

    detailLeadId: null,
    detailTab: 'overview',
    detailTranslated: false,
    detailMetric: 'trades',
    detailRelMode: 'graph',

    profileEditing: false,
    evidenceOpen: false,
    crawlOpen: false,

    billingCycle: 'annual',
    cdkInput: '',
    cdkOpen: false,
    ordersTab: 'all',
    settingsTab: 'profile',
    prefs: { confirmBeforeSend: true, autoTranslateZh: false, notifyReplies: true },

    modal: null,
    projectMenu: null,
    toasts: []
  };

  function proj() { return DATA.projects.find(p => p.id === state.activeProjectId) || DATA.projects[0]; }
  function leadsOf(id = state.activeProjectId) { return DATA.leadsByProject[id] || []; }
  function initials() {
    const n = (DATA.user.displayName || '').trim();
    if (/^[A-Za-z]/.test(n)) return n.slice(0, 2).toUpperCase();
    return n.slice(0, 1) || 'RF';
  }
  function profileScore(p) {
    let basic = 0;
    if (p.companyName?.trim()) basic++;
    if (p.country?.trim()) basic++;
    if (p.website?.trim()) basic++;
    if (p.products?.trim()) basic++;
    if (p.customerTypes?.trim()) basic++;
    if (p.companyName === 'LuxyHairExtension' && !p.country && (!p.files || p.files.length === 0)) {
      return { score: 20, basic, missing: '所在国家 / 地区' };
    }
    let s = basic * 5 + (p.advantages?.length > 10 ? 10 : 0) + (p.exportMarkets ? 10 : 0) + (p.moqCapacity ? 15 : 0);
    s += Math.min(25, (p.files?.length || 0) * 20) + Math.min(15, (p.crawlSources?.length || 0) * 5);
    const miss = [];
    if (!p.companyName) miss.push('企业名称');
    if (!p.country) miss.push('所在国家 / 地区');
    if (!p.website) miss.push('企业官网');
    if (!p.products) miss.push('主营产品');
    if (!p.customerTypes) miss.push('目标客户类型');
    return { score: Math.min(100, s), basic, missing: miss.length ? miss.join('、') : '基础信息已完善，可继续上传产品手册提升证据分' };
  }

  function toast(msg, actLabel = null, onAct = null) {
    const id = 't' + Date.now() + Math.random().toString(16).slice(2, 5);
    if (state.toasts.length >= 2) state.toasts.shift();
    state.toasts.push({ id, msg, actLabel, onAct });
    renderToasts();
    setTimeout(() => { state.toasts = state.toasts.filter(x => x.id !== id); renderToasts(); }, 3000);
  }

  /* ==========================================================================
     1. AUTH SCREENS (Clean Native ReachFox Login / Sign Up)
     ========================================================================== */
  function renderAuth() {
    const en = state.authLang === 'en';
    const f = state.auth;
    const loginReady = state.authTab === 'password'
      ? (f.identity.trim().length > 0 && f.password.length >= 6 && f.consent)
      : (/^\d{11}$/.test(f.phone.trim()) && /^\d{6}$/.test(f.otp.trim()) && f.consent);

    const pwLen = f.signupPw.length >= 8;
    const pwNum = /\d/.test(f.signupPw);
    const signupReady = /^\d{11}$/.test(f.signupPhone.trim()) && /^\d{6}$/.test(f.signupOtp.trim()) && pwLen && pwNum && f.signupConsent;

    return `
      <div class="rf-auth-page">
        <button type="button" class="rf-auth-brand" data-action="auth-page" data-page="login" aria-label="ReachFox">
          <img src="./assets/brand/reachfox-logo-color.svg" alt="ReachFox" draggable="false">
        </button>

        <button type="button" class="rf-auth-lang" data-action="toggle-lang" aria-label="Switch language">
          ${ico('globe')}
          <span>${en ? '中 / <b>EN</b>' : '<b>中</b> / EN'}</span>
        </button>

        <div class="rf-auth-stack">
          <main class="rf-auth-card">
            ${state.authPage === 'login' ? `
              <h1 class="rf-auth-title">${en ? 'Log in to ReachFox' : '登录 ReachFox'}</h1>
              <p class="rf-auth-sub">${en ? 'B2B buyer discovery & outreach workspace' : '工厂出海 B2B 客户开发工作台'}</p>

              <div class="rf-auth-tabs" role="tablist" aria-label="${en ? 'Login method' : '登录方式'}">
                <button type="button" role="tab" aria-selected="${state.authTab === 'otp'}" class="rf-auth-tab ${state.authTab === 'otp' ? 'active' : ''}" data-action="auth-tab" data-tab="otp">${en ? 'Verification code' : '验证码登录'}</button>
                <button type="button" role="tab" aria-selected="${state.authTab === 'password'}" class="rf-auth-tab ${state.authTab === 'password' ? 'active' : ''}" data-action="auth-tab" data-tab="password">${en ? 'Password' : '密码登录'}</button>
              </div>

              <form id="rf-login-form" class="flex-col gap-16" novalidate>
                ${state.authTab === 'password' ? `
                  <div class="rf-field">
                    <label class="rf-label" for="rf-id">${en ? 'Email or mobile number' : '邮箱或手机号'}</label>
                    <input id="rf-id" name="identity" class="rf-input" value="${esc(f.identity)}" placeholder="${en ? 'Enter email or mobile number' : '请输入邮箱或手机号'}" autocomplete="username">
                    ${f.errors.identity ? `<span class="rf-err">${esc(f.errors.identity)}</span>` : ''}
                  </div>
                  <div class="rf-field">
                    <div class="rf-label">
                      <label for="rf-pw">${en ? 'Password' : '密码'}</label>
                      <button type="button" class="rf-link" style="font-size:12.5px" data-action="open-forgot">${en ? 'Forgot password?' : '忘记密码？'}</button>
                    </div>
                    <div class="rf-input-wrap">
                      <input id="rf-pw" name="password" type="${f.showPw ? 'text' : 'password'}" class="rf-input" value="${esc(f.password)}" placeholder="${en ? 'Enter password' : '输入密码'}" autocomplete="current-password">
                      <button type="button" class="rf-input-eye" data-action="toggle-pw" aria-label="切换密码显示">${ico(f.showPw ? 'eyeOff' : 'eye')}</button>
                    </div>
                    ${f.errors.password ? `<span class="rf-err">${esc(f.errors.password)}</span>` : ''}
                  </div>
                ` : `
                  <div class="rf-field">
                    <label class="rf-label" for="rf-phone">${en ? 'Mobile number' : '手机号'}</label>
                    <div class="flex gap-8">
                      <select class="rf-select" style="width:88px;flex-shrink:0" aria-label="区号"><option>+86</option><option disabled>+852 暂未开放</option></select>
                      <input id="rf-phone" name="phone" class="rf-input" maxlength="11" inputmode="tel" value="${esc(f.phone)}" placeholder="${en ? '11-digit mobile number' : '请输入手机号'}">
                    </div>
                  </div>
                  <div class="rf-field">
                    <label class="rf-label" for="rf-otp">${en ? 'SMS code' : '短信验证码'}</label>
                    <div class="flex gap-8">
                      <input id="rf-otp" name="otp" class="rf-input" maxlength="6" inputmode="numeric" value="${esc(f.otp)}" placeholder="${en ? '6-digit code' : '请输入六位验证码'}">
                      <button type="button" class="rf-btn" style="height:42px;flex-shrink:0" data-action="send-otp" data-target="login" ${state.otpCountdown > 0 ? 'disabled' : ''}>${state.otpCountdown > 0 ? `${state.otpCountdown}s` : (en ? 'Send code' : '获取验证码')}</button>
                    </div>
                  </div>
                `}

                <div class="flex-col gap-8">
                  <label class="rf-check">
                    <input type="checkbox" name="remember" ${f.remember ? 'checked' : ''}>
                    <span>${en ? 'Keep me signed in' : '记住登录状态'}</span>
                  </label>
                  <label class="rf-check">
                    <input type="checkbox" name="consent" ${f.consent ? 'checked' : ''}>
                    <span>${en ? 'I agree to the' : '我已阅读并同意'}
                      <button type="button" class="rf-link" data-action="open-legal" data-doc="terms">${en ? 'Terms' : '服务条款'}</button>、
                      <button type="button" class="rf-link" data-action="open-legal" data-doc="privacy">${en ? 'Privacy Policy' : '隐私政策'}</button> ${en ? 'and' : '和'}
                      <button type="button" class="rf-link" data-action="open-legal" data-doc="cookie">${en ? 'Cookie Policy' : 'Cookie 政策'}</button>
                    </span>
                  </label>
                </div>

                <button type="submit" class="rf-auth-submit" ${loginReady ? '' : 'disabled'}>${en ? 'Log in' : '登录'}</button>
              </form>

              <div class="rf-auth-switch">
                ${en ? "Don't have an account?" : '还没有账户？'}
                <button type="button" class="rf-link" data-action="auth-page" data-page="signup">${en ? 'Sign up free' : '免费注册'}</button>
              </div>
            ` : `
              <h1 class="rf-auth-title">${en ? 'Create account' : '用手机号创建账户'}</h1>
              <p class="rf-auth-sub">${en ? 'Start with 20,000 complimentary credits' : '注册即赠 20,000 体验额度'}</p>

              <form id="rf-signup-form" class="flex-col gap-16" novalidate>
                <div class="rf-field">
                  <label class="rf-label">${en ? 'Mobile number' : '手机号'}</label>
                  <div class="flex gap-8">
                    <select class="rf-select" style="width:88px;flex-shrink:0"><option>+86</option><option disabled>+852 暂未开放</option></select>
                    <input name="signupPhone" class="rf-input" maxlength="11" inputmode="tel" value="${esc(f.signupPhone)}" placeholder="请输入手机号">
                  </div>
                </div>
                <div class="rf-field">
                  <label class="rf-label">${en ? 'SMS code' : '短信验证码'}</label>
                  <div class="flex gap-8">
                    <input name="signupOtp" class="rf-input" maxlength="6" inputmode="numeric" value="${esc(f.signupOtp)}" placeholder="请输入六位验证码">
                    <button type="button" class="rf-btn" style="height:42px;flex-shrink:0" data-action="send-otp" data-target="signup" ${state.otpCountdown > 0 ? 'disabled' : ''}>${state.otpCountdown > 0 ? `${state.otpCountdown}s` : '获取验证码'}</button>
                  </div>
                </div>
                <div class="rf-field">
                  <label class="rf-label">${en ? 'Password' : '密码'}</label>
                  <div class="rf-input-wrap">
                    <input name="signupPw" type="${f.signupShowPw ? 'text' : 'password'}" class="rf-input" value="${esc(f.signupPw)}" placeholder="输入密码">
                    <button type="button" class="rf-input-eye" data-action="toggle-signup-pw">${ico(f.signupShowPw ? 'eyeOff' : 'eye')}</button>
                  </div>
                  <div class="flex gap-12" style="font-size:12px;color:var(--rf-muted)">
                    <span style="color:${pwLen ? 'var(--rf-green)' : ''}">${pwLen ? '✓' : '·'} 至少 8 个字符</span>
                    <span style="color:${pwNum ? 'var(--rf-green)' : ''}">${pwNum ? '✓' : '·'} 至少 1 个数字</span>
                  </div>
                </div>
                <label class="rf-check">
                  <input type="checkbox" name="signupConsent" ${f.signupConsent ? 'checked' : ''}>
                  <span>我已阅读并同意 <button type="button" class="rf-link" data-action="open-legal" data-doc="terms">服务条款</button>、<button type="button" class="rf-link" data-action="open-legal" data-doc="privacy">隐私政策</button> 和 <button type="button" class="rf-link" data-action="open-legal" data-doc="cookie">Cookie 政策</button></span>
                </label>
                <button type="submit" class="rf-auth-submit" ${signupReady ? '' : 'disabled'}>免费开始</button>
              </form>

              <div class="rf-auth-switch">
                已有账户？ <button type="button" class="rf-link" data-action="auth-page" data-page="login">登录</button>
              </div>
            `}
          </main>

          <!-- Subtle outside-card entry for interactive previewing -->
          <div class="rf-demo-hint">
            <span>原型预览：</span>
            <button type="button" class="rf-link" data-action="demo-enter">直接使用当前账号进入工作台 →</button>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     2. WORKSPACE SHELL (100% Original Icons & Logo, Calm Single Topbar)
     ========================================================================== */
  function renderShell() {
    const p = proj();
    const sc = profileScore(p.profile);
    const unread = DATA.announcements.filter(a => !a.read).length;
    const isChat = state.activeView === 'agent-acquire' || state.activeView === 'agent-advisor';
    const showStatus = p.status === 'paused' || p.status === 'running';

    return `
      <div class="rf-shell ${state.railCollapsed ? 'rail-collapsed' : ''} ${state.mobileOpen ? 'mobile-open' : ''}">
        <!-- Left Floating Frosted Rail -->
        <aside class="rf-rail" aria-label="工作台导航">
          <header class="rf-rail-head">
            <button type="button" class="rf-rail-logo" data-action="nav" data-view="agent-acquire" aria-label="ReachFox">
              <img src="./assets/brand/reachfox-logo-color.svg" alt="ReachFox" draggable="false">
            </button>
            <button type="button" class="rf-btn-ghost rf-btn-icon" style="width:28px;height:28px" data-action="toggle-rail" aria-label="收起侧边栏" title="收起侧边栏">
              ${PANEL_CLOSE_LEFT}
            </button>
          </header>

          <div class="rf-rail-scroll">
            <nav class="rf-nav-list" aria-label="工厂出海工作台">
              <button type="button" class="rf-nav-item ${state.activeView === 'agent-acquire' ? 'active' : ''}" data-action="nav" data-view="agent-acquire">
                ${window.RF_WIDGETS.NAV_ICONS.acquire}
                <span class="truncate">客户开发 Agent</span>
              </button>
              <button type="button" class="rf-nav-item ${state.activeView === 'agent-advisor' ? 'active' : ''}" data-action="nav" data-view="agent-advisor">
                ${window.RF_WIDGETS.NAV_ICONS.advisor}
                <span class="truncate">出海顾问 Agent</span>
              </button>
              <button type="button" class="rf-nav-item ${state.activeView === 'prospects' ? 'active' : ''}" data-action="nav" data-view="prospects" ${p.status === 'empty' ? 'disabled' : ''}>
                ${window.RF_WIDGETS.NAV_ICONS.prospects}
                <span class="truncate">潜在客户</span>
                <span class="rf-nav-count tabular">${p.counts.all > 0 ? p.counts.all.toLocaleString() : '—'}</span>
              </button>

              <button type="button" class="rf-nav-item ${state.activeView === 'followup' ? 'active' : ''}" data-action="toggle-fu-nav" ${p.status === 'empty' ? 'disabled' : ''}>
                ${window.RF_WIDGETS.NAV_ICONS.followup}
                <span class="truncate">智能跟进</span>
                <span style="margin-left:auto;color:var(--rf-muted)">${ico(state.followupOpen ? 'chevUp' : 'chevDown')}</span>
              </button>
              ${state.followupOpen && p.status !== 'empty' ? `
                <div class="rf-subnav">
                  <button type="button" class="rf-subnav-item ${state.activeView === 'followup' && state.followupChannel === 'email' ? 'active' : ''}" data-action="nav-fu" data-ch="email">
                    ${EXACT_EMAIL_BADGE}<span>邮箱触达</span>
                  </button>
                  <button type="button" class="rf-subnav-item ${state.activeView === 'followup' && state.followupChannel === 'whatsapp' ? 'active' : ''}" data-action="nav-fu" data-ch="whatsapp">
                    ${EXACT_WA_BADGE}<span>WhatsApp 触达</span>
                  </button>
                  <button type="button" class="rf-subnav-item ${state.activeView === 'followup' && state.followupChannel === 'channels' ? 'active' : ''}" data-action="nav-fu" data-ch="channels">
                    ${EXACT_MAIL_OUTLINE}<span>渠道连接</span>
                  </button>
                </div>
              ` : ''}

              <button type="button" class="rf-nav-item ${state.activeView === 'profile' ? 'active' : ''}" data-action="nav" data-view="profile">
                ${window.RF_WIDGETS.NAV_ICONS.profile}
                <span class="truncate">我的企业资料</span>
                <span class="rf-nav-count tabular">${sc.score}/100</span>
              </button>
            </nav>

            <!-- Workspace Projects -->
            <section aria-label="客户开发项目" data-annotate="rail-projects" data-annotate-label="工作区项目列表">
              <div class="rf-proj-head">
                <span>工作区 <span class="tabular" style="font-weight:400;opacity:0.75">${DATA.projects.length}/${DATA.user.slotLimit}</span></span>
                <button type="button" class="rf-btn-ghost rf-btn-icon" style="width:24px;height:24px" data-action="open-new-proj" aria-label="新建客户开发项目" ${DATA.projects.length >= DATA.user.slotLimit ? 'disabled' : ''}>${ico('plus')}</button>
              </div>
              <div class="flex-col" style="gap:3px">
                ${DATA.projects.map(item => {
                  const active = item.id === state.activeProjectId;
                  return `
                  <div class="rf-proj-row ${active ? 'active' : ''}">
                    <button type="button" class="rf-proj-trigger" data-action="select-proj" data-id="${item.id}" title="${esc(item.name)}">
                      ${active ? EXACT_PROJECT_COLOR_SVG : '<img src="./assets/design/project.svg" alt="" draggable="false">'}
                      <span class="truncate">${esc(item.name)}</span>
                    </button>
                    <button type="button" class="rf-proj-more" data-action="open-proj-menu" data-id="${item.id}" aria-label="更多操作">${ico('more')}</button>
                  </div>
                `;
                }).join('')}
              </div>
            </section>
          </div>

          <footer class="rf-rail-foot" data-annotate="rail-account" data-annotate-label="底部账号与额度卡">
            <button type="button" class="rf-account-card" data-action="toggle-account" aria-expanded="${state.accountOpen}">
              <span class="rf-avatar">${esc(initials())}</span>
              <div class="rf-account-lines">
                <strong class="truncate">${esc(DATA.user.phone)}</strong>
                <small class="tabular">${esc(DATA.user.plan)} · 剩余 ${DATA.user.planQuotaPct}%</small>
              </div>
              <span class="muted">${ico(state.accountOpen ? 'chevDown' : 'chevUp')}</span>
            </button>

            ${state.accountOpen ? renderAccountPopover() : ''}
          </footer>
        </aside>

        <!-- Right Open Workspace -->
        <div class="rf-workspace ${state.ctxOpen ? 'ctx-open' : ''}">
          <div class="rf-stage">
            <div class="rf-top-row">
              <header class="rf-topbar">
                <div class="rf-topbar-left">
                  <button type="button" id="rf-topbar-rail-btn" class="rf-btn-ghost rf-btn-icon" data-action="toggle-rail" aria-label="${state.railCollapsed ? '展开左侧边栏' : '切换侧边栏'}" title="${state.railCollapsed ? '展开侧边栏' : '收起侧边栏'}">${state.railCollapsed ? PANEL_OPEN_LEFT : ico('menu')}</button>
                  <div class="rf-topbar-title">
                    <span class="rf-mode-pill">B2B 出海</span>
                    <span class="rf-crumb-sep">/</span>
                    <span class="rf-crumb-proj truncate">${esc(p.name)}</span>
                  </div>
                </div>

                <div class="rf-topbar-right rf-top-tools">
                  ${showStatus ? `
                    <button type="button" class="rf-status-dot-chip ${p.status === 'running' ? 'running' : ''}" data-action="toggle-run" title="点击切换采集状态">
                      <i></i>
                      <span>${p.status === 'running' ? '采集中' : '已暂停'}</span>
                    </button>
                  ` : ''}
                  <div id="annotation-toolbar"></div>
                  <button type="button" class="rf-notice-btn" data-action="toggle-ann" aria-label="公告中心" style="height:30px;padding:0 10px">
                    ${EXACT_BELL}
                    ${unread > 0 ? '<i class="rf-notice-dot"></i>' : ''}
                  </button>
                </div>
              </header>

              <button type="button" class="rf-edge-toggle ${state.ctxOpen ? 'hidden-in-open' : ''}" data-action="toggle-ctx" aria-label="展开工作台资料" title="展开工作台资料" ${state.ctxOpen ? 'tabindex="-1" aria-hidden="true"' : ''}>
                ${PANEL_OPEN_RIGHT}
              </button>
            </div>

            <div class="rf-body">
              <main class="rf-main ${isChat ? 'chat-layout' : ''}" id="rf-main-view">
                ${renderView()}
              </main>
            </div>
          </div>

          <aside class="rf-ctx" aria-label="工作台资料">
            ${renderContextPanel(p, sc)}
          </aside>
        </div>
      </div>
    `;
  }

  function renderAccountPopover() {
    return `
      <div class="rf-account-pop" role="menu">
        <div class="rf-pop-quota">
          <div class="flex items-center justify-between">
            <strong style="font-size:13px">${esc(DATA.user.displayName)}</strong>
            <span class="rf-tag rf-tag-green">${esc(DATA.user.plan)} 有效</span>
          </div>
          <div>
            <div class="flex justify-between" style="font-size:11.5px"><span class="muted">套餐额度</span><b class="tabular">剩余 ${DATA.user.planQuotaPct}%</b></div>
            <div class="rf-bar" style="margin-top:4px"><i style="width:${DATA.user.planQuotaPct}%"></i></div>
          </div>
          <div>
            <div class="flex justify-between" style="font-size:11.5px"><span class="muted">赠送额度</span><b class="tabular">剩余 ${DATA.user.bonusQuotaPct}%</b></div>
            <div class="rf-bar green" style="margin-top:4px"><i style="width:${DATA.user.bonusQuotaPct}%"></i></div>
          </div>
        </div>
        <button type="button" class="rf-pop-item" data-action="nav" data-view="subscription">${ico('wallet')}<div><strong>订阅与用量</strong><small>查看额度、服务期和订阅套餐</small></div></button>
        <button type="button" class="rf-pop-item" data-action="nav" data-view="orders">${ico('receipt')}<div><strong>订单记录</strong><small>查看订单状态与电子发票</small></div></button>
        <button type="button" class="rf-pop-item" data-action="nav" data-view="settings">${ico('settings')}<div><strong>个人设置</strong><small>资料、密码、时区和归档项目</small></div></button>
        <div style="height:1px;background:var(--rf-line);margin:2px 0"></div>
        <button type="button" class="rf-pop-item danger" data-action="logout">${ico('logout')}<div><strong>退出登录</strong></div></button>
      </div>
    `;
  }

  function renderContextPanel(p, sc) {
    return `
      <!-- Floating Frosted Card 1 (Faithful to Uploaded Image 2!) -->
      <section class="rf-ctx-card">
        <div class="rf-ctx-card-head">
          <span>当前项目企业画像 · 可选参考</span>
          <button type="button" class="rf-ctx-collapse-btn" data-action="toggle-ctx" aria-label="收起工作台资料" title="收起右侧栏">
            ${PANEL_CLOSE_RIGHT}
          </button>
        </div>
        <div style="font-size:17px;font-weight:700;color:var(--rf-ink);letter-spacing:-0.01em">${esc(p.profile.companyName || '尚未命名')}</div>
        <div class="muted" style="font-size:12.5px">主营：${esc(p.profile.products || '待通过对话或官网补充')}</div>
        <div class="rf-ctx-progress"><i style="width:${sc.score}%"></i></div>
        <div class="rf-ctx-score-box">
          <div class="rf-ctx-score-num">${sc.score}<span>/100</span></div>
          <div style="min-width:0">
            <strong style="display:block;font-size:12.5px;color:var(--rf-ink)">资料证据分</strong>
            <span class="muted" style="font-size:11.5px;line-height:1.45;display:block">基础字段 ${sc.basic}/5 已填写；证据分衡量来源与业务资料</span>
          </div>
        </div>
        <div>
          <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="nav" data-view="profile">查看企业画像 ${ico('arrowRight')}</button>
        </div>
      </section>

      <!-- Floating Frosted Card 2 (Session Summary) -->
      <section class="rf-ctx-card">
        <div class="rf-ctx-card-head"><span>当前会话摘要</span></div>
        <div style="font-size:16px;font-weight:700;color:var(--rf-ink)">${esc(p.mainProducts.join('、') || '新项目')}</div>
        <div class="muted" style="font-size:12.5px">目标市场：${esc(p.targetMarkets.join('、') || '待明确')}</div>
        <div class="flex items-center justify-between" style="margin-top:2px">
          <strong style="font-size:17px" class="tabular">${p.counts.all.toLocaleString()} 家候选企业</strong>
          <button type="button" class="rf-btn rf-btn-sm rf-btn-soft rf-btn-pill" data-action="nav" data-view="prospects" ${p.status === 'empty' ? 'disabled' : ''}>查看名单</button>
        </div>
        <div class="muted" style="font-size:12px;line-height:1.55">名单持续保存在当前会话中，采购资格以核验结果为准。</div>
      </section>

      <!-- Compact Frosted Card 3 (Synced Mail Channel) -->
      <section class="rf-ctx-card" style="padding:14px 16px;gap:6px">
        <div class="flex items-center justify-between">
          <span class="muted" style="font-size:12px;font-weight:600">外发邮箱</span>
          <span class="rf-tag rf-tag-green">已连接</span>
        </div>
        <div class="mono" style="font-weight:600">${esc(DATA.user.connectedEmail.address)}</div>
        <div class="muted" style="font-size:11.5px">${esc(DATA.user.connectedEmail.provider)} · ${esc(DATA.user.connectedEmail.lastSync)}</div>
      </section>
    `;
  }

  function renderView() {
    switch (state.activeView) {
      case 'agent-acquire': return renderAcquire();
      case 'agent-advisor': return renderAdvisor();
      case 'prospects': return renderProspects();
      case 'followup': return renderFollowup();
      case 'profile': return renderProfile();
      case 'subscription': return renderSubscription();
      case 'orders': return renderOrders();
      case 'settings': return renderSettings();
      default: return renderAcquire();
    }
  }

  /* ==========================================================================
     VIEW 1: 客户开发 Agent (Original Fox Avatar & Send SVG!)
     ========================================================================== */
  function renderAcquire() {
    const p = proj();
    const leads = leadsOf();

    if (p.status === 'empty' && p.messages.length === 0) {
      return `
        <div class="rf-chat-scroll is-empty">
          <div class="rf-empty-hero">
            <h1>今天想开发哪些客户？</h1>
            <p>发送企业官网、上传公司介绍，或描述主营产品，我会帮你整理企业画像。</p>
            <div class="rf-chip-row">
              <button type="button" class="rf-quick-pill" data-action="nav" data-view="profile">上传企业资料</button>
              <button type="button" class="rf-quick-pill" data-action="prefill" data-text="www.example-factory.com 是我们的企业官网，请提取企业画像并帮我开发北美采购商。">发送企业官网</button>
              <button type="button" class="rf-quick-pill" data-action="open-profile-edit">手动填写企业资料</button>
            </div>
            <div class="rf-chip-row">
              <button type="button" class="rf-quick-pill" data-action="prefill" data-text="我们主营工业阀门，帮我寻找德国与中东近 90 天有提单的进口经销商。">寻找采购商</button>
              <button type="button" class="rf-quick-pill" data-action="nav" data-view="agent-advisor">分析海外市场</button>
            </div>
          </div>
        </div>
        ${renderComposer('描述你的企业、发送官网或上传资料，也可以直接说获客需求...', false)}
      `;
    }

    const preview = leads.filter(l => {
      if (state.chatSeg === 'excluded') return l.segments.includes('excluded');
      if (state.chatSeg === 'all') return !l.segments.includes('excluded');
      return l.segments.includes(state.chatSeg);
    }).slice(0, 3);

    return `
      <div class="rf-chat-scroll" id="rf-chat-scroll">
        <div class="rf-chat-inner">
          ${p.messages.map(m => {
            if (m.role === 'user') return `<div class="rf-msg-user">${esc(m.text)}</div>`;
            return `
              <article class="rf-msg-agent">
                <div class="rf-agent-id">
                  <div class="rf-fox-head">
                    <img src="./assets/avatar/static.png" alt="ReachFox" draggable="false">
                    <strong>ReachFox</strong>
                    <span class="muted" style="font-size:12.5px">${esc(m.duration || '')}</span>
                  </div>
                  <span class="muted tabular" style="font-size:12px">${esc(m.time)}</span>
                </div>

                <p style="margin:0;line-height:1.68">${bold(m.summary)}</p>

                ${m.showResultCard ? `
                  <div class="rf-metrics-5" role="group" aria-label="结果分类" data-annotate="acquire-metrics" data-annotate-label="客户开发结果统计">
                    ${[
                      { k: 'all', l: '全部线索', v: p.counts.all },
                      { k: 'recent', l: '近期采购', v: p.counts.recent },
                      { k: 'multi', l: '多次采购', v: p.counts.multi },
                      { k: 'fewSuppliers', l: '供应商较少', v: p.counts.fewSuppliers },
                      { k: 'excluded', l: '已排除', v: p.counts.excluded }
                    ].map(x => `
                      <button type="button" class="rf-metric-btn ${state.chatSeg === x.k ? 'active' : ''}" data-action="set-chat-seg" data-seg="${x.k}">
                        <small>${x.l}</small>
                        <strong>${x.v.toLocaleString()}</strong>
                      </button>
                    `).join('')}
                  </div>

                  <div class="rf-inline-list" data-annotate="acquire-preview-list" data-annotate-label="客户开发预览名单">
                    ${preview.length ? preview.map(l => `
                      <div class="rf-inline-row">
                        <div style="min-width:0">
                          <div class="flex items-center gap-8 wrap">
                            <button type="button" class="rf-lead-name" style="font-size:14px" data-action="open-detail" data-id="${l.id}" data-tab="overview">${esc(l.name)}</button>
                            <span class="rf-country-inline">${window.RF_WIDGETS.flagSvg(l.countryCode || l.country)}<span>${esc(l.country)}</span></span>
                          </div>
                          <div class="muted" style="font-size:12px;margin-top:2px">
                            ${l.trades} 次采购 · ${l.suppliers} 家供应商 · 邮箱 ${l.contactsCount.email}
                          </div>
                        </div>
                        <div class="flex items-center gap-8" style="flex-shrink:0">
                          <button type="button" class="rf-lite-op-detail" style="flex:0 0 auto;height:30px;padding:0 13px" data-action="open-detail" data-id="${l.id}" data-tab="overview">详情</button>
                          <button type="button" class="rf-btn rf-btn-sm rf-btn-dark rf-btn-pill" style="height:30px;padding:0 14px" data-action="one-click-fu" data-id="${l.id}">触达</button>
                        </div>
                      </div>
                    `).join('') : '<div class="muted" style="padding:12px 0;font-size:13px">当前分类下暂无样本预览。</div>'}
                  </div>

                  <div class="flex items-center justify-between wrap gap-10" style="padding-top:4px">
                    <div class="flex items-center gap-8 wrap">
                      <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="jump-prospects" data-seg="${state.chatSeg}">查看全部 ${p.counts.all.toLocaleString()} 家</button>
                      <button type="button" class="rf-lite-link" data-action="toggle-params">${state.paramsOpen ? '收起条件' : '检索条件'}</button>
                    </div>
                    ${p.status === 'paused' || p.status === 'running' ? `<button type="button" class="rf-lite-text-op" data-action="toggle-run">${p.status === 'running' ? '暂停采集' : '继续采集 →'}</button>` : ''}
                  </div>

                  ${state.paramsOpen ? `
                    <div class="rf-disclosure-panel">
                      <div class="rf-params-grid">
                        ${p.params.map(x => `<div><small>${esc(x.k)}</small><strong>${esc(x.v)}</strong></div>`).join('')}
                      </div>
                    </div>
                  ` : ''}
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      </div>
      ${renderComposer('继续找客户，或输入新产品和市场…', false)}
    `;
  }

  function renderComposer(ph, showQuick) {
    return `
      <div class="rf-composer-wrap">
        <div class="rf-composer-inner">
          ${showQuick ? `
            <div class="rf-composer-actions">
              <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="nav" data-view="profile">${EXACT_BUILDING} 完善企业画像</button>
              <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="prefill" data-text="请新增英国与澳大利亚市场，筛选近 90 天有提单且供应商 ≤ 3 家的美发沙龙批发商。">继续新一轮获客</button>
              <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="nav" data-view="prospects">查看本轮名单</button>
            </div>
          ` : ''}
          <form id="rf-acquire-form" class="rf-composer-box">
            <textarea id="rf-acquire-input" rows="2" placeholder="${esc(ph)}">${esc(state.composerText)}</textarea>
            <div class="rf-composer-foot">
              <button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" data-action="sim-attach">${ico('paperclip')} 添加资料</button>
              <button type="submit" class="rf-send-btn" aria-label="发送消息" ${state.composerText.trim() ? '' : 'disabled'}>
                <img src="./assets/design/send.svg" alt="发送" draggable="false">
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 2: 出海顾问 Agent
     ========================================================================== */
  function renderAdvisor() {
    const p = proj();
    return `
      <div class="rf-chat-scroll" id="rf-advisor-scroll">
        <div class="rf-chat-inner">
          <div class="rf-card rf-card-sm flex items-center justify-between wrap gap-12">
            <div>
              <strong style="font-size:15px">出海顾问 Agent</strong>
              <div class="muted" style="font-size:13px">围绕「${esc(p.name)}」提供市场选择、合规资质、定价与买家切入建议。</div>
            </div>
            <button type="button" class="rf-btn rf-btn-sm rf-btn-soft rf-btn-pill" data-action="advisor-to-acquire">带入客户开发 ${ico('arrowRight')}</button>
          </div>

          ${p.advisorMessages.map(m => {
            if (m.role === 'user') return `<div class="rf-msg-user">${esc(m.text)}</div>`;
            return `
              <article class="rf-msg-agent">
                <div class="rf-agent-id">
                  <div class="rf-fox-head">
                    <img src="./assets/avatar/static.png" alt="ReachFox" draggable="false">
                    <strong>ReachFox 出海顾问</strong>
                  </div>
                  <span class="muted tabular" style="font-size:12px">${esc(m.time)}</span>
                </div>
                <p style="margin:0;line-height:1.68">${bold(m.summary)}</p>
                ${m.cards ? `
                  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">
                    ${m.cards.map(c => `<div class="rf-kv"><strong style="font-size:13.5px;display:block;margin-bottom:5px">${esc(c.title)}</strong><div style="font-weight:400;color:var(--rf-ink-2);white-space:pre-line;line-height:1.6">${esc(c.body)}</div></div>`).join('')}
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      </div>
      <div class="rf-composer-wrap">
        <div class="rf-composer-inner">
          <form id="rf-advisor-form" class="rf-composer-box">
            <textarea id="rf-advisor-input" rows="2" placeholder="向出海顾问咨询目标国家、关税合规或首封开发信策略...">${esc(state.advisorInput)}</textarea>
            <div class="rf-composer-foot">
              <span class="muted" style="font-size:12px">顾问对话不消耗采购商检索额度</span>
              <button type="submit" class="rf-send-btn" aria-label="咨询顾问" ${state.advisorInput.trim() ? '' : 'disabled'}>
                <img src="./assets/design/send.svg" alt="发送" draggable="false">
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 3: 潜在客户 (Fixed All 6 Bugs, Clean Native 2-Column Dossier!)
     ========================================================================== */
  function filteredLeads() {
    const q = state.prospectsSearch.trim().toLowerCase();
    const selChs = Array.isArray(state.prospectsChannels) ? state.prospectsChannels : [];
    const rStatus = state.prospectsReachStatus || 'all';
    return leadsOf().filter(l => {
      if (state.prospectsSeg === 'excluded') { if (!l.segments.includes('excluded')) return false; }
      else {
        if (l.segments.includes('excluded')) return false;
        if (state.prospectsSeg !== 'all' && !l.segments.includes(state.prospectsSeg)) return false;
      }
      const reachedChs = Array.isArray(l.outreachChannels) ? l.outreachChannels : [];
      if (selChs.length === 0) {
        if (rStatus === 'unreached' && reachedChs.length > 0) return false;
        if (rStatus === 'reached' && reachedChs.length === 0) return false;
      } else {
        const hasAnySelectedChContact = selChs.some(c =>
          c === 'email' ? ((l.contactsCount?.email || 0) + (l.contactsCount?.otherEmail || 0)) > 0
            : c === 'whatsapp' ? ((l.contactsCount?.phone || 0) + (l.contactsCount?.social || 0)) > 0
              : (l.contactsCount?.linkedin || 0) > 0
        );
        const reachedOnSelected = selChs.some(c => reachedChs.includes(c));
        if (rStatus === 'reached' && !reachedOnSelected) return false;
        if (rStatus === 'unreached' && reachedOnSelected) return false;
        if (rStatus === 'all' && !hasAnySelectedChContact && !reachedOnSelected) return false;
      }
      if (state.prospectsTime === '30' && l.recencyDays > 30) return false;
      if (state.prospectsTime === '90' && l.recencyDays > 90) return false;
      if (state.prospectsFreq === '10' && l.trades < 10) return false;
      if (state.prospectsFreq === '50' && l.trades < 50) return false;
      if (state.prospectsSup === '2' && l.suppliers > 2) return false;
      if (state.prospectsSup === '5' && l.suppliers > 5) return false;
      if (q && !`${l.name} ${l.address} ${l.country} ${l.hitProduct} ${l.hsCode} ${l.summaryEn} ${l.summaryZh}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderProspects() {
    const p = proj();
    const list = filteredLeads();
    const sel = state.selectedIds.size;
    const allSel = list.length > 0 && list.every(l => state.selectedIds.has(l.id));
    const segTotals = {
      all: p.counts.all,
      recent: p.counts.recent,
      multi: p.counts.multi,
      fewSuppliers: p.counts.fewSuppliers,
      excluded: p.counts.excluded
    };
    const selChs = Array.isArray(state.prospectsChannels) ? state.prospectsChannels : [];
    const rStatus = state.prospectsReachStatus || 'all';
    const isLuxy = p.id === 'proj-luxy';

    /* Dynamic status counts scoped to selected channel(s) */
    const activeLeads = leadsOf().filter(l => !l.segments.includes('excluded'));
    let statusCounts;
    if (isLuxy) {
      const chReachedMap = { email: 186, whatsapp: 34, linkedin: 18 };
      const reachedForSel = selChs.length === 0
        ? 238
        : Math.min(p.counts.all, selChs.reduce((s, c) => s + (chReachedMap[c] || 0), 0));
      statusCounts = { reached: reachedForSel, unreached: Math.max(0, p.counts.all - reachedForSel) };
    } else {
      const reachedForSel = activeLeads.filter(l => {
        const rc = l.outreachChannels || [];
        return selChs.length === 0 ? rc.length > 0 : selChs.some(c => rc.includes(c));
      }).length;
      statusCounts = { reached: reachedForSel, unreached: Math.max(0, activeLeads.length - reachedForSel) };
    }

    const hasOutreachFilter = selChs.length > 0 || rStatus !== 'all';
    const totalMatches = hasOutreachFilter
      ? (state.prospectsSeg === 'all' && rStatus !== 'all' ? statusCounts[rStatus] : list.length)
      : (segTotals[state.prospectsSeg] || list.length);
    const totalPages = Math.max(1, Math.ceil(totalMatches / state.prospectsPageSize));
    const curPage = Math.min(state.prospectsPage, totalPages);

    const segs = [
      { k: 'all', l: '全部线索', v: p.counts.all },
      { k: 'recent', l: '近期采购', v: p.counts.recent },
      { k: 'multi', l: '多次采购', v: p.counts.multi },
      { k: 'fewSuppliers', l: '供应商较少', v: p.counts.fewSuppliers },
      { k: 'excluded', l: '已排除', v: p.counts.excluded }
    ];

    const chItems = [
      { k: 'email', l: '邮件' },
      { k: 'whatsapp', l: 'WhatsApp' },
      { k: 'linkedin', l: 'LinkedIn' }
    ];
    const chLabelMap = { email: '邮件', whatsapp: 'WhatsApp', linkedin: 'LinkedIn' };
    const statusLabelMap = { all: '全部状态', unreached: '未触达', reached: '已触达' };
    const comboSummary = hasOutreachFilter
      ? `${selChs.length ? selChs.map(c => chLabelMap[c]).join(' + ') : '全部渠道'} · ${statusLabelMap[rStatus]}`
      : '';

    return `
      <div class="rf-wrap">
        <!-- 1. Procurement Signal Tabs + Search Box -->
        <section class="rf-orig-top" aria-label="本会话线索统计与筛选">
          <div class="rf-orig-stats" role="tablist" aria-label="采购特征">
            ${segs.map(s => `
              <button type="button" role="tab" aria-selected="${state.prospectsSeg === s.k}" class="rf-orig-stat ${state.prospectsSeg === s.k ? 'active' : ''}" data-action="set-pseg" data-seg="${s.k}" aria-label="${s.l} ${s.v.toLocaleString()} 家">
                <span>${s.l}</span>
                <strong>${s.v.toLocaleString()}</strong>
              </button>
            `).join('')}
          </div>

          <div class="rf-orig-search">
            <span class="rf-orig-search-icon">${ico('search')}</span>
            <input id="rf-psearch" type="search" value="${esc(state.prospectsSearch)}" placeholder="搜索企业、产品、HS 或国家">
            <button type="button" data-action="focus-psearch">搜索</button>
          </div>
        </section>

        <!-- 1.5 Channel-First Multi-Select + Outreach Status Bar -->
        ${state.prospectsSeg !== 'excluded' ? `
          <section class="rf-outreach-dim-bar" aria-label="触达渠道与状态筛选" data-annotate="prospects-outreach-dim" data-annotate-label="触达渠道多选与状态筛选板块">
            <div class="rf-odim-groups">
              <span class="rf-odim-lbl">触达渠道</span>
              <button type="button" class="rf-odim-pill is-ch ${selChs.length === 0 ? 'active' : ''}" data-action="toggle-pchannel" data-val="all" aria-pressed="${selChs.length === 0}">全部</button>
              ${chItems.map(it => {
                const on = selChs.includes(it.k);
                return `<button type="button" class="rf-odim-pill is-ch ${on ? 'active' : ''}" data-action="toggle-pchannel" data-val="${it.k}" aria-pressed="${on}">${on ? '<span class="rf-odim-check">✓</span>' : ''}${it.l}</button>`;
              }).join('')}

              <span class="rf-odim-sep" aria-hidden="true"></span>

              <span class="rf-odim-lbl">触达状态</span>
              <button type="button" class="rf-odim-pill ${rStatus === 'all' ? 'active' : ''}" data-action="set-preach" data-val="all" aria-pressed="${rStatus === 'all'}">全部</button>
              <button type="button" class="rf-odim-pill ${rStatus === 'unreached' ? 'active' : ''}" data-action="set-preach" data-val="unreached" aria-pressed="${rStatus === 'unreached'}">未触达<span>${statusCounts.unreached.toLocaleString()}</span></button>
              <button type="button" class="rf-odim-pill ${rStatus === 'reached' ? 'active' : ''}" data-action="set-preach" data-val="reached" aria-pressed="${rStatus === 'reached'}">已触达<span>${statusCounts.reached.toLocaleString()}</span></button>
            </div>
            ${comboSummary ? `<span class="rf-odim-summary">${esc(comboSummary)}</span>` : ''}
          </section>
        ` : ''}

        <!-- 2. Unified White Filter & Bulk Action Bar (Deduplicated + Calm Hierarchy) -->
        <section class="rf-orig-bulk-bar" aria-label="筛选与批量操作">
          <div class="flex items-center gap-12 wrap">
            <label class="rf-check" style="align-items:center">
              <input type="checkbox" id="rf-sel-all" ${allSel ? 'checked' : ''} ${list.length === 0 ? 'disabled' : ''}>
              <span>本页全选</span>
            </label>
            <span class="muted tabular" style="font-size:13px">已选 <b style="color:var(--rf-ink)">${sel}</b> 家</span>

            <span class="rf-orig-bar-sep" aria-hidden="true"></span>

            <div class="rf-orig-selects">
              <select class="rf-select rf-select-outlined" data-filter="prospectsTime" aria-label="采购时间">
                <option value="all" ${state.prospectsTime === 'all' ? 'selected' : ''}>采购时间</option>
                <option value="30" ${state.prospectsTime === '30' ? 'selected' : ''}>近 30 天</option>
                <option value="90" ${state.prospectsTime === '90' ? 'selected' : ''}>近 90 天</option>
              </select>
              <select class="rf-select rf-select-outlined" data-filter="prospectsFreq" aria-label="采购记录">
                <option value="all" ${state.prospectsFreq === 'all' ? 'selected' : ''}>采购记录</option>
                <option value="10" ${state.prospectsFreq === '10' ? 'selected' : ''}>≥ 10 条</option>
                <option value="50" ${state.prospectsFreq === '50' ? 'selected' : ''}>≥ 50 条</option>
              </select>
              <select class="rf-select rf-select-outlined" data-filter="prospectsSup" aria-label="供应商数">
                <option value="all" ${state.prospectsSup === 'all' ? 'selected' : ''}>供应商数</option>
                <option value="2" ${state.prospectsSup === '2' ? 'selected' : ''}>1–2 家</option>
                <option value="5" ${state.prospectsSup === '5' ? 'selected' : ''}>≤ 5 家</option>
              </select>
              ${(state.prospectsSearch || state.prospectsTime !== 'all' || state.prospectsFreq !== 'all' || state.prospectsSup !== 'all' || hasOutreachFilter) ? `<button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" data-action="reset-pfilters">重置</button>` : ''}
            </div>
          </div>

          <div class="rf-orig-bulk-actions">
            <button type="button" class="rf-btn rf-btn-sm ${sel > 0 ? 'rf-btn-dark' : ''} rf-btn-pill" data-action="bulk-followup" ${sel === 0 ? 'disabled' : ''}>
              ${ico('mailSm')} <span>批量触达${sel > 0 ? ` (${sel})` : ''}</span>
            </button>
            <button type="button" class="rf-lite-link" data-action="export-csv" data-scope="${sel > 0 ? `已选_${sel}家` : `全部名单_${totalMatches}家`}">
              ${ico('download')} <span>导出</span>
            </button>
          </div>
        </section>

        <!-- Compact Pagination Strip -->
        <div class="rf-orig-pager">
          <div class="tabular">共 <b style="color:var(--rf-ink)">${totalMatches.toLocaleString()}</b> 家</div>
          <div class="rf-orig-pager-ctrl">
            <button type="button" class="rf-page-pill" data-action="page-prev" ${curPage <= 1 ? 'disabled' : ''}>‹ 上一页</button>
            <span class="tabular muted">${curPage} / ${totalPages}</span>
            <button type="button" class="rf-page-pill next-warm" data-action="page-next" ${curPage >= totalPages ? 'disabled' : ''}>下一页 ›</button>
          </div>
        </div>

        <!-- Lightened Original 4-Column Prospects Table -->
        ${list.length === 0 ? `
          <div class="rf-card" style="text-align:center;padding:40px 20px">
            <strong>暂无符合条件的企业</strong>
            <div style="margin-top:12px"><button type="button" class="rf-btn rf-btn-sm" data-action="reset-pfilters">重置筛选</button></div>
          </div>
        ` : `
          <section class="rf-orig-table-card" aria-label="潜在客户列表" data-annotate="prospects-table" data-annotate-label="潜在客户四列表格">
            <div class="rf-orig-tbl-head">
              <div>企业</div>
              <div>采购信号</div>
              <div>联系方式</div>
              <div style="text-align:center">操作</div>
            </div>
            ${list.map(l => {
              const W = window.RF_WIDGETS;
              const chk = state.selectedIds.has(l.id);
              const tr = state.translatedIds.has(l.id);
              const ex = l.segments.includes('excluded');
              const chNames = { email: '邮件', whatsapp: 'WA', linkedin: '领英' };
              const reachedStr = (l.outreachChannels || []).map(c => chNames[c] || c).join(' / ');
              return `
                <article class="rf-orig-tbl-row ${chk ? 'selected' : ''}" data-annotate="lead-row-${l.id}" data-annotate-label="企业行：${esc(l.name)}">
                  <!-- Col 1: 企业 -->
                  <div class="rf-orig-cell">
                    <div class="rf-orig-ent-head">
                      <input type="checkbox" data-action="sel-lead" data-id="${l.id}" ${chk ? 'checked' : ''} aria-label="选择 ${esc(l.name)}" style="width:15px;height:15px;margin-top:4px;accent-color:var(--rf-accent);cursor:pointer;flex-shrink:0">
                      <div class="rf-orig-ent-body">
                        <div class="flex items-center gap-8 wrap">
                          <button type="button" class="rf-dossier-title" style="font-size:14.5px" data-action="open-detail" data-id="${l.id}" data-tab="overview">${esc(l.name)}</button>
                          ${!ex && reachedStr ? `<span class="rf-reached-chip">已触达 · ${esc(reachedStr)}</span>` : ''}
                          ${ex ? `<span class="rf-lite-signal-dot excluded">已排除</span>` : ''}
                        </div>
                        <div class="flex items-center gap-8 wrap" style="margin-top:4px">
                          <span class="rf-dossier-country-row" style="margin:0">${W.flagSvg(l.countryCode)}<span>${esc(l.country)}</span></span>
                          <button type="button" class="rf-lite-trans-btn" data-action="trans-lead" data-id="${l.id}">${tr ? '原文' : '译'}</button>
                        </div>
                        <p class="rf-lite-summary">${esc(tr ? l.summaryZh : l.summaryEn)}</p>
                      </div>
                    </div>
                  </div>

                  <!-- Col 2: 采购信号 -->
                  <div class="rf-orig-cell">
                    <span class="rf-cat-square" style="margin-bottom:6px">${esc(l.hitCategory)}</span>
                    <div class="rf-trade-facts" style="font-size:12.5px">
                      <b class="tabular">${l.trades}</b> 次采购 · <b class="tabular">${l.suppliers}</b> 家供应商 · <span class="tabular muted">${esc(l.lastTrade)}</span>
                    </div>
                    <div class="rf-trade-sub-meta" style="margin-top:4px;font-size:12px">
                      ${esc(l.hitProduct)}${l.amountUsd > 0 ? ` · <b class="tabular" style="color:var(--rf-ink)">$${l.amountUsd.toLocaleString('en-US')}</b>` : ''}
                    </div>
                  </div>

                  <!-- Col 3: 联系方式 (Compact Horizontal Chips, Click to Inspect) -->
                  <div class="rf-orig-cell">
                    <div class="rf-lite-contacts-row">
                      <button type="button" class="rf-lite-ch-chip" data-action="open-detail" data-id="${l.id}" data-tab="contacts" title="查看互联网邮箱">
                        ${W.CH_ICONS.mail}<span>邮箱</span><b>${l.contactsCount.email + (l.contactsCount.otherEmail || 0)}</b>
                      </button>
                      ${l.contactsCount.linkedin > 0 ? `
                        <button type="button" class="rf-lite-ch-chip" data-action="open-detail" data-id="${l.id}" data-tab="contacts" title="查看领英联系人">
                          ${W.CH_ICONS.linkedin}<span>领英</span><b>${l.contactsCount.linkedin}</b>
                        </button>
                      ` : ''}
                      ${l.contactsCount.phone > 0 ? `
                        <button type="button" class="rf-lite-ch-chip" data-action="open-detail" data-id="${l.id}" data-tab="contacts" title="查看电话 / WhatsApp">
                          ${W.CH_ICONS.phone}<span>电话</span><b>${l.contactsCount.phone}</b>
                        </button>
                      ` : ''}
                      ${l.contactsCount.social > 0 ? `
                        <button type="button" class="rf-lite-ch-chip" data-action="open-detail" data-id="${l.id}" data-tab="contacts" title="查看社媒渠道">
                          ${W.socialLogoStack(l)}<b>${l.contactsCount.social}</b>
                        </button>
                      ` : ''}
                    </div>
                  </div>

                  <!-- Col 4: 操作 (Clear Primary + Prominent Secondary Detail + Quiet Exclude) -->
                  <div class="rf-orig-cell">
                    <div class="rf-lite-row-ops">
                      ${!ex ? `
                        <button type="button" class="rf-lite-op-primary" data-action="one-click-fu" data-id="${l.id}">触达</button>
                        <div class="rf-lite-op-subrow">
                          <button type="button" class="rf-lite-op-detail" data-action="open-detail" data-id="${l.id}" data-tab="overview">详情</button>
                          <button type="button" class="rf-lite-text-op muted-op" data-action="exclude-lead" data-id="${l.id}">排除</button>
                        </div>
                      ` : `
                        <button type="button" class="rf-lite-op-detail" style="width:100%;height:34px" data-action="open-detail" data-id="${l.id}" data-tab="overview">详情</button>
                        <button type="button" class="rf-lite-text-op" style="align-self:center" data-action="exclude-lead" data-id="${l.id}">恢复为候选</button>
                      `}
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </section>
        `}
      </div>
    `;
  }

  function renderProspectsTable(list) {
    return `
      <div class="rf-table-wrap">
        <table class="rf-table">
          <thead>
            <tr>
              <th style="width:34px"></th>
              <th>企业名称与所在地</th>
              <th>命中品类</th>
              <th>相关贸易</th>
              <th>供应商</th>
              <th>最近采购</th>
              <th>可查联系</th>
              <th style="text-align:right">操作</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(l => `
              <tr>
                <td><input type="checkbox" data-action="sel-lead" data-id="${l.id}" ${state.selectedIds.has(l.id) ? 'checked' : ''} style="accent-color:var(--rf-accent);cursor:pointer"></td>
                <td>
                  <button type="button" class="rf-lead-name" style="font-size:13.5px" data-action="open-detail" data-id="${l.id}" data-tab="overview">${esc(l.name)}</button>
                  <div class="muted flex items-center gap-6" style="font-size:12px;margin-top:2px">${window.RF_WIDGETS.flagSvg(l.countryCode || l.country)}<span>${esc(l.country)} · ${esc(l.address)}</span></div>
                </td>
                <td><span class="rf-tag">${esc(l.hitCategory)}</span></td>
                <td class="tabular" style="white-space:nowrap"><b>${l.trades}</b> 次</td>
                <td class="tabular" style="white-space:nowrap">${l.suppliers} 家</td>
                <td class="tabular" style="white-space:nowrap">${esc(l.lastTrade)}</td>
                <td style="white-space:nowrap">
                  <div class="flex items-center gap-8">
                    <span class="flex items-center gap-6" style="font-size:12px">${window.RF_WIDGETS.CH_ICONS.mail}<b class="tabular">${l.contactsCount.email}</b></span>
                    <span class="flex items-center gap-6" style="font-size:12px">${window.RF_WIDGETS.CH_ICONS.linkedin}<b class="tabular">${l.contactsCount.linkedin}</b></span>
                    <span class="flex items-center gap-6" style="font-size:12px">${window.RF_WIDGETS.socialLogoStack(l)}<b class="tabular">${l.contactsCount.social}</b></span>
                  </div>
                </td>
                <td style="text-align:right;white-space:nowrap">
                  <button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" data-action="open-detail" data-id="${l.id}" data-tab="overview">详情</button>
                  <button type="button" class="rf-btn rf-btn-sm rf-btn-dark" data-action="one-click-fu" data-id="${l.id}">触达</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ==========================================================================
     5-TAB COMPANY DETAIL DRAWER (Native ReachFox Light Editorial Style)
     ========================================================================== */
  function renderDetailDrawer() {
    if (!state.detailLeadId) return '';
    const l = Object.values(DATA.leadsByProject).flat().find(x => x.id === state.detailLeadId);
    if (!l) return '';

    let body = '';
    if (state.detailTab === 'overview') {
      body = window.RF_WIDGETS.renderDetailOverview(l, state.detailTranslated);
    } else if (state.detailTab === 'contacts') {
      const W = window.RF_WIDGETS;
      body = `
        <div class="rf-card">
          <strong style="display:block;margin-bottom:12px;font-size:15px">社媒联系人与采购决策人</strong>
          ${l.people.length ? `
            <div class="rf-table-wrap" style="box-shadow:none">
              <table class="rf-table">
                <thead><tr><th>联系人</th><th>职位</th><th>企业邮箱</th><th>地区</th><th style="text-align:right">操作</th></tr></thead>
                <tbody>
                  ${l.people.map(pe => `
                    <tr>
                      <td>
                        <div class="flex items-center gap-6">
                          ${W.CH_ICONS.linkedin}
                          <b>${esc(pe.name)}</b>
                          ${pe.priority ? '<span class="rf-tag rf-tag-amber">优先联系</span>' : ''}
                        </div>
                      </td>
                      <td>${esc(pe.title)}</td>
                      <td class="mono">${esc(pe.email)}</td>
                      <td>${esc(pe.region)}</td>
                      <td style="text-align:right"><button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" data-action="copy" data-text="${esc(pe.email)}">${ico('copy')} 复制</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : '<span class="muted">暂未匹配到社媒联系人。</span>'}
        </div>

        <div class="rf-card">
          <strong style="display:block;margin-bottom:12px;font-size:15px">企业电话 / WhatsApp 核验</strong>
          ${l.phones.length ? `
            <div class="rf-table-wrap" style="box-shadow:none">
              <table class="rf-table">
                <thead><tr><th>电话</th><th>WhatsApp 状态</th><th style="text-align:right">操作</th></tr></thead>
                <tbody>
                  ${l.phones.map((ph, i) => `
                    <tr>
                      <td><div class="flex items-center gap-8">${W.CH_ICONS.phone}<span class="mono">${esc(ph.number)}</span></div></td>
                      <td><span class="rf-tag ${ph.waStatus === '已核验' ? 'rf-tag-green' : ''}">${ph.waStatus === '已核验' ? W.CH_ICONS.whatsapp : ''} ${esc(ph.waStatus)}</span></td>
                      <td style="text-align:right">
                        ${ph.waStatus === '已核验'
                          ? `<button type="button" class="rf-btn rf-btn-sm rf-btn-soft" data-action="quick-wa" data-id="${l.id}">前往 WhatsApp 触达</button>`
                          : `<button type="button" class="rf-btn rf-btn-sm" data-action="verify-wa" data-id="${l.id}" data-idx="${i}">核验 WhatsApp（30 额度）</button>`}
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : '<span class="muted">暂无企业电话记录。</span>'}
        </div>

        <div class="rf-card flex-col gap-12">
          <strong style="font-size:15px">企业官方社媒与公开邮箱</strong>
          ${(l.socialChannels && l.socialChannels.length) ? `
            <div class="rf-social-cards">
              ${l.socialChannels.map(ch => `
                <div class="rf-social-card">
                  <div class="rf-social-card-left">
                    ${W.channelIcon(ch.channel)}
                    <div style="min-width:0">
                      <strong style="display:block;font-size:12.5px">${esc(ch.channel)}</strong>
                      <span class="muted truncate" style="display:block;font-size:11.5px">${esc(ch.handle)}</span>
                    </div>
                  </div>
                  <button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" data-action="copy" data-text="${esc(ch.handle)}">复制</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
          <div class="flex-col gap-8">
            ${l.webEmails.map(e => `
              <div class="flex items-center justify-between wrap gap-8" style="padding:10px 12px;background:#f8f7f3;border-radius:10px">
                <div class="flex items-center gap-8 wrap">${W.CH_ICONS.mail}<span class="mono" style="font-weight:600">${esc(e.email)}</span> <span class="muted" style="font-size:12px">${esc(e.level)} · ${esc(e.source)}</span></div>
                <button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" data-action="copy" data-text="${esc(e.email)}">复制</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (state.detailTab === 'products') {
      body = `
        <div class="rf-card">
          <strong style="display:block;margin-bottom:14px;font-size:15px">采购商品结构</strong>
          <div class="flex-col gap-12">
            ${l.products.map(pr => `
              <div style="display:grid;grid-template-columns:190px 1fr 82px;align-items:center;gap:12px;font-size:13px">
                <div class="truncate"><b>${esc(pr.name)}</b><div class="muted mono" style="font-size:11.5px">HS ${esc(pr.hs)}</div></div>
                <div class="rf-bar" style="height:8px"><i style="width:${pr.share}%"></i></div>
                <div class="tabular" style="text-align:right"><b>${pr.count}</b> 次 (${pr.share}%)</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (state.detailTab === 'import') {
      const m = state.detailMetric;
      const max = Math.max(1, ...l.importTrend.map(x => x[m] || 0));
      body = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
          <div class="rf-card rf-card-sm"><small class="muted">查询期贸易次数</small><div class="din" style="font-size:28px;margin-top:4px">${l.totalShipments.toLocaleString()}</div></div>
          <div class="rf-card rf-card-sm"><small class="muted">合作供应商</small><div class="din" style="font-size:28px;margin-top:4px">${l.totalSuppliers}</div></div>
          <div class="rf-card rf-card-sm"><small class="muted">采购金额（美元）</small><div class="din" style="font-size:28px;margin-top:4px">US$${l.amountUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div></div>
        </div>

        <div class="rf-card">
          <div class="flex items-center justify-between wrap gap-8">
            <strong style="font-size:15px">进口贸易趋势</strong>
            <div class="flex gap-6">
              ${[{ k: 'trades', l: '贸易次数' }, { k: 'usd', l: '美元总额' }, { k: 'kg', l: '重量 (吨)' }].map(it => `
                <button type="button" class="rf-btn rf-btn-sm rf-btn-pill ${m === it.k ? 'rf-btn-dark' : ''}" data-action="set-metric" data-m="${it.k}">${it.l}</button>
              `).join('')}
            </div>
          </div>
          <div class="rf-bar-chart">
            ${l.importTrend.map(pt => `
              <div class="rf-bar-col">
                <span class="muted tabular" style="font-size:11px">${pt[m]}</span>
                <div class="rf-bar-stick" style="height:${Math.max(8, Math.round((pt[m] / max) * 124))}px"></div>
                <span class="muted" style="font-size:11px">${pt.m}</span>
              </div>
            `).join('')}
          </div>
        </div>

        ${l.shipments.length ? `
          <div class="rf-card">
            <strong style="display:block;margin-bottom:12px;font-size:15px">最近货运提单</strong>
            <div class="rf-table-wrap" style="box-shadow:none">
              <table class="rf-table">
                <thead><tr><th>日期</th><th>供应商</th><th>申报品名</th><th>航线</th><th>重量</th><th>金额</th></tr></thead>
                <tbody>
                  ${l.shipments.map(s => `<tr><td class="tabular" style="white-space:nowrap">${esc(s.date)}</td><td><b>${esc(s.supplier)}</b></td><td>${esc(s.product)}</td><td>${esc(s.route)}</td><td class="tabular" style="white-space:nowrap">${esc(s.qty)}</td><td class="tabular" style="white-space:nowrap">${esc(s.amount)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}
      `;
    } else if (state.detailTab === 'relations') {
      body = window.RF_WIDGETS.renderRelationGraph(l, state.detailRelMode);
    }

    return `
      <div class="rf-drawer-mask" data-backdrop="detail">
        <div class="rf-drawer" role="dialog" aria-modal="true" aria-label="${esc(l.name)} 企业详情">
          <header class="rf-drawer-head">
            <div>
              <h2 style="margin:0">${esc(l.name)}</h2>
              <div class="flex items-center gap-6 muted" style="font-size:12.5px;margin-top:4px">${window.RF_WIDGETS.flagSvg(l.countryCode || l.country)}<span>${esc(l.country)} · ${esc(l.countryCode)}</span></div>
            </div>
            <div class="flex items-center gap-8">
              <button type="button" class="rf-btn rf-btn-sm rf-btn-dark rf-btn-pill" data-action="one-click-fu" data-id="${l.id}">邮件触达</button>
              <button type="button" class="rf-lite-link" data-action="trans-detail">${state.detailTranslated ? '原文' : '译为中文'}</button>
              <button type="button" class="rf-btn-ghost rf-btn-icon" data-action="close-detail" aria-label="关闭企业详情">${ico('x')}</button>
            </div>
          </header>
          <nav class="rf-tabs rf-drawer-tabs" role="tablist">
            ${[
              { k: 'overview', l: '概览' },
              { k: 'contacts', l: `联系方式` },
              { k: 'products', l: `商品 ${l.products.length}` },
              { k: 'import', l: '进口分析' },
              { k: 'relations', l: '商业关系' }
            ].map(t => `<button type="button" role="tab" class="rf-tab ${state.detailTab === t.k ? 'active' : ''}" data-action="set-dtab" data-tab="${t.k}">${t.l}</button>`).join('')}
          </nav>
          <div class="rf-drawer-body">${body}</div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 4: 智能跟进 (Redesigned Email Outreach Agent Studio + WA + Channels)
     ========================================================================== */
  function renderFollowup() {
    if (state.followupChannel === 'whatsapp') return renderWA();
    if (state.followupChannel === 'channels') return renderChannels();
    return window.RF_WIDGETS.renderEmailOutreachView(DATA, state, ico);
  }

  function renderWA() {
    const wa = DATA.followup.whatsappDraft;
    return `
      <div class="rf-wrap rf-wrap-narrow">
        <div class="rf-page-head">
          <div><h1 class="rf-page-title">WhatsApp 触达</h1><p class="rf-page-sub">仅生成草稿，不会自动发送。</p></div>
          <button type="button" class="rf-btn rf-btn-sm" data-action="nav-fu" data-ch="email">← 返回邮件触达</button>
        </div>
        <div class="rf-fu-target">
          <div><strong style="font-size:16.5px">BEAUTY ELEMENT CO. · WhatsApp 建联</strong><div class="muted" style="font-size:13px;margin-top:2px">+1 (305) 621-8830 · 已核验可用</div></div>
          <span class="rf-tag rf-tag-green">号码可用</span>
        </div>
        ${!wa.generated ? `
          <div class="rf-card" style="text-align:center;padding:42px 20px">
            <strong style="font-size:15.5px">WhatsApp 草稿尚未生成</strong>
            <p class="muted" style="margin:6px 0 18px">生成草稿按模型实际用量扣除额度，预计消耗 <b>${wa.estimatedCredits}</b> 额度。</p>
            <button type="button" class="rf-btn rf-btn-orange rf-btn-pill" data-action="gen-wa">生成 WhatsApp 草稿</button>
          </div>
        ` : `
          <div class="rf-card flex-col gap-12">
            <label class="rf-label">WhatsApp 首聊话术草稿</label>
            <textarea id="rf-wa-text" class="rf-textarea" rows="6">${esc(wa.text)}</textarea>
            <div class="flex items-center justify-between wrap gap-8">
              <button type="button" class="rf-btn rf-btn-sm" data-action="gen-wa">重新生成</button>
              <div class="flex gap-8">
                <button type="button" class="rf-btn rf-btn-sm ${wa.reviewed ? 'rf-btn-soft' : ''}" data-action="review-wa">${wa.reviewed ? '已审核通过' : '审核通过'}</button>
                <button type="button" class="rf-btn rf-btn-sm rf-btn-dark rf-btn-pill" data-action="copy" data-text="${esc(wa.text)}">${ico('copy')} 复制话术</button>
              </div>
            </div>
          </div>
        `}
      </div>
    `;
  }

  function renderChannels() {
    const em = DATA.user.connectedEmail;
    return `
      <div class="rf-wrap rf-wrap-narrow">
        <div class="rf-page-head">
          <div><h1 class="rf-page-title">渠道连接</h1></div>
          <button type="button" class="rf-lite-link" data-action="nav-fu" data-ch="email">← 返回邮件触达</button>
        </div>
        <div class="rf-card flex-col gap-16" data-annotate="channels-card" data-annotate-label="发件邮箱与签名管理">
          <div class="flex items-center justify-between">
            <div>
              <strong style="font-size:15px">发件邮箱</strong>
              <div class="muted" style="font-size:12.5px">${em.connected ? `${esc(em.provider)} · ${esc(em.address)}` : '尚未连接发件邮箱'}</div>
            </div>
            <span class="rf-tag ${em.connected ? 'rf-tag-green' : 'rf-tag-amber'}">${em.connected ? '已连接' : '未连接'}</span>
          </div>
          ${em.connected ? `
            <div style="padding:12px 14px;background:#faf9f6;border-radius:10px">
              <div class="muted" style="font-size:11.5px;margin-bottom:8px">当前签名</div>
              ${window.RF_WIDGETS.renderSignatureHtml(em)}
            </div>
            <div class="flex gap-8 wrap">
              <button type="button" class="rf-btn rf-btn-sm rf-btn-dark rf-btn-pill" data-action="open-step-sig">修改签名</button>
              <button type="button" class="rf-lite-link" data-action="onboard-back-bind">更换邮箱</button>
            </div>
          ` : `
            <div>
              <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="nav-fu" data-ch="email">前往绑定发件邮箱 →</button>
            </div>
          `}
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     VIEW 5: 我的企业画像 / 企业资料 (Original-Faithful Refined Renderer!)
     ========================================================================== */
  function renderProfile() {
    const p = proj();
    return window.RF_WIDGETS.renderProfileView(p, profileScore(p.profile), state, ico, EXACT_BUILDING);
  }

  /* ==========================================================================
     VIEW 6: 订阅与用量 (Shared Warm Editorial Billing Cockpit)
     ========================================================================== */
  function renderSubscription() {
    return window.RF_WIDGETS.renderSubscriptionView(DATA, state, ico);
  }

  /* ==========================================================================
     VIEW 7: 订单记录 & VIEW 8: 个人设置
     ========================================================================== */
  function renderOrders() {
    return window.RF_WIDGETS.renderOrdersView(DATA, state, ico);
  }

  function renderSettings() {
    return window.RF_WIDGETS.renderSettingsView(DATA, state, ico, initials());
  }

  /* ==========================================================================
     OVERLAYS (Announcements, Modals, Project Menu, Toasts)
     ========================================================================== */
  function renderAnnDrawer() {
    if (!state.annOpen) return '';
    return `
      <div class="rf-drawer-mask" data-backdrop="ann">
        <div class="rf-drawer rf-drawer-sm" role="dialog" aria-modal="true" aria-label="公告中心">
          <header class="rf-drawer-head">
            <div><h2 style="font-size:17px">公告中心</h2><div class="muted" style="font-size:12.5px;margin-top:2px">查看产品更新、活动和服务通知</div></div>
            <button type="button" class="rf-btn-ghost rf-btn-icon" data-action="close-ann" aria-label="关闭公告">${ico('x')}</button>
          </header>
          <div class="rf-drawer-body">
            <div class="flex justify-between items-center">
              <span class="muted" style="font-size:12.5px">共 ${DATA.announcements.length} 条通知</span>
              <button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" data-action="ann-read-all">全部已读</button>
            </div>
            ${DATA.announcements.map(a => `
              <div class="rf-card rf-card-sm">
                <div class="flex justify-between"><span class="rf-tag ${a.read ? '' : 'rf-tag-amber'}">${esc(a.tag)}</span><span class="muted tabular" style="font-size:12px">${esc(a.date)}</span></div>
                <strong style="display:block;margin-top:8px;font-size:14px">${esc(a.title)}</strong>
                <p style="margin:6px 0 0;font-size:13px;color:var(--rf-ink-2);line-height:1.6">${esc(a.body)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderProjectMenu() {
    if (!state.projectMenu) return '';
    const { id, x, y } = state.projectMenu;
    return `
      <div class="rf-menu" style="left:${Math.min(x, window.innerWidth - 170)}px;top:${Math.min(y, window.innerHeight - 130)}px" role="menu">
        <button type="button" data-action="open-ren" data-id="${id}">${ico('edit')} 重命名</button>
        <button type="button" data-action="arch-proj" data-id="${id}">${ico('archive')} 归档项目</button>
        <button type="button" class="danger" data-action="del-proj" data-id="${id}">${ico('trash')} 删除项目</button>
      </div>
    `;
  }

  function renderModal() {
    if (!state.modal) return '';
    const { type, p } = state.modal;
    let title = '', body = '', foot = '', lg = false;

    if (type === 'forgot') {
      const tab = p.tab || 'email';
      title = '找回密码';
      body = `
        <div class="rf-auth-tabs" style="margin:0"><button type="button" class="rf-auth-tab ${tab === 'email' ? 'active' : ''}" data-action="ftab" data-tab="email">邮箱找回</button><button type="button" class="rf-auth-tab ${tab === 'phone' ? 'active' : ''}" data-action="ftab" data-tab="phone">手机号找回</button></div>
        <form id="rf-forgot-form" class="flex-col gap-12">
          <div class="rf-field"><label class="rf-label">${tab === 'email' ? '账号邮箱' : '手机号'}</label><input class="rf-input" name="target" placeholder="${tab === 'email' ? 'name@company.com' : '11 位手机号'}" required></div>
          ${p.sent ? `<div class="rf-field"><label class="rf-label">验证码</label><input class="rf-input" name="code" maxlength="6" placeholder="演示码：123456" required></div><div class="rf-field"><label class="rf-label">新密码</label><input class="rf-input" type="password" name="newPw" placeholder="至少 8 位且包含数字" required></div>` : ''}
        </form>`;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">取消</button><button type="submit" form="rf-forgot-form" class="rf-btn rf-btn-orange rf-btn-pill">${p.sent ? '重置密码' : '发送验证码'}</button>`;
    } else if (type === 'legal') {
      title = { terms: 'ReachFox 服务条款', privacy: 'ReachFox 隐私政策', cookie: 'ReachFox Cookie 政策' }[p.doc];
      body = `<p style="margin:0;line-height:1.7;color:var(--rf-ink-2)">本服务由成都启域川网络科技（ReachFox AI）运营。企业上传的资料、客户线索与邮件发信数据均采用隔离加密存储，仅用于你授权的海外客户开发与跟进流程。</p>`;
      foot = `<button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="close-modal">关闭</button>`;
    } else if (type === 'new-proj') {
      title = '新建客户开发项目';
      body = `<form id="rf-newp-form" class="flex-col gap-12"><div class="rf-field"><label class="rf-label">项目名称</label><input class="rf-input" name="name" placeholder="例如：光伏逆变器 · 欧洲渠道开发" required></div><div class="rf-field"><label class="rf-label">主营产品（选填）</label><input class="rf-input" name="products" placeholder="例如：Solar Inverter"></div><div class="rf-field"><label class="rf-label">目标市场（选填）</label><input class="rf-input" name="markets" placeholder="例如：德国、荷兰"></div></form>`;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">取消</button><button type="submit" form="rf-newp-form" class="rf-btn rf-btn-dark rf-btn-pill">创建项目</button>`;
    } else if (type === 'ren') {
      const it = DATA.projects.find(x => x.id === p.id);
      title = '重命名项目';
      body = `<form id="rf-ren-form"><div class="rf-field"><label class="rf-label">新项目名称</label><input class="rf-input" name="name" value="${esc(it?.name || '')}" required></div></form>`;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">取消</button><button type="submit" form="rf-ren-form" class="rf-btn rf-btn-dark rf-btn-pill">保存</button>`;
    } else if (type === 'exports') {
      lg = true; title = '名单导出记录';
      body = `<div class="flex-col gap-8">${DATA.exportRecords.map(r => `<div class="flex items-center justify-between" style="padding:10px 12px;background:#f8f7f3;border-radius:10px"><div><b>${esc(r.name)}</b><div class="muted" style="font-size:12px">${esc(r.scope)} · ${esc(r.createdAt)}</div></div><button type="button" class="rf-btn rf-btn-sm" data-action="dl-csv" data-name="${esc(r.name)}">下载</button></div>`).join('')}</div>`;
      foot = `<button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="close-modal">关闭</button>`;
    } else if (type === 'retained-history') {
      lg = true; title = '历史保留记录';
      body = `
        <p class="muted" style="margin:0;font-size:13px">当前项目历次采集保留的候选批次快照，切换或对比不会丢失现有筛选成果。</p>
        <div class="flex-col gap-8">
          <div class="flex items-center justify-between" style="padding:12px 14px;background:#fff8ee;border:1px solid #f2d5a7;border-radius:10px">
            <div><b>第 1 轮（当前版本）· 1,658 家候选企业</b><div class="muted" style="font-size:12px">部分完成于 2026-12-01 19:24 · 近期采购 537 · 供应商较少 1,443</div></div>
            <span class="rf-tag rf-tag-amber">当前查看中</span>
          </div>
          <div class="flex items-center justify-between" style="padding:12px 14px;background:#f8f7f3;border-radius:10px">
            <div><b>首轮试检索快照 · 320 家候选企业</b><div class="muted" style="font-size:12px">完成于 2026-11-30 16:10 · 美国加利福尼亚州试点</div></div>
            <button type="button" class="rf-btn rf-btn-sm" data-action="close-modal">已合并入当前</button>
          </div>
        </div>
      `;
      foot = `<button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="close-modal">关闭</button>`;
    } else if (type === 'recs') {
      title = `本轮收件人（${DATA.followup.batch.recipients.length} 家）`;
      body = `<div class="flex-col gap-8">${DATA.followup.batch.recipients.map((r, i) => `<label class="rf-check" style="padding:10px 12px;background:#f8f7f3;border-radius:10px;align-items:center"><input type="checkbox" data-action="tog-rec" data-idx="${i}" ${r.selected ? 'checked' : ''}><div class="grow"><b>${esc(r.company)}</b> · ${esc(r.contact)}<div class="muted mono" style="font-size:12px">${esc(r.email)}</div></div></label>`).join('')}</div>`;
      foot = `<button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="close-modal">完成</button>`;
    } else if (type === 'sig') {
      title = '设置发信签名';
      body = `<form id="rf-sig-form"><div class="rf-field"><label class="rf-label">默认发信签名</label><textarea class="rf-textarea" name="sig" rows="5">${esc(DATA.user.connectedEmail.signature)}</textarea></div></form>`;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">取消</button><button type="submit" form="rf-sig-form" class="rf-btn rf-btn-dark rf-btn-pill">保存签名</button>`;
    } else if (type === 'conn') {
      title = '切换发件邮箱';
      body = `<form id="rf-conn-form" class="flex-col gap-12"><div class="rf-field"><label class="rf-label">邮箱地址</label><input class="rf-input" type="email" name="addr" value="${esc(DATA.user.connectedEmail.address)}" required></div><div class="rf-field"><label class="rf-label">服务商</label><select class="rf-select" name="prov"><option>Zoho Mail</option><option>Google Workspace</option><option>Microsoft 365</option></select></div></form>`;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">取消</button><button type="submit" form="rf-conn-form" class="rf-btn rf-btn-dark rf-btn-pill">保存连接</button>`;
    } else if (type === 'new-tpl' || type === 'edit-tpl') {
      lg = true;
      const isEdit = type === 'edit-tpl';
      const d = state.tplDraft || { prompt: '', tone: '专业简短', name: '', channel: 'email', subject: '', body: '', zhPreview: '', showZh: true, zhExpanded: false, generating: false, variant: 0 };
      const ch = d.channel || 'email';
      const zhExp = !!d.zhExpanded;
      const tones = ['专业简短', '轻松友好', '工厂直供'];
      const scenes = ['首封寄样破冰', '二次温和跟进', '报价后催反馈', '老客上新复购'];
      const formId = isEdit ? 'rf-edit-tpl-form' : 'rf-tpl-form';
      title = isEdit ? '编辑话术模板' : '新建话术模板';
      const chLabel = ch === 'email' ? '邮件' : ch === 'whatsapp' ? 'WhatsApp' : 'LinkedIn';
      body = `
        <div class="flex-col gap-12">
          ${!zhExp ? `
            <section class="rf-tpl-ai-box" data-annotate="tpl-ai-studio" data-annotate-label="AI 模板生成区">
              <div class="rf-tpl-ai-head">
                <span class="rf-tpl-ai-title">${ico('spark')} ${isEdit ? 'AI 帮我重写或润色' : 'AI 一键生成模板'}</span>
                <div class="rf-tpl-tone-row" role="group" aria-label="话术风格">
                  ${tones.map(t => `<button type="button" class="rf-tpl-tone-pill ${d.tone === t ? 'active' : ''}" data-action="set-tpl-tone" data-val="${t}">${t}</button>`).join('')}
                </div>
              </div>
              <div class="rf-tpl-ai-row">
                <input id="rf-tpl-ai-prompt" class="rf-input grow" style="height:36px;background:#ffffff;border:1px solid rgba(23,26,31,0.12);font-size:13px" value="${esc(d.prompt || '')}" placeholder="说一句场景，例如：首封破冰送免费色板、展会后回访、报价后跟进…">
                <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" style="height:36px;padding:0 14px;flex-shrink:0" data-action="ai-gen-tpl" ${d.generating ? 'disabled' : ''}>${d.generating ? '生成中…' : 'AI 生成'}</button>
              </div>
              <div class="rf-tpl-chip-row">
                ${scenes.map(sc => `<button type="button" class="rf-tpl-scene-chip" data-action="tpl-scene-gen" data-scene="${sc}">${sc}</button>`).join('')}
              </div>
            </section>
          ` : `
            <div class="rf-tpl-collapsed-summary">
              <span class="truncate"><b>${esc(d.name || '未命名模板')}</b> · ${chLabel}${ch === 'email' && d.subject ? ` · ${esc(d.subject)}` : ''}</span>
              <button type="button" class="rf-lite-text-op" data-action="toggle-tpl-zh-expand">← 返回完整表单</button>
            </div>
          `}

          <form id="${formId}" class="flex-col gap-12">
            ${!zhExp ? `
              <div class="rf-tpl-grid-2">
                <div class="rf-field">
                  <label class="rf-label" for="rf-tpl-name">模板名称</label>
                  <input id="rf-tpl-name" class="rf-input" style="height:38px" name="name" value="${esc(d.name || '')}" placeholder="例如：首封寄样破冰" required>
                </div>
                <div class="rf-field">
                  <label class="rf-label" for="rf-tpl-channel">渠道</label>
                  <select id="rf-tpl-channel" class="rf-select" style="height:38px" name="channel" ${isEdit ? 'disabled' : ''}>
                    <option value="email" ${ch === 'email' ? 'selected' : ''}>邮件</option>
                    <option value="whatsapp" ${ch === 'whatsapp' ? 'selected' : ''}>WhatsApp</option>
                    <option value="linkedin" ${ch === 'linkedin' ? 'selected' : ''}>LinkedIn</option>
                  </select>
                </div>
              </div>

              ${ch === 'email' ? `
                <div class="rf-field">
                  <label class="rf-label" for="rf-tpl-subject">邮件主题</label>
                  <input id="rf-tpl-subject" class="rf-input" style="height:38px" name="subject" value="${esc(d.subject || '')}" placeholder="例如：Sample Kit & Direct Pricing — {{company}}">
                </div>
              ` : `<input type="hidden" name="subject" value="${esc(ch === 'whatsapp' ? 'WhatsApp 话术' : 'LinkedIn 话术')}">`}
            ` : `
              <input type="hidden" name="name" value="${esc(d.name || '自定义话术模板')}">
              <input type="hidden" name="channel" value="${esc(ch)}">
              <input type="hidden" name="subject" value="${esc(d.subject || '')}">
            `}

            <!-- 中文校对（支持一键展开全幅编辑，修改中文自动同步下方英文） -->
            <section class="rf-tpl-zh-card ${zhExp ? 'is-expanded' : ''}" data-annotate="tpl-zh-proofread" data-annotate-label="模板中文校对主编辑区">
              <div class="rf-zh-proof-head">
                <div class="flex items-center gap-8 wrap">
                  <span class="rf-zh-badge">中文校对</span>
                  <span class="muted" style="font-size:11.5px">直接看或修改中文意思，下方英文模板自动对应</span>
                </div>
                <div class="flex items-center gap-6">
                  <span id="rf-tpl-zh-sync-tag" class="rf-sync-pill" style="font-size:11px">已同步英文</span>
                  <button type="button" class="rf-tpl-expand-btn" data-action="toggle-tpl-zh-expand">${zhExp ? '收起' : '展开编辑'}</button>
                </div>
              </div>
              <textarea id="rf-tpl-zh-body" class="rf-textarea" name="zhPreview" rows="${zhExp ? 10 : 5}" placeholder="点上方「AI 生成」自动出中英对照，或直接写中文想法，自动生成英文模板…">${esc(d.zhPreview || '')}</textarea>
              <div class="rf-var-bar">
                <button type="button" class="rf-var-btn" data-action="insert-tpl-var" data-target="zh" data-var="{{company}}">+ 企业名</button>
                <button type="button" class="rf-var-btn" data-action="insert-tpl-var" data-target="zh" data-var="{{name}}">+ 联系人</button>
                <button type="button" class="rf-var-btn" data-action="insert-tpl-var" data-target="zh" data-var="{{sender_company}}">+ 我方公司</button>
                <button type="button" class="rf-var-btn" data-action="insert-tpl-var" data-target="zh" data-var="{{sender_name}}">+ 发件人</button>
              </div>
            </section>

            <div class="rf-field">
              <div class="flex items-center justify-between wrap gap-6">
                <label class="rf-label" for="rf-tpl-body" style="margin:0;color:var(--rf-muted)">英文发送模板</label>
                ${(d.body || '').trim() ? `
                  <div class="flex items-center gap-6">
                    <button type="button" class="rf-lite-text-op" data-action="tpl-polish" data-mode="short">更简短</button>
                    <button type="button" class="rf-lite-text-op" data-action="tpl-polish" data-mode="alt">换个切入点</button>
                  </div>
                ` : ''}
              </div>
              <textarea id="rf-tpl-body" class="rf-textarea" name="body" rows="${zhExp ? 6 : 5}" placeholder="英文模板内容（由 AI 或上方中文自动生成，也可直接微调）…" required>${esc(d.body || '')}</textarea>
            </div>
          </form>
        </div>
      `;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">取消</button><button type="submit" form="${formId}" class="rf-btn rf-btn-dark rf-btn-pill">${isEdit ? '保存更改' : '保存模板'}</button>`;
    } else if (type === 'confirm-send') {
      title = '确认发送开发信';
      body = `<div class="rf-kv"><small>发件人</small><div class="mono">${esc(DATA.user.connectedEmail.address)}</div></div><div class="rf-kv"><small>收件人</small><div class="mono">buyers@beautyelement.com</div></div><div class="rf-kv"><small>主题</small><div>${esc(DATA.followup.singleDraft.subjectEn)}</div></div>`;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">取消</button><button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="do-send-single">确认发送</button>`;
    } else if (type === 'cancel') {
      title = '取消本次执行？';
      body = `<p style="margin:0;color:var(--rf-ink-2)">已保存的 <b>${proj().counts.all.toLocaleString()}</b> 家候选企业会完整保留在潜在客户中。</p>`;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">继续保留暂停</button><button type="button" class="rf-btn rf-btn-danger" data-action="do-cancel">确认取消</button>`;
    } else if (type === 'arch') {
      title = '归档项目';
      body = DATA.archivedProjects.length ? DATA.archivedProjects.map(x => `<div class="flex items-center justify-between" style="padding:10px 12px;background:#f8f7f3;border-radius:10px"><b>${esc(x.name)}</b><button type="button" class="rf-btn rf-btn-sm rf-btn-dark" data-action="restore-proj" data-id="${x.id}">恢复</button></div>`).join('') : '<span class="muted">暂无归档项目。</span>';
      foot = `<button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="close-modal">关闭</button>`;
    } else if (type === 'chphone') {
      title = '更换手机号';
      body = `<form id="rf-chp-form" class="flex-col gap-12"><div class="rf-field"><label class="rf-label">新手机号</label><input class="rf-input" name="phone" maxlength="11" required></div><div class="rf-field"><label class="rf-label">验证码</label><input class="rf-input" name="code" maxlength="6" required></div></form>`;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">取消</button><button type="submit" form="rf-chp-form" class="rf-btn rf-btn-dark rf-btn-pill">确认更换</button>`;
    } else if (type === 'del') {
      title = '注销账户';
      body = `<p style="margin:0;color:var(--rf-red)">注销后所有数据不可恢复，请输入 <b class="mono">DELETE</b> 确认。</p><input id="rf-del-in" class="rf-input" placeholder="输入 DELETE">`;
      foot = `<button type="button" class="rf-btn" data-action="close-modal">取消</button><button type="button" class="rf-btn rf-btn-danger" data-action="do-del">确认注销</button>`;
    }

    const zhModalExp = (type === 'new-tpl' || type === 'edit-tpl') && state.tplDraft?.zhExpanded;
    return `
      <div class="rf-modal-mask" data-backdrop="modal">
        <div class="rf-modal ${lg ? 'rf-modal-lg' : ''} ${zhModalExp ? 'rf-modal-zh-expanded' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
          <div class="rf-modal-head"><h3>${esc(title)}</h3><button type="button" class="rf-btn-ghost rf-btn-icon" data-action="close-modal">${ico('x')}</button></div>
          <div class="rf-modal-body">${body}</div>
          <div class="rf-modal-foot">${foot}</div>
        </div>
      </div>
    `;
  }

  function renderToasts() {
    let el = document.getElementById('rf-toasts');
    if (!el) { el = document.createElement('div'); el.id = 'rf-toasts'; el.className = 'rf-toasts'; document.body.appendChild(el); }
    el.innerHTML = state.toasts.map(t => `<div class="rf-toast"><span>${esc(t.msg)}</span>${t.actLabel ? `<button type="button" class="rf-toast-act" data-tid="${t.id}">${esc(t.actLabel)}</button>` : ''}</div>`).join('');
  }

  function render() {
    const app = document.getElementById('app');
    const act = document.activeElement;
    const fid = act?.id || null;
    const pos = act && typeof act.selectionStart === 'number' ? act.selectionStart : null;

    app.innerHTML = `
      ${state.isLoggedIn ? renderShell() : renderAuth()}
      ${renderDetailDrawer()}
      ${window.RF_WIDGETS.renderEmailOverlays(DATA, state, ico)}
      ${renderAnnDrawer()}
      ${renderProjectMenu()}
      ${renderModal()}
    `;
    if (fid) {
      const r = document.getElementById(fid);
      if (r) { r.focus(); if (pos !== null && r.setSelectionRange) try { r.setSelectionRange(pos, pos); } catch (_) {} }
    }
    renderToasts();
    if (annApi) annApi.refresh();
  }

  let annApi = null;
  let aiGenTimer = null;

  function triggerAiDraftAnim() {
    clearTimeout(aiGenTimer);
    state.aiMailGenerating = true;
    state.tplNudgeDismissed = false;
    state.savedRoundToTpl = null;
    render();
    aiGenTimer = setTimeout(() => {
      state.aiMailGenerating = false;
      render();
    }, 520);
  }

  function makeSignatureCardImage(em) {
    const c = document.createElement('canvas');
    c.width = 640; c.height = 176;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 640, 176);
    ctx.strokeStyle = '#e6e4de';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 638, 174);
    ctx.fillStyle = '#17231d';
    ctx.fillRect(28, 36, 68, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText((em.sigName || 'MC').slice(0, 2).toUpperCase(), 62, 71);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#171a1f';
    ctx.font = '700 22px sans-serif';
    ctx.fillText(em.sigName || 'Matthew Chen', 118, 56);
    ctx.fillStyle = '#5c626b';
    ctx.font = '400 16px sans-serif';
    ctx.fillText(`${em.sigTitle || 'Export Sales'} · ${em.sigCompany || 'LuxyHairExtension'}`, 118, 86);
    ctx.fillStyle = '#8a6128';
    ctx.font = '500 15px monospace';
    ctx.fillText(`${em.address || 'matthew@reachfox.ai'}  |  ${em.sigContact || 'www.luxyhairextension.com'}`, 118, 118);
    return c.toDataURL('image/png');
  }

  function buildAiTemplate(promptRaw, channel, tone, variant = 0) {
    const p = String(promptRaw || '').trim();
    const isFollow = /二次|跟进|未回|追问/.test(p);
    const isQuote = /报价|催反馈|价目|比价/.test(p);
    const isOld = /老客|复购|上新|回访|新款/.test(p);
    const isFair = /展会|广交会|拜访|见面/.test(p);

    const sceneLabel = isFollow ? '二次温和跟进'
      : isQuote ? '报价后催反馈'
      : isOld ? '老客上新复购'
      : isFair ? '展会后快速跟进'
      : (p ? p.slice(0, 12) : '首封寄样破冰');

    const name = `${sceneLabel} · ${tone || '专业简短'}`;
    const opener = tone === '轻松友好' ? 'Hi {{name}},' : 'Dear {{name}},';
    const alt = variant % 2 === 1;

    if (channel === 'whatsapp') {
      if (isFollow) {
        return {
          name, subject: 'WhatsApp 跟进',
          body: `Hi {{name}}, just checking in from {{sender_company}} — would it help if I sent our 2026 wholesale sheet + color ring photos for {{company}}? No rush at all!`,
          zhPreview: `你好 {{name}}，我是 {{sender_company}}，轻声跟进一下——需要我把 2026 批发价目表和色板实拍发您参考吗？不着急。`
        };
      }
      if (isQuote) {
        return {
          name, subject: 'WhatsApp 报价跟进',
          body: `Hi {{name}}, hope the quote for {{company}} looked clear. Happy to adjust trial MOQ (from 20 sets) or ship a sample pack first if helpful!`,
          zhPreview: `你好 {{name}}，希望之前发给 {{company}} 的报价清晰。如果需要，我们可以按 20 套小单试单或先寄样体验。`
        };
      }
      return {
        name, subject: 'WhatsApp 首聊',
        body: alt
          ? `Hi {{name}}, I'm {{sender_name}} at {{sender_company}} (direct Remy hair factory). Saw {{company}}'s salon range — can I text over a 30-sec quality video & wholesale tiers?`
          : `Hi {{name}}, this is {{sender_name}} from {{sender_company}}. We supply salon-grade 100% Remy extensions with 20-set trial MOQs — happy to share our color ring photos + wholesale sheet for {{company}}!`,
        zhPreview: alt
          ? `你好 {{name}}，我是源头工厂 {{sender_company}} 的 {{sender_name}}，看到 {{company}} 的产品线，方便发一段 30 秒工艺实拍和阶梯报价吗？`
          : `你好 {{name}}，我是 {{sender_company}} 的 {{sender_name}}，直供沙龙级 100% 真人发接发，支持 20 套试单，欢迎索取色板实拍和批发价目表。`
      };
    }

    if (channel === 'linkedin') {
      return {
        name, subject: 'LinkedIn 建联',
        body: isFollow
          ? `Hi {{name}}, thanks for connecting! Sharing a quick note from {{sender_company}} — happy to benchmark factory-direct pricing or send a Color Ring sample for {{company}} anytime.`
          : `Hi {{name}}, I lead B2B exports at {{sender_company}}. Impressed by {{company}}'s growth in beauty wholesale — would love to connect and share our 2026 direct factory specs.`,
        zhPreview: isFollow
          ? `你好 {{name}}，感谢通过好友！随时欢迎找 {{sender_company}} 比价或免费申领实体色板。`
          : `你好 {{name}}，我负责 {{sender_company}} 的海外 B2B 出口，很认可 {{company}} 在美发批发渠道的布局，希望能建立联系并分享 2026 工厂直供规格。`
      };
    }

    /* Email channel */
    if (isFollow) {
      return {
        name,
        subject: alt ? `Quick follow-up for {{company}} — sample kit` : `Re: Direct Supply & Sample Kit for {{company}}`,
        body: `${opener}\n\nJust floating my last note to the top of your inbox in case it got buried.\n\nIf {{company}} is reviewing backup factories this quarter, I'd be glad to send a complimentary Color Ring and 2026 wholesale tiers (20-set trial MOQ, 7-day dispatch).\n\nWorth a quick look?\n\nBest regards,\n{{sender_name}}\n{{sender_company}}`,
        zhPreview: `{{name}} 您好，\n\n担心上封邮件沉底，轻声跟进一下。\n\n如果 {{company}} 本季度正在物色备选工厂，很乐意为您寄出免费色板和 2026 批发阶梯价（支持 20 套小单试单、7 天快发），方便了解一下吗？`
      };
    }
    if (isQuote) {
      return {
        name,
        subject: `Following up on {{company}}'s wholesale quote — {{sender_company}}`,
        body: `${opener}\n\nChecking in to see if you had any questions on the wholesale price sheet I shared for {{company}}.\n\nIf target landed cost or initial quantity is the main factor, we can start with a 20-set trial batch or customize lengths/shades to match your current bestsellers.\n\nHappy to adjust based on your feedback.\n\nBest regards,\n{{sender_name}}\n{{sender_company}}`,
        zhPreview: `{{name}} 您好，\n\n跟进一下之前发给 {{company}} 的批发报价表，不知道您这边是否有任何疑问。\n\n如果成本或起订量是主要考量，我们可以先从 20 套试单开始，或按贵司主力长度和色号定向调整。欢迎随时反馈。`
      };
    }
    if (isOld) {
      return {
        name,
        subject: `2026 New Shades & Restock Availability — {{sender_company}}`,
        body: `${opener}\n\nHope business at {{company}} has been strong! We just released 6 new salon-matched balayage shades and upgraded our Genius Weft stock for 7-day dispatch.\n\nWould you like me to reserve a complimentary swatch pack with your next restock inquiry?\n\nBest regards,\n{{sender_name}}\n{{sender_company}}`,
        zhPreview: `{{name}} 您好，\n\n祝 {{company}} 生意兴隆！我们刚推出 6 个沙龙新色并备足无痕发帘现货，支持 7 天快发。\n\n需要为您预留一套免费新色色卡随下次补货参考吗？`
      };
    }
    if (isFair) {
      return {
        name,
        subject: `Great meeting you — {{sender_company}} sample kit for {{company}}`,
        body: `${opener}\n\nIt was great connecting at the trade show! As discussed, {{sender_company}} supplies 100% cuticle-aligned Remy extensions directly from our factory with 20-set trial MOQs.\n\nReply with your preferred shipping address and I'll dispatch the sample kit + full wholesale sheet right away.\n\nBest regards,\n{{sender_name}}\n{{sender_company}}`,
        zhPreview: `{{name}} 您好，\n\n很高兴在展会上交流！如约发上我们的工厂直供简介（100% 顺发毛鳞片，20 套起订）。\n\n直接回复收样地址即可为您寄出样品包与完整批发价目表。`
      };
    }

    const factoryPitch = tone === '工厂直供'
      ? `We manufacture 100% cuticle-aligned Remy wefts, invisible tape-ins, and K-tips directly in-house (32 matched shades, zero-shedding QC, 20-set trial MOQ, 7–15 day dispatch).`
      : alt
        ? `Rather than sending a long catalog, I'd love to send {{company}} a complimentary Color Ring so your team can compare hair thickness and shade consistency firsthand.`
        : `We are a direct factory supplying salon-grade 100% Remy human hair extensions with flexible 20-set trial MOQs and reliable 7-day fulfillment.`;

    return {
      name,
      subject: tone === '工厂直供'
        ? `Factory-Direct Remy Hair Supply for {{company}} — {{sender_company}}`
        : `Complimentary Color Ring & Wholesale Sheet — {{company}}`,
      body: `${opener}\n\nI'm {{sender_name}} from {{sender_company}}. ${factoryPitch}\n\nWould you be open to receiving a free sample kit and our 2026 wholesale price sheet?\n\nBest regards,\n{{sender_name}}\n{{sender_company}}`,
      zhPreview: `{{name}} 您好，\n\n我是 {{sender_company}} 的 {{sender_name}}。${tone === '工厂直供' ? '我们自建工厂直供 32 色 100% 顺发毛鳞片发帘、无痕胶片与 K-tip，20 套试单、7–15 天交付。' : alt ? '相比发冗长的产品目录，我们更希望直接寄一套免费实体色板给 {{company}} 亲自对比发质与色差。' : '我们是沙龙级 100% 真人发接发源头工厂，支持 20 套灵活试单与 7 天稳定发货。'}\n\n方便为您寄出免费样品包与 2026 批发价目表吗？`
    };
  }

  function runTplAiGen(nextVariant) {
    if (!state.tplDraft) return;
    state.tplDraft.generating = true;
    render();
    setTimeout(() => {
      if (!state.tplDraft) return;
      const d = state.tplDraft;
      if (typeof nextVariant === 'number') d.variant = nextVariant;
      const res = buildAiTemplate(d.prompt, d.channel || 'email', d.tone || '专业简短', d.variant || 0);
      if (!d.name || d._aiNamed) { d.name = res.name; d._aiNamed = true; }
      d.subject = res.subject;
      d.body = res.body;
      d.zhPreview = res.zhPreview;
      d.generating = false;
      render();
      toast('AI 已生成话术模板，可直接微调保存');
    }, 340);
  }

  function tick(key) {
    state[key] = 60; render();
    const tm = setInterval(() => { state[key]--; if (state[key] <= 0) { state[key] = 0; clearInterval(tm); } render(); }, 1000);
  }

  function dlCsv(name, rowsData) {
    try {
      const rows = [['Company', 'Country', 'Address', 'HS', 'Trades', 'Suppliers', 'LastTrade']];
      rowsData.forEach(l => rows.push([l.name, l.country, l.address, l.hsCode, l.trades, l.suppliers, l.lastTrade]));
      const blob = new Blob(['\uFEFF' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const u = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(u);
    } catch (_) {}
  }

  function refineBatch(cmd) {
    const b = DATA.followup.batch;
    b.chat.push({ role: 'user', text: cmd });
    b.sampleBody = cmd.includes('简短')
      ? 'Hi {{company_name}} team,\n\nWe manufacture 100% Remy hair extensions (wefts, tape-ins, clip-ins) with 20-set trial MOQ and 7-day lead time.\n\nOpen to a complimentary Color Ring sample and wholesale price sheet?'
      : cmd.includes('目录')
        ? 'Hello {{company_name}} team,\n\nSaw your recent US hair extension imports. As a direct factory we support low-MOQ trial runs with strict multi-batch shade consistency.\n\nHappy to quote your top lengths directly.'
        : 'Hello {{company_name}} team,\n\nWe supply 100% Remy double-drawn wefts, invisible tape-ins, and K-tips (14"–26", 32 salon shades, zero shedding), starting at 20 sets with 7–15 day dispatch.';
    b.chat.push({ role: 'agent', text: `已按「${cmd}」更新左侧样稿。` });
    render();
    toast('批量样稿已更新');
  }

  /* ---------- Global Event Delegation ---------- */
  document.addEventListener('click', (e) => {
    if (e.target?.dataset?.backdrop) {
      const b = e.target.dataset.backdrop;
      if (b === 'detail') state.detailLeadId = null;
      if (b === 'mail-overlay') { state.mailOverlay = null; state.editingRecId = null; }
      if (b === 'ann') state.annOpen = false;
      if (b === 'modal') state.modal = null;
      render(); return;
    }
    const tb = e.target.closest('[data-tid]');
    if (tb) {
      const t = state.toasts.find(x => x.id === tb.dataset.tid);
      if (t?.onAct) t.onAct();
      state.toasts = state.toasts.filter(x => x.id !== tb.dataset.tid);
      renderToasts(); return;
    }
    if (state.projectMenu && !e.target.closest('.rf-menu') && !e.target.closest('[data-action="open-proj-menu"]')) { state.projectMenu = null; render(); }
    if (state.accountOpen && !e.target.closest('.rf-account-pop') && !e.target.closest('[data-action="toggle-account"]')) { state.accountOpen = false; render(); }

    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const a = btn.dataset.action;
    switch (a) {
      case 'toggle-lang': state.authLang = state.authLang === 'zh' ? 'en' : 'zh'; render(); break;
      case 'auth-tab': state.authTab = btn.dataset.tab; state.auth.errors = {}; render(); break;
      case 'auth-page': state.authPage = btn.dataset.page; state.auth.errors = {}; render(); break;
      case 'toggle-pw': state.auth.showPw = !state.auth.showPw; render(); break;
      case 'toggle-signup-pw': state.auth.signupShowPw = !state.auth.signupShowPw; render(); break;
      case 'send-otp': {
        const ph = (btn.dataset.target === 'signup' ? state.auth.signupPhone : state.auth.phone).trim();
        if (!/^\d{11}$/.test(ph)) { toast('请输入有效 11 位手机号'); return; }
        tick('otpCountdown'); toast('验证码已发送（演示码：123456）'); break;
      }
      case 'demo-enter': state.isLoggedIn = true; state.activeView = 'agent-acquire'; render(); break;
      case 'logout': state.accountOpen = false; state.isLoggedIn = false; state.authPage = 'login'; render(); break;
      case 'open-forgot': state.modal = { type: 'forgot', p: { tab: 'email', sent: false } }; render(); break;
      case 'ftab': state.modal.p.tab = btn.dataset.tab; render(); break;
      case 'open-legal': state.modal = { type: 'legal', p: { doc: btn.dataset.doc } }; render(); break;
      case 'close-modal': state.modal = null; render(); break;

      case 'toggle-rail': {
        const sh = document.querySelector('.rf-shell');
        if (window.innerWidth <= 960) {
          state.mobileOpen = !state.mobileOpen;
          if (sh) sh.classList.toggle('mobile-open', state.mobileOpen);
          else render();
        } else {
          state.railCollapsed = !state.railCollapsed;
          if (sh) {
            sh.classList.toggle('rail-collapsed', state.railCollapsed);
            const tb = document.getElementById('rf-topbar-rail-btn');
            if (tb) {
              tb.innerHTML = state.railCollapsed ? PANEL_OPEN_LEFT : ico('menu');
              tb.setAttribute('aria-label', state.railCollapsed ? '展开左侧边栏' : '切换侧边栏');
              tb.setAttribute('title', state.railCollapsed ? '展开侧边栏' : '收起侧边栏');
            }
          } else render();
        }
        break;
      }
      case 'toggle-ctx': {
        state.ctxOpen = !state.ctxOpen;
        const ws = document.querySelector('.rf-workspace');
        const edge = document.querySelector('.rf-edge-toggle');
        if (ws) {
          ws.classList.toggle('ctx-open', state.ctxOpen);
          if (edge) {
            edge.classList.toggle('hidden-in-open', state.ctxOpen);
            if (state.ctxOpen) { edge.setAttribute('tabindex', '-1'); edge.setAttribute('aria-hidden', 'true'); }
            else { edge.removeAttribute('tabindex'); edge.removeAttribute('aria-hidden'); }
          }
        } else render();
        break;
      }
      case 'toggle-ann': state.annOpen = !state.annOpen; render(); break;
      case 'close-ann': state.annOpen = false; render(); break;
      case 'ann-read-all': DATA.announcements.forEach(x => x.read = true); render(); toast('全部公告已标为已读'); break;
      case 'toggle-account': state.accountOpen = !state.accountOpen; render(); break;
      case 'nav': state.activeView = btn.dataset.view; state.accountOpen = false; state.mobileOpen = false; render(); break;
      case 'toggle-fu-nav': if (state.activeView !== 'followup') { state.activeView = 'followup'; state.followupOpen = true; state.mobileOpen = false; } else state.followupOpen = !state.followupOpen; render(); break;
      case 'nav-fu': state.activeView = 'followup'; state.followupChannel = btn.dataset.ch; state.followupOpen = true; state.mobileOpen = false; render(); break;

      case 'select-proj': state.activeProjectId = btn.dataset.id; state.selectedIds.clear(); state.chatSeg = 'all'; state.prospectsSeg = 'all'; state.mobileOpen = false; if (proj().status === 'empty' && ['prospects', 'followup'].includes(state.activeView)) state.activeView = 'agent-acquire'; render(); break;
      case 'open-new-proj': state.modal = { type: 'new-proj', p: {} }; render(); break;
      case 'open-proj-menu': { const r = btn.getBoundingClientRect(); state.projectMenu = { id: btn.dataset.id, x: r.right + 6, y: r.top }; render(); break; }
      case 'open-ren': state.projectMenu = null; state.modal = { type: 'ren', p: { id: btn.dataset.id } }; render(); break;
      case 'arch-proj': {
        state.projectMenu = null;
        if (DATA.projects.length <= 1) { toast('请至少保留一个活跃项目'); render(); return; }
        const i = DATA.projects.findIndex(x => x.id === btn.dataset.id);
        if (i >= 0) { const [rm] = DATA.projects.splice(i, 1); DATA.archivedProjects.unshift(rm); if (state.activeProjectId === rm.id) state.activeProjectId = DATA.projects[0].id; render(); toast(`已归档「${rm.name}」`); }
        break;
      }
      case 'del-proj': {
        state.projectMenu = null;
        if (DATA.projects.length <= 1) { toast('请至少保留一个活跃项目'); render(); return; }
        const i = DATA.projects.findIndex(x => x.id === btn.dataset.id);
        if (i >= 0) { const [rm] = DATA.projects.splice(i, 1); if (state.activeProjectId === rm.id) state.activeProjectId = DATA.projects[0].id; render(); toast(`已删除「${rm.name}」`); }
        break;
      }
      case 'restore-proj': {
        const i = DATA.archivedProjects.findIndex(x => x.id === btn.dataset.id);
        if (i >= 0) { const [it] = DATA.archivedProjects.splice(i, 1); DATA.projects.push(it); state.activeProjectId = it.id; state.modal = null; render(); toast(`已恢复「${it.name}」`); }
        break;
      }

      case 'toggle-run': {
        const p = proj();
        if (p.status === 'paused') { p.status = 'running'; p.counts.all += 14; toast('已恢复后台采集'); }
        else { p.status = 'paused'; toast('已暂停任务，成果已保留'); }
        render(); break;
      }
      case 'open-cancel': state.modal = { type: 'cancel', p: {} }; render(); break;
      case 'do-cancel': proj().status = 'completed'; state.modal = null; render(); toast('已结束本轮执行'); break;
      case 'set-chat-seg': state.chatSeg = btn.dataset.seg; render(); break;
      case 'toggle-params': state.paramsOpen = !state.paramsOpen; render(); break;
      case 'jump-prospects': state.prospectsSeg = btn.dataset.seg; state.activeView = 'prospects'; render(); break;
      case 'prefill': state.composerText = btn.dataset.text; render(); document.getElementById('rf-acquire-input')?.focus(); break;
      case 'sim-attach': state.composerText = (state.composerText ? state.composerText + '\n' : '') + '[附件：2026_产品手册.pdf] 请结合手册筛选采购商。'; render(); toast('已添加产品手册附件'); break;
      case 'advisor-to-acquire': state.activeView = 'agent-acquire'; state.composerText = '按顾问建议，筛选加州/佛州/纽约州、现有供应商 ≤ 3 家且近 90 天有提单的美妆批发商。'; render(); break;

      case 'set-pseg': state.prospectsSeg = btn.dataset.seg; state.prospectsPage = 1; state.selectedIds.clear(); render(); break;
      case 'toggle-pchannel': {
        const val = btn.dataset.val;
        if (val === 'all') {
          state.prospectsChannels = [];
        } else {
          const cur = Array.isArray(state.prospectsChannels) ? [...state.prospectsChannels] : [];
          const idx = cur.indexOf(val);
          if (idx >= 0) cur.splice(idx, 1);
          else cur.push(val);
          state.prospectsChannels = cur;
        }
        state.prospectsPage = 1; state.selectedIds.clear(); render(); break;
      }
      case 'set-preach': state.prospectsReachStatus = btn.dataset.val || 'all'; state.prospectsPage = 1; state.selectedIds.clear(); render(); break;
      case 'page-prev': if (state.prospectsPage > 1) { state.prospectsPage--; render(); } break;
      case 'page-next': state.prospectsPage++; render(); break;
      case 'open-retained-history': state.modal = { type: 'retained-history', p: {} }; render(); break;
      case 'focus-psearch': document.getElementById('rf-psearch')?.focus(); break;
      case 'reset-pfilters': state.prospectsSearch = ''; state.prospectsTime = 'all'; state.prospectsFreq = 'all'; state.prospectsSup = 'all'; state.prospectsSeg = 'all'; state.prospectsChannels = []; state.prospectsReachStatus = 'all'; render(); break;
      case 'toggle-pmode': state.prospectsViewMode = state.prospectsViewMode === 'cards' ? 'table' : 'cards'; render(); break;
      case 'trans-lead': if (state.translatedIds.has(btn.dataset.id)) state.translatedIds.delete(btn.dataset.id); else state.translatedIds.add(btn.dataset.id); render(); break;
      case 'exclude-lead': {
        const l = leadsOf().find(x => x.id === btn.dataset.id);
        if (l) {
          if (l.segments.includes('excluded')) { l.segments = ['all', 'recent']; l.priority = 'exact'; l.priorityLabel = '优先线索'; toast(`已恢复 ${l.name}`); }
          else { l.segments = ['excluded']; l.priority = 'excluded'; l.priorityLabel = '已排除'; state.selectedIds.delete(l.id); toast(`已排除 ${l.name}`, '撤销', () => { l.segments = ['all', 'recent']; l.priority = 'exact'; l.priorityLabel = '优先线索'; render(); }); }
          render();
        }
        break;
      }
      case 'open-detail': state.detailLeadId = btn.dataset.id; state.detailTab = btn.dataset.tab || 'overview'; render(); break;
      case 'close-detail': state.detailLeadId = null; render(); break;
      case 'set-dtab': state.detailTab = btn.dataset.tab; render(); break;
      case 'trans-detail': state.detailTranslated = !state.detailTranslated; render(); break;
      case 'refresh-detail': toast('已刷新企业最新提单与工商资料'); break;
      case 'set-metric': state.detailMetric = btn.dataset.m; render(); break;
      case 'set-rel': state.detailRelMode = btn.dataset.mode; render(); break;
      case 'add-rel': {
        const l = Object.values(DATA.leadsByProject).flat().find(x => x.id === btn.dataset.id);
        const b = l?.relations.tier2Buyers[Number(btn.dataset.idx)];
        if (b && !b.added) { b.added = true; proj().counts.all++; render(); toast(`已将 ${b.name} 加入潜在客户`); }
        break;
      }
      case 'verify-wa': {
        const l = Object.values(DATA.leadsByProject).flat().find(x => x.id === btn.dataset.id);
        const ph = l?.phones[Number(btn.dataset.idx)];
        if (ph) { ph.waStatus = '已核验'; DATA.user.bonusQuotaLeft = Math.max(0, DATA.user.bonusQuotaLeft - 30); render(); toast('WhatsApp 核验通过（扣除 30 赠送额度）'); }
        break;
      }
      case 'one-click-fu': {
        const l = Object.values(DATA.leadsByProject).flat().find(x => x.id === btn.dataset.id);
        DATA.followup.activeLeadId = btn.dataset.id;
        if (l) {
          const rid = `round-lead-${l.id}`;
          let existing = DATA.followup.rounds.find(r => r.id === rid);
          if (!existing) {
            const now = new Date();
            const stamp = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
            const email = l.people?.[0]?.email || l.webEmails?.[0]?.email || '';
            const contact = l.people?.[0]?.name || 'Procurement Team';
            const catRaw = String(l.hitCategory || '');
            const catEn = /假发|接发|美发/.test(catRaw) ? 'hair extensions & wigs'
              : /农机|拖拉机/.test(catRaw) ? 'agricultural machinery'
              : /医美|美容仪/.test(catRaw) ? 'medical aesthetic devices'
              : 'your core product lines';
            existing = {
              id: rid,
              label: `${stamp} · 1 家 (${l.name.slice(0, 16)})`,
              createdAt: stamp,
              totalCount: 1,
              checkedCount: 1,
              pendingVerifyCount: email ? 0 : 1,
              status: 'ready',
              statusTitle: '草稿已备好，可以核对每位收件人的邮件。',
              lang: '英语 · English',
              subjectZh: `关于 ${l.name} 与 {{sender_company}} 的产品直供合作`,
              bodyZh: `尊敬的 {{company}} {{name}} 您好，\n\n我是 {{sender_company}} 的 {{sender_name}}。了解到贵司近期在 ${l.hitCategory} 品类保持活跃采购，特来引荐我方源头工厂，支持 20 套小单试单与快速交付。\n\n如方便，我们可直接为您寄出实体色板与 B2B 批发价目表供参考。`,
              subjectEn: 'Direct Supply Partnership for {{company}} — from {{sender_company}}',
              bodyEn: `Dear {{name}},\n\nI'm {{sender_name}} from {{sender_company}}. We noticed {{company}}'s active sourcing in ${catEn} and would love to introduce our factory as a reliable direct supplier.\n\nWe support consistent batch quality, 20-set flexible trial MOQs, and 7–15 day dispatch. Would you be open to receiving our sample kit and wholesale sheet?\n\nBest regards,\n{{sender_name}}\n{{sender_company}}`,
              chat: [],
              recipients: [{ id: `rec-${l.id}`, company: l.name, contact, email, status: email ? 'selected' : 'pending', note: l.people?.[0]?.title || '企业公开邮箱' }],
              extraSendableOffset: 0
            };
            DATA.followup.rounds.unshift(existing);
          }
          DATA.followup.activeRoundId = existing.id;
        }
        state.detailLeadId = null; state.activeView = 'followup'; state.followupChannel = 'email'; state.followupEmailTab = 'outreach'; state.mailOverlay = null;
        if (DATA.user.connectedEmail.connected && DATA.user.connectedEmail.signatureReady) {
          triggerAiDraftAnim();
        } else {
          render();
        }
        break;
      }
      case 'quick-wa': DATA.followup.activeLeadId = btn.dataset.id; state.detailLeadId = null; state.activeView = 'followup'; state.followupChannel = 'whatsapp'; render(); break;
      case 'bulk-followup': {
        const chosen = leadsOf().filter(l => state.selectedIds.has(l.id) && !l.segments.includes('excluded'));
        if (!chosen.length) { toast('请先勾选需要触达的候选企业'); return; }
        const now = new Date();
        const stamp = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
        const rid = 'round-bulk-' + Date.now();
        const recs = chosen.map((l, idx) => {
          const email = l.people?.[0]?.email || l.webEmails?.[0]?.email || '';
          return { id: `b-${idx}-${l.id}`, company: l.name, contact: l.people?.[0]?.name || 'Buying Team', email, status: email ? 'selected' : 'pending', note: l.people?.[0]?.title || '官网核验邮箱' };
        });
        DATA.followup.rounds.unshift({
          id: rid,
          label: `${stamp} · ${chosen.length} 家企业`,
          createdAt: stamp,
          totalCount: chosen.length,
          checkedCount: chosen.length,
          pendingVerifyCount: recs.filter(r => !r.email).length,
          status: 'ready',
          statusTitle: '草稿已备好，可以核对每位收件人的邮件。',
          lang: '英语 · English',
          subjectZh: '关于 {{company}} 与 {{sender_company}} 的产品直供合作',
          bodyZh: '尊敬的 {{company}} {{name}} 您好，\n\n我是 {{sender_company}} 的 {{sender_name}}，专注沙龙级 100% 真人发接发源头直供，支持 20 套小单试单与 7–15 天交付。\n\n欢迎回复索取免费实体色板与 B2B 阶梯报价表。',
          subjectEn: 'Hair Extension Supply Partnership for {{company}} — from {{sender_company}}',
          bodyEn: 'Dear {{name}},\n\nI\'m {{sender_name}} from {{sender_company}}. We are a direct factory supplying 100% Remy human hair wefts, tape-ins, K-tips, and clip-ins to US beauty wholesalers.\n\nWould you be open to receiving our physical Color Ring sample kit and wholesale sheet?\n\nBest regards,\n{{sender_name}}\n{{sender_company}}',
          chat: [],
          recipients: recs,
          extraSendableOffset: 0
        });
        DATA.followup.activeRoundId = rid;
        state.selectedIds.clear(); state.activeView = 'followup'; state.followupChannel = 'email'; state.followupEmailTab = 'outreach'; state.mailOverlay = null;
        if (DATA.user.connectedEmail.connected && DATA.user.connectedEmail.signatureReady) {
          triggerAiDraftAnim();
          toast(`已为 ${chosen.length} 家企业生成草稿`);
        } else {
          render();
          toast(`已选中 ${chosen.length} 家企业，先完成发件邮箱设置`);
        }
        break;
      }

      /* First-touch onboarding: Bind Email -> Design Signature -> AI Draft */
      case 'set-onboard-bind': state.onboardBindTab = btn.dataset.val; render(); break;
      case 'onboard-quick-bind': {
        const em = DATA.user.connectedEmail;
        em.connected = true;
        em.provider = btn.dataset.prov || 'Zoho Mail';
        em.address = btn.dataset.addr || 'matthew@reachfox.ai';
        em.lastSync = '刚刚已连接';
        em.signatureReady = false;
        render();
        toast(`已连接 ${em.address}，接下来设计发信签名`);
        break;
      }
      case 'onboard-back-bind':
        DATA.user.connectedEmail.connected = false;
        DATA.user.connectedEmail.signatureReady = false;
        state.activeView = 'followup'; state.followupChannel = 'email'; state.followupEmailTab = 'outreach';
        render();
        break;
      case 'set-sig-mode':
        DATA.user.connectedEmail.signatureMode = btn.dataset.val;
        render();
        break;
      case 'clear-sig-img':
        DATA.user.connectedEmail.sigImage = '';
        render();
        toast('已移除签名图片');
        break;
      case 'onboard-finish-sig': {
        const em = DATA.user.connectedEmail;
        em.signatureReady = true;
        if (!btn.dataset.skip) {
          if (em.sigName?.trim()) DATA.followup.senderName = em.sigName.trim();
          if (em.sigCompany?.trim()) DATA.followup.senderCompany = em.sigCompany.trim();
          em.signature = `${em.sigName || 'Matthew Chen'} · ${em.sigTitle || 'Export Sales'}\n${em.sigCompany || 'LuxyHairExtension'}\n${em.address} · ${em.sigContact || ''}`;
        } else if (!DATA.followup.senderName) {
          DATA.followup.senderName = em.sigName || 'Matthew Chen';
        }
        state.activeView = 'followup'; state.followupChannel = 'email'; state.followupEmailTab = 'outreach';
        triggerAiDraftAnim();
        toast('签名已就绪，AI 正在为你生成开发信');
        break;
      }
      case 'open-step-sig':
        DATA.user.connectedEmail.connected = true;
        DATA.user.connectedEmail.signatureReady = false;
        state.activeView = 'followup'; state.followupChannel = 'email'; state.followupEmailTab = 'outreach';
        render();
        break;
      case 'reset-first-touch':
        DATA.user.connectedEmail.connected = false;
        DATA.user.connectedEmail.signatureReady = false;
        DATA.user.connectedEmail.address = '';
        state.followupEmailTab = 'outreach';
        state.tplNudgeDismissed = false;
        state.savedRoundToTpl = null;
        render();
        toast('已重置为首次触达状态（绑定邮箱 → 设计签名 → AI 写邮件）');
        break;
      case 'ai-regen-draft':
        triggerAiDraftAnim();
        break;
      case 'toggle-mail-zh':
        state.mailShowZh = !state.mailShowZh;
        render();
        break;
      case 'save-draft-to-tpl': {
        const round = window.RF_WIDGETS.getActiveRound(DATA);
        if (round) {
          const targetName = round.recipients?.[0]?.company ? `${round.recipients[0].company.slice(0, 14)} · 开发信` : 'AI 生成开发信';
          DATA.followup.templates.unshift({
            id: 'tpl-' + Date.now(),
            channel: 'email',
            name: targetName,
            lang: 'EN',
            updated: '刚刚',
            subject: round.subjectEn,
            body: round.bodyEn,
            zhPreview: round.bodyZh || ''
          });
          state.savedRoundToTpl = round.id;
          render();
          toast('已存入「模板」');
        }
        break;
      }
      case 'dismiss-tpl-nudge':
        state.tplNudgeDismissed = true;
        render();
        break;
      case 'del-tpl':
        DATA.followup.templates = DATA.followup.templates.filter(t => t.id !== btn.dataset.id);
        render();
        toast('已删除模板');
        break;
      case 'open-exports': state.modal = { type: 'exports', p: {} }; render(); break;
      case 'export-csv': {
        const nm = `${btn.dataset.scope.replace(/\s+/g, '_')}.csv`;
        DATA.exportRecords.unshift({ id: 'e' + Date.now(), name: nm, scope: btn.dataset.scope, createdAt: '刚刚', status: '已完成' });
        dlCsv(nm, filteredLeads()); toast(`已导出 ${nm}`); break;
      }
      case 'dl-csv': dlCsv(btn.dataset.name, leadsOf()); toast(`正在下载 ${btn.dataset.name}`); break;
      case 'copy': navigator.clipboard?.writeText(btn.dataset.text).catch(() => {}); toast('已复制到剪贴板'); break;

      case 'set-futab': state.followupEmailTab = btn.dataset.tab; render(); break;
      case 'open-recs': state.mailOverlay = 'recipients'; state.recPage = 1; state.editingRecId = null; render(); break;
      case 'open-edit-draft': state.mailOverlay = 'edit-draft'; state.editDraftEnOpen = false; state.editDraftEnManual = false; render(); break;
      case 'open-preview-mail': state.mailOverlay = 'preview-mail'; state.previewRecIdx = 0; render(); break;
      case 'close-mail-overlay': state.mailOverlay = null; state.editingRecId = null; render(); break;
      case 'refresh-round': toast('已刷新当前轮次地址核对与草稿状态'); break;
      case 'refresh-inbox': toast('已同步发件邮箱最新回信与投递记录'); break;
      case 'go-sent-log': state.followupEmailTab = 'inbox'; state.inboxTab = 'sent'; state.selectedMailId = DATA.followup.sent[0]?.id; render(); break;
      case 'toggle-en-fine': state.editDraftEnOpen = !state.editDraftEnOpen; render(); break;
      case 'insert-var': {
        const round = window.RF_WIDGETS.getActiveRound(DATA);
        const token = btn.dataset.var || '';
        const ta = document.getElementById('rf-ed-body-zh');
        if (round && ta) {
          const s = ta.selectionStart ?? ta.value.length;
          const end = ta.selectionEnd ?? ta.value.length;
          const nextVal = ta.value.slice(0, s) + token + ta.value.slice(end);
          round.bodyZh = nextVal;
          const synced = window.RF_WIDGETS.syncZhToEnDraft(round.subjectZh, round.bodyZh);
          round.subjectEn = synced.subjectEn;
          round.bodyEn = synced.bodyEn;
          state.editDraftEnManual = false;
          render();
          const newTa = document.getElementById('rf-ed-body-zh');
          if (newTa) { newTa.focus(); try { newTa.setSelectionRange(s + token.length, s + token.length); } catch (_) {} }
          toast(`已插入变量 ${token} 并同步原文`);
        }
        break;
      }
      case 'save-draft': {
        const round = window.RF_WIDGETS.getActiveRound(DATA);
        const subZh = document.getElementById('rf-ed-sub-zh')?.value;
        const bodyZh = document.getElementById('rf-ed-body-zh')?.value;
        const subEnEl = document.getElementById('rf-ed-sub-en');
        const bodyEnEl = document.getElementById('rf-ed-body-en');
        if (round) {
          if (typeof subZh === 'string') round.subjectZh = subZh;
          if (typeof bodyZh === 'string') round.bodyZh = bodyZh;
          if (state.editDraftEnManual && subEnEl && bodyEnEl) {
            round.subjectEn = subEnEl.value;
            round.bodyEn = bodyEnEl.value;
          } else {
            const synced = window.RF_WIDGETS.syncZhToEnDraft(round.subjectZh, round.bodyZh);
            round.subjectEn = synced.subjectEn;
            round.bodyEn = synced.bodyEn;
          }
        }
        state.mailOverlay = null; render(); toast('中文草稿已保存，英文原文已同步'); break;
      }
      case 'mail-quick': {
        if (window.RF_WIDGETS.applyMailQuickRefinement(DATA, btn.dataset.cmd)) {
          state.tplNudgeDismissed = false;
          state.savedRoundToTpl = null;
          render(); toast(`已按「${btn.dataset.cmd}」更新`);
        }
        break;
      }
      case 'preview-next': state.previewRecIdx = (state.previewRecIdx || 0) + 1; render(); break;
      case 'create-send-task': {
        const round = window.RF_WIDGETS.getActiveRound(DATA);
        if (!round) break;
        const missing = window.RF_WIDGETS.getMissingVars(round, DATA);
        if (missing.length > 0) { toast(`请先填写：${missing.map(v => v.label).join('、')}`); return; }
        const cnt = window.RF_WIDGETS.countSendable(round);
        if (cnt === 0) { toast('暂无可发送收件人'); return; }
        round.status = 'created';
        round.statusTitle = '发送任务已建立';
        if (!round.label.includes('已创建任务')) round.label = `${round.label} · 已创建任务`;
        DATA.followup.sent.unshift({
          id: 's' + Date.now(),
          to: `${cnt} 位收件人`,
          company: `批量发送任务（${cnt} 封）`,
          subject: round.subjectEn,
          time: '刚刚',
          status: '已排入队列',
          body: round.bodyEn
        });
        const allLeads = Object.values(DATA.leadsByProject).flat();
        (round.recipients || []).filter(r => r.status === 'selected' && r.email).forEach(r => {
          const hit = allLeads.find(l => l.name === r.company);
          if (hit) {
            if (!Array.isArray(hit.outreachChannels)) hit.outreachChannels = [];
            if (!hit.outreachChannels.includes('email')) hit.outreachChannels.push('email');
          }
        });
        state.mailOverlay = null;
        render();
        toast(`已创建 ${cnt} 封发送任务（原型演示，未真实外发）`);
        break;
      }
      case 'toggle-rec-edit': state.editingRecId = state.editingRecId === btn.dataset.rid ? null : btn.dataset.rid; render(); break;
      case 'disable-rec': {
        const round = window.RF_WIDGETS.getActiveRound(DATA);
        const rec = round?.recipients?.find(r => r.id === btn.dataset.rid);
        if (rec) { rec.status = 'pending'; state.editingRecId = null; render(); toast(`已将 ${rec.company} 设为暂不发送`); }
        break;
      }
      case 'rec-prev': if (state.recPage > 1) { state.recPage--; render(); } break;
      case 'rec-next': state.recPage++; render(); break;
      case 'open-sig': state.modal = { type: 'sig', p: {} }; render(); break;
      case 'open-conn': state.modal = { type: 'conn', p: {} }; render(); break;
      case 'open-new-tpl':
        state.tplDraft = { prompt: '', tone: '专业简短', name: '', channel: state.templateFilter !== 'all' ? state.templateFilter : 'email', subject: '', body: '', zhPreview: '', showZh: true, generating: false, variant: 0, _aiNamed: true };
        state.modal = { type: 'new-tpl', p: {} };
        render();
        break;
      case 'open-edit-tpl': {
        const tpl = DATA.followup.templates.find(x => x.id === btn.dataset.id);
        state.tplDraft = { prompt: '', tone: '专业简短', name: tpl?.name || '', channel: tpl?.channel || 'email', subject: tpl?.subject || '', body: tpl?.body || '', zhPreview: tpl?.zhPreview || '', showZh: true, generating: false, variant: 0, _aiNamed: false };
        state.modal = { type: 'edit-tpl', p: { id: btn.dataset.id } };
        render();
        break;
      }
      case 'set-tpl-tone':
        if (state.tplDraft) {
          state.tplDraft.tone = btn.dataset.val;
          if (state.tplDraft.body.trim()) runTplAiGen(state.tplDraft.variant || 0);
          else render();
        }
        break;
      case 'tpl-scene-gen':
        if (state.tplDraft) {
          state.tplDraft.prompt = btn.dataset.scene || '';
          state.tplDraft._aiNamed = true;
          runTplAiGen(0);
        }
        break;
      case 'ai-gen-tpl':
        runTplAiGen((state.tplDraft?.variant || 0));
        break;
      case 'tpl-polish':
        if (state.tplDraft) {
          if (btn.dataset.mode === 'short') {
            const ch = state.tplDraft.channel || 'email';
            state.tplDraft.body = ch === 'email'
              ? 'Hi {{name}},\n\nI\'m {{sender_name}} at {{sender_company}}. We supply 100% Remy extensions with 20-set trial MOQs and 7-day dispatch.\n\nOpen to a free Color Ring sample & 2026 wholesale sheet?\n\nBest,\n{{sender_name}}'
              : 'Hi {{name}}, {{sender_name}} from {{sender_company}} — direct Remy hair factory (20-set MOQ, 7-day ship). Happy to share color ring photos & wholesale sheet!';
            state.tplDraft.zhPreview = '精简版：直奔核心卖点（20 套试单 + 7 天快发），3 句话邀约免费色板与 2026 批发价目表。';
            render();
            toast('AI 已压缩为更精简版本');
          } else {
            runTplAiGen((state.tplDraft.variant || 0) + 1);
          }
        }
        break;
      case 'toggle-tpl-zh':
        if (state.tplDraft) { state.tplDraft.showZh = !state.tplDraft.showZh; render(); }
        break;
      case 'toggle-tpl-zh-expand':
        if (state.tplDraft) {
          state.tplDraft.zhExpanded = !state.tplDraft.zhExpanded;
          render();
          if (state.tplDraft.zhExpanded) {
            setTimeout(() => document.getElementById('rf-tpl-zh-body')?.focus(), 0);
          }
        }
        break;
      case 'insert-tpl-var': {
        const isZhTarget = btn.dataset.target === 'zh';
        const targetId = isZhTarget ? 'rf-tpl-zh-body' : 'rf-tpl-body';
        const ta = document.getElementById(targetId);
        const token = btn.dataset.var || '';
        if (ta && state.tplDraft) {
          const s = ta.selectionStart ?? ta.value.length;
          const end = ta.selectionEnd ?? ta.value.length;
          const nextVal = ta.value.slice(0, s) + token + ta.value.slice(end);
          if (isZhTarget) {
            state.tplDraft.zhPreview = nextVal;
            const synced = window.RF_WIDGETS.syncZhToEnDraft(state.tplDraft.name || '', nextVal);
            state.tplDraft.body = synced.bodyEn;
          } else {
            state.tplDraft.body = nextVal;
          }
          render();
          const newTa = document.getElementById(targetId);
          if (newTa) { newTa.focus(); try { newTa.setSelectionRange(s + token.length, s + token.length); } catch (_) {} }
        }
        break;
      }
      case 'set-itab': state.inboxTab = btn.dataset.tab; state.selectedMailId = (state.inboxTab === 'inbox' ? DATA.followup.inbox[0] : DATA.followup.sent[0])?.id; render(); break;
      case 'sel-mail': {
        state.selectedMailId = btn.dataset.id;
        const inboxItem = (DATA.followup.inbox || []).find(x => x.id === btn.dataset.id);
        if (inboxItem) inboxItem.unread = false;
        render(); break;
      }
      case 'set-tfilter': state.templateFilter = btn.dataset.ch; render(); break;
      case 'use-tpl-wa': {
        const t = DATA.followup.templates.find(x => x.id === btn.dataset.id);
        if (t) {
          DATA.followup.whatsappDraft.generated = true;
          DATA.followup.whatsappDraft.text = t.body;
          state.followupChannel = 'whatsapp';
          render(); toast(`已将模板「${t.name}」应用至 WhatsApp 草稿`);
        }
        break;
      }
      case 'use-tpl-in-round': {
        const t = DATA.followup.templates.find(x => x.id === btn.dataset.id);
        let round = window.RF_WIDGETS.getActiveRound(DATA);
        if (round && round.status === 'created') {
          const openR = DATA.followup.rounds.find(r => r.status !== 'created');
          if (openR) { DATA.followup.activeRoundId = openR.id; round = openR; }
        }
        if (t && round && round.status !== 'created') {
          if (t.subject) round.subjectEn = t.subject.replace(/\{\{company_name\}\}/g, '{{company}}');
          round.bodyEn = t.body.replace(/\{\{company_name\}\}/g, '{{company}}').replace(/\{\{contact_name\}\}/g, '{{name}}');
          state.followupEmailTab = 'outreach';
          render(); toast(`已将模板「${t.name}」应用至当前轮次`);
        } else {
          toast('当前轮次已锁定，请先新建或切换草稿轮次');
        }
        break;
      }
      case 'gen-wa': DATA.followup.whatsappDraft.generated = true; DATA.followup.whatsappDraft.text = 'Hi Elena, this is Matthew from LuxyHairExtension factory. Saw Beauty Element stocks salon hair extensions in Florida — happy to send our 2026 wholesale sheet + color ring photos (MOQ from 20 sets)!'; render(); break;
      case 'review-wa': DATA.followup.whatsappDraft.reviewed = !DATA.followup.whatsappDraft.reviewed; render(); break;

      case 'open-profile-edit': state.activeView = 'profile'; state.profileEditing = true; render(); document.getElementById('rf-pedit-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); break;
      case 'toggle-pedit': state.profileEditing = !state.profileEditing; render(); if (state.profileEditing) document.getElementById('rf-pedit-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); break;
      case 'prefill-profile-agent': state.activeView = 'agent-acquire'; state.composerText = '请帮我继续完善当前项目的企业画像，重点补充所在国家/地区、核心认证资质以及已有出口市场。'; render(); document.getElementById('rf-acquire-input')?.focus(); break;
      case 'toggle-ev': state.evidenceOpen = !state.evidenceOpen; render(); break;
      case 'upload-doc': proj().profile.files.push({ name: '2026_企业产品目录与报价说明.pdf', size: '4.6 MB', updated: '刚刚', status: '已解析' }); render(); toast('资料已上传解析，证据分已更新'); break;
      case 'rm-doc': proj().profile.files.splice(Number(btn.dataset.idx), 1); render(); break;
      case 'reparse': toast('已重新解析全部资料'); break;

      case 'set-cycle': state.billingCycle = btn.dataset.c; render(); break;
      case 'toggle-cdk': state.cdkOpen = !state.cdkOpen; render(); break;
      case 'plan-go': if (btn.dataset.id === 'promax' && state.billingCycle === 'monthly') { state.billingCycle = 'annual'; render(); toast('已切换至年付视图，可直接补差升级 ProMax'); } else toast('演示模式：不发起真实支付'); break;
      case 'buy-topup': DATA.user.bonusQuotaLeft += 100000; DATA.user.bonusQuotaTotal += 100000; DATA.user.bonusQuotaPct = Math.round((DATA.user.bonusQuotaLeft / DATA.user.bonusQuotaTotal) * 100); DATA.orders.unshift({ id: 'RF' + Date.now(), plan: '额外额度包 · 补充包 Plus', channel: '支付宝', amount: '¥339.00', status: 'paid', statusLabel: '已支付', createdAt: '刚刚', paidAt: '刚刚', invoiced: false }); render(); toast('演示下单成功：+100,000 额度已入账'); break;

      case 'set-otab': state.ordersTab = btn.dataset.tab; render(); break;
      case 'set-stab': state.settingsTab = btn.dataset.tab; render(); break;
      case 'toggle-pref': { const k = btn.dataset.pref; state.prefs[k] = !state.prefs[k]; if (k === 'autoTranslateZh') { if (state.prefs[k]) leadsOf().forEach(x => state.translatedIds.add(x.id)); else state.translatedIds.clear(); } render(); toast('偏好设置已更新'); break; }
      case 'req-inv': { const o = DATA.orders.find(x => x.id === btn.dataset.id); if (o) { o.invoiced = true; render(); toast('电子发票申请已提交'); } break; }
      case 'send-set-otp': tick('settingsOtpCountdown'); toast('改密验证码已发送（演示码：123456）'); break;
      case 'open-arch': state.modal = { type: 'arch', p: {} }; render(); break;
      case 'open-chphone': state.modal = { type: 'chphone', p: {} }; render(); break;
      case 'open-del': state.modal = { type: 'del', p: {} }; render(); break;
      case 'do-del': if (document.getElementById('rf-del-in')?.value.trim() !== 'DELETE') { toast('请输入 DELETE 确认'); return; } state.modal = null; state.isLoggedIn = false; render(); toast('已返回登录页'); break;
    }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!state.isLoggedIn && t.name in state.auth) { state.auth[t.name] = t.type === 'checkbox' ? t.checked : t.value; render(); return; }
    if (t.id === 'rf-acquire-input') { state.composerText = t.value; const b = t.closest('form')?.querySelector('button[type="submit"]'); if (b) b.disabled = !t.value.trim(); }
    else if (t.id === 'rf-advisor-input') { state.advisorInput = t.value; const b = t.closest('form')?.querySelector('button[type="submit"]'); if (b) b.disabled = !t.value.trim(); }
    else if (t.id === 'rf-psearch') { state.prospectsSearch = t.value; render(); }
    else if (t.id === 'rf-cdk-input') { state.cdkInput = t.value; const b = t.closest('form')?.querySelector('button[type="submit"]'); if (b) b.disabled = t.value.trim().length < 6; }
    else if (t.id === 'rf-mail-chat-input') { state.mailChatInput = t.value; const b = t.closest('form')?.querySelector('button[type="submit"]'); if (b) b.disabled = !t.value.trim(); }
    else if (t.id === 'rf-ed-sub-zh' || t.id === 'rf-ed-body-zh') {
      const round = window.RF_WIDGETS.getActiveRound(DATA);
      if (round) {
        if (t.id === 'rf-ed-sub-zh') round.subjectZh = t.value;
        else round.bodyZh = t.value;
        state.editDraftEnManual = false;
        const badge = document.getElementById('rf-en-sync-badge');
        if (badge) { badge.textContent = '对应更新中…'; badge.classList.add('syncing'); }
        clearTimeout(state._zhSyncTimer);
        state._zhSyncTimer = setTimeout(() => {
          const synced = window.RF_WIDGETS.syncZhToEnDraft(round.subjectZh, round.bodyZh);
          round.subjectEn = synced.subjectEn;
          round.bodyEn = synced.bodyEn;
          const sRec = (round.recipients || []).find(r => r.status === 'selected' && r.email) || (round.recipients || [])[0];
          const cleanEn = synced.bodyEn.replace(/\n+\{\{sender_name\}\}(?:\n+\{\{sender_company\}\})?\s*$/, '');
          const subPrev = document.getElementById('rf-ed-en-sub-preview');
          const bodyPrev = document.getElementById('rf-ed-en-body-preview');
          const subEnIn = document.getElementById('rf-ed-sub-en');
          const bodyEnIn = document.getElementById('rf-ed-body-en');
          if (subPrev) subPrev.innerHTML = window.RF_WIDGETS.renderInterpolatedHtml(synced.subjectEn, sRec, DATA);
          if (bodyPrev) bodyPrev.innerHTML = window.RF_WIDGETS.renderInterpolatedHtml(cleanEn, sRec, DATA);
          if (subEnIn) subEnIn.value = synced.subjectEn;
          if (bodyEnIn) bodyEnIn.value = synced.bodyEn;
          const b2 = document.getElementById('rf-en-sync-badge');
          if (b2) { b2.textContent = '已随中文同步'; b2.classList.remove('syncing'); }
          const box = document.getElementById('rf-en-correspond-box');
          if (box) {
            box.classList.add('is-flashing');
            setTimeout(() => box.classList.remove('is-flashing'), 500);
          }
        }, 180);
      }
    } else if (t.id === 'rf-ed-sub-en' || t.id === 'rf-ed-body-en') {
      const round = window.RF_WIDGETS.getActiveRound(DATA);
      if (round) {
        if (t.id === 'rf-ed-sub-en') round.subjectEn = t.value;
        else round.bodyEn = t.value;
        state.editDraftEnManual = true;
        const badge = document.getElementById('rf-en-sync-badge');
        if (badge) { badge.textContent = '已手动微调'; badge.classList.remove('syncing'); }
      }
    } else if (t.id === 'rf-var-scomp') { DATA.followup.senderCompany = t.value; render(); }
    else if (t.id === 'rf-var-sname') { DATA.followup.senderName = t.value; render(); }
    else if (t.id === 'rf-rec-search') { state.recSearch = t.value; state.recPage = 1; render(); }
    else if (t.id === 'rf-wa-text') DATA.followup.whatsappDraft.text = t.value;
    else if (t.id === 'rf-tpl-ai-prompt' && state.tplDraft) state.tplDraft.prompt = t.value;
    else if (t.id === 'rf-tpl-name' && state.tplDraft) { state.tplDraft.name = t.value; state.tplDraft._aiNamed = false; }
    else if (t.id === 'rf-tpl-subject' && state.tplDraft) state.tplDraft.subject = t.value;
    else if (t.id === 'rf-tpl-body' && state.tplDraft) state.tplDraft.body = t.value;
    else if (t.id === 'rf-tpl-zh-body' && state.tplDraft) {
      state.tplDraft.zhPreview = t.value;
      const tag = document.getElementById('rf-tpl-zh-sync-tag');
      if (tag) { tag.textContent = '对应更新中…'; tag.classList.add('syncing'); }
      clearTimeout(state._tplZhTimer);
      state._tplZhTimer = setTimeout(() => {
        if (!state.tplDraft) return;
        const synced = window.RF_WIDGETS.syncZhToEnDraft(state.tplDraft.name || '', state.tplDraft.zhPreview);
        state.tplDraft.body = synced.bodyEn;
        if (state.tplDraft.channel === 'email' && !state.tplDraft.subject) {
          state.tplDraft.subject = synced.subjectEn;
          const subEl = document.getElementById('rf-tpl-subject');
          if (subEl) subEl.value = synced.subjectEn;
        }
        const bodyEl = document.getElementById('rf-tpl-body');
        if (bodyEl) bodyEl.value = synced.bodyEn;
        const t2 = document.getElementById('rf-tpl-zh-sync-tag');
        if (t2) { t2.textContent = '已同步英文'; t2.classList.remove('syncing'); }
      }, 200);
    }
    else if (t.dataset.sigBind) {
      DATA.user.connectedEmail[t.dataset.sigBind] = t.value;
      const box = document.getElementById('rf-sig-live-preview');
      if (box) box.innerHTML = window.RF_WIDGETS.renderSignatureHtml(DATA.user.connectedEmail);
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.id === 'rf-sig-upload' && t.files?.[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        DATA.user.connectedEmail.signatureMode = 'image';
        DATA.user.connectedEmail.sigImage = String(reader.result || '');
        render();
        toast('签名图片已上传');
      };
      reader.readAsDataURL(t.files[0]);
      return;
    }
    if (t.id === 'rf-tpl-channel' && state.tplDraft) {
      state.tplDraft.channel = t.value;
      if (state.tplDraft.body.trim()) runTplAiGen(state.tplDraft.variant || 0);
      else render();
      return;
    }
    if (!state.isLoggedIn && t.type === 'checkbox' && t.name in state.auth) { state.auth[t.name] = t.checked; render(); return; }
    if (t.dataset.filter) { state[t.dataset.filter] = t.value; render(); }
    else if (t.id === 'rf-sel-all') { const l = filteredLeads(); if (t.checked) l.forEach(x => state.selectedIds.add(x.id)); else l.forEach(x => state.selectedIds.delete(x.id)); render(); }
    else if (t.dataset.action === 'sel-lead') { if (t.checked) state.selectedIds.add(t.dataset.id); else state.selectedIds.delete(t.dataset.id); render(); }
    else if (t.dataset.action === 'select-round') { DATA.followup.activeRoundId = t.value; state.previewRecIdx = 0; state.editingRecId = null; render(); }
    else if (t.dataset.action === 'mailbox-filter') { state.mailboxFilter = t.value; render(); }
    else if (t.dataset.action === 'set-round-lang') {
      const round = window.RF_WIDGETS.getActiveRound(DATA);
      if (round) { round.lang = t.value; render(); toast(`已切换发送语言：${t.value}`); }
    } else if (t.dataset.action === 'apply-tpl-select' && t.value) {
      const tpl = DATA.followup.templates.find(x => x.id === t.value);
      const round = window.RF_WIDGETS.getActiveRound(DATA);
      if (tpl && round) {
        if (tpl.subject) round.subjectEn = tpl.subject.replace(/\{\{company_name\}\}/g, '{{company}}');
        round.bodyEn = tpl.body.replace(/\{\{company_name\}\}/g, '{{company}}').replace(/\{\{contact_name\}\}/g, '{{name}}');
        round.subjectZh = `关于 {{company}} 的 ${tpl.name.split('·')[0].trim()} 合作`;
        round.bodyZh = `{{company}} {{name}} 您好，\n\n我是 {{sender_company}} 的 {{sender_name}}，已按模板「${tpl.name}」填入开发信结构，您可以直接修改中文内容同步到下方英文原文。\n\n欢迎回复索取免费色板与 2026 批发价目表。`;
        state.editDraftEnManual = true;
        render(); toast(`已套用模板「${tpl.name}」`);
      }
    } else if (t.dataset.action === 'select-prev-rec') { state.previewRecIdx = Number(t.value) || 0; render(); }
    else if (t.dataset.action === 'page-size') { state.prospectsPageSize = Number(t.value) || 50; state.prospectsPage = 1; render(); }
    else if (t.id === 'rf-page-input') { const n = parseInt(t.value, 10); if (!isNaN(n) && n >= 1) { state.prospectsPage = n; render(); } }
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.dataset.recForm) {
      const round = window.RF_WIDGETS.getActiveRound(DATA);
      const rec = round?.recipients?.find(r => r.id === f.dataset.recForm);
      if (rec) {
        const fd = new FormData(f);
        const contact = String(fd.get('contact') || '').trim();
        const email = String(fd.get('email') || '').trim();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          toast('请输入有效的收件邮箱地址');
          return;
        }
        const wasPending = rec.status !== 'selected' || !rec.email;
        rec.contact = contact;
        rec.email = email;
        rec.status = 'selected';
        if (wasPending && round.pendingVerifyCount > 0) {
          round.pendingVerifyCount = Math.max(0, round.pendingVerifyCount - 1);
          round.checkedCount = Math.min(round.totalCount, round.checkedCount + 1);
        }
        state.editingRecId = null;
        render(); toast(`已更新并启用 ${rec.company} 的收件地址`);
      }
      return;
    }
    if (f.id === 'rf-login-form' || f.id === 'rf-signup-form') { state.isLoggedIn = true; state.activeView = 'agent-acquire'; render(); toast('登录成功'); }
    else if (f.id === 'rf-forgot-form') { if (!state.modal.p.sent) { state.modal.p.sent = true; render(); toast('验证码已发送（演示码：123456）'); } else { state.modal = null; render(); toast('密码已重置'); } }
    else if (f.id === 'rf-newp-form') {
      const fd = new FormData(f), id = 'proj-' + Date.now(), name = String(fd.get('name')).trim();
      DATA.projects.push({ id, name, rawTitle: name, targetMarkets: [], mainProducts: [], status: 'empty', elapsed: '0 秒', lastUpdated: '刚刚', counts: { all: 0, recent: 0, multi: 0, fewSuppliers: 0, excluded: 0 }, profile: { companyName: name, country: '', website: '', products: String(fd.get('products') || ''), customerTypes: '', advantages: '', exportMarkets: String(fd.get('markets') || ''), moqCapacity: '', files: [], crawlSources: [] }, params: [], executionSteps: [], messages: [], advisorMessages: [{ role: 'agent', time: '刚刚', summary: `已准备好「${name}」的出海顾问咨询。` }] });
      DATA.leadsByProject[id] = []; state.activeProjectId = id; state.activeView = 'agent-acquire'; state.modal = null; render(); toast(`已创建项目「${name}」`);
    } else if (f.id === 'rf-ren-form') {
      const it = DATA.projects.find(x => x.id === state.modal.p.id); if (it) it.name = String(new FormData(f).get('name')).trim(); state.modal = null; render();
    } else if (f.id === 'rf-acquire-form') {
      const txt = state.composerText.trim(); if (!txt) return;
      const p = proj(); p.messages.push({ role: 'user', text: txt, time: '刚刚' });
      if (p.status === 'empty') {
        p.status = 'completed'; p.counts = { all: 128, recent: 46, multi: 62, fewSuppliers: 88, excluded: 9 };
        p.params = [{ k: '主营产品', v: '已从对话提取' }, { k: '目标市场', v: '重点出海市场' }, { k: '采购信号', v: '近 90 天活跃' }];
        p.executionSteps = [{ label: '解析需求并检索海关提单（128 家）', status: 'done', duration: '4.1s' }];
        DATA.leadsByProject[p.id] = JSON.parse(JSON.stringify(DATA.leadsByProject['proj-luxy'].slice(0, 2)));
        p.messages.push({ role: 'agent', time: '刚刚', duration: '用时 4 秒', summary: '已完成首轮采购商检索，共沉淀 **128 家**候选企业。', showResultCard: true });
      } else {
        p.messages.push({ role: 'agent', time: '刚刚', duration: '用时 3 秒', summary: `已按你的补充要求更新筛选方向，可前往「潜在客户」查看最新结果。`, showResultCard: false });
      }
      state.composerText = ''; render();
    } else if (f.id === 'rf-advisor-form') {
      const txt = state.advisorInput.trim(); if (!txt) return;
      const p = proj(); p.advisorMessages.push({ role: 'user', text: txt, time: '刚刚' });
      p.advisorMessages.push({ role: 'agent', time: '刚刚', summary: '建议先锁定供应商 1–3 家的中型区域进口商，首封邮件用免费样品/色板与低 MOQ 试单破冰。' });
      state.advisorInput = ''; render();
    } else if (f.id === 'rf-onboard-email-form') {
      const addr = String(new FormData(f).get('addr') || '').trim();
      if (!addr || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr)) {
        toast('请输入有效的发件邮箱地址');
        return;
      }
      DATA.user.connectedEmail.connected = true;
      DATA.user.connectedEmail.address = addr;
      DATA.user.connectedEmail.provider = '企业 SMTP/IMAP';
      DATA.user.connectedEmail.signatureReady = false;
      state.activeView = 'followup'; state.followupChannel = 'email'; state.followupEmailTab = 'outreach';
      render();
      toast(`已连接 ${addr}，下一步设计签名`);
    } else if (f.id === 'rf-onboard-assist-form') {
      const fd = new FormData(f);
      const domain = String(fd.get('domain') || '').trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, '') || 'luxyhair-us.com';
      const prefix = String(fd.get('prefix') || '').trim().replace(/[^a-zA-Z0-9._-]/g, '') || 'sales';
      const addr = `${prefix}@${domain}`;
      DATA.user.connectedEmail.connected = true;
      DATA.user.connectedEmail.address = addr;
      DATA.user.connectedEmail.provider = 'ReachFox 协助开通';
      DATA.user.connectedEmail.signatureReady = false;
      state.activeView = 'followup'; state.followupChannel = 'email'; state.followupEmailTab = 'outreach';
      render();
      toast(`已登记协助开通（演示使用 ${addr}），可先设计签名`);
    } else if (f.id === 'rf-mail-chat-form') {
      const txt = (state.mailChatInput || '').trim();
      if (txt && window.RF_WIDGETS.applyMailQuickRefinement(DATA, txt)) {
        state.mailChatInput = '';
        state.tplNudgeDismissed = false;
        state.savedRoundToTpl = null;
        render(); toast('已按对话指令更新左侧样稿');
      }
    } else if (f.id === 'rf-pedit-form') {
      const fd = new FormData(f), p = proj().profile;
      ['companyName', 'country', 'website', 'exportMarkets', 'products', 'certifications', 'customerTypes', 'advantages'].forEach(k => p[k] = String(fd.get(k) || '').trim());
      if (p.products) p.productsList = p.products.split(/[,，、/]/).map(s => s.trim()).filter(Boolean);
      if (p.customerTypes) p.customerTypesList = p.customerTypes.split(/[,，、]/).map(s => s.trim()).filter(Boolean);
      state.profileEditing = false; render(); toast('企业资料已保存，证据分已更新');
    } else if (f.id === 'rf-cdk-form') {
      const code = state.cdkInput.trim().toUpperCase();
      DATA.cdkHistory.unshift({ code, credits: 50000, time: '刚刚' });
      DATA.user.bonusQuotaLeft += 50000; DATA.user.bonusQuotaTotal += 50000;
      DATA.user.bonusQuotaPct = Math.round((DATA.user.bonusQuotaLeft / DATA.user.bonusQuotaTotal) * 100);
      state.cdkInput = ''; state.cdkOpen = true; render(); toast(`兑换成功：+50,000 赠送额度`);
    } else if (f.id === 'rf-set-profile') {
      const fd = new FormData(f);
      DATA.user.displayName = String(fd.get('displayName') || '').trim() || DATA.user.displayName;
      DATA.user.email = String(fd.get('email') || '').trim();
      DATA.user.timezone = String(fd.get('timezone') || DATA.user.timezone);
      render(); toast('个人资料与时区已保存');
    } else if (f.id === 'rf-set-pw') {
      const fd = new FormData(f);
      if (String(fd.get('otp')).length !== 6) { toast('请输入 6 位验证码'); return; }
      if (fd.get('newPw') !== fd.get('confirmPw')) { toast('两次密码不一致'); return; }
      f.reset(); toast('密码已更新');
    } else if (f.id === 'rf-sig-form') {
      DATA.user.connectedEmail.signature = String(new FormData(f).get('sig') || ''); state.modal = null; render(); toast('发信签名已保存');
    } else if (f.id === 'rf-conn-form') {
      const fd = new FormData(f); DATA.user.connectedEmail.address = String(fd.get('addr')); DATA.user.connectedEmail.provider = String(fd.get('prov')); state.modal = null; render(); toast('发件邮箱已更新');
    } else if (f.id === 'rf-tpl-form') {
      const fd = new FormData(f);
      DATA.followup.templates.unshift({
        id: 't' + Date.now(),
        name: String(fd.get('name')),
        channel: String(fd.get('channel')),
        subject: String(fd.get('subject') || 'Outreach Template'),
        body: String(fd.get('body')),
        zhPreview: String(fd.get('zhPreview') || state.tplDraft?.zhPreview || ''),
        lang: 'EN',
        updated: '刚刚'
      });
      state.tplDraft = null; state.modal = null; render(); toast('模板已保存');
    } else if (f.id === 'rf-edit-tpl-form') {
      const fd = new FormData(f);
      const tpl = DATA.followup.templates.find(x => x.id === state.modal?.p?.id);
      if (tpl) {
        tpl.name = String(fd.get('name') || tpl.name);
        tpl.subject = String(fd.get('subject') || '');
        tpl.body = String(fd.get('body') || tpl.body);
        tpl.zhPreview = String(fd.get('zhPreview') || state.tplDraft?.zhPreview || tpl.zhPreview || '');
        tpl.updated = '刚刚';
      }
      state.tplDraft = null; state.modal = null; render(); toast('模板已更新');
    } else if (f.id === 'rf-chp-form') {
      const ph = String(new FormData(f).get('phone') || '').trim(); if (!/^\d{11}$/.test(ph)) { toast('手机号格式不正确'); return; } DATA.user.phone = ph.slice(0, 3) + '****' + ph.slice(7); state.modal = null; render(); toast('手机号已更新');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.modal) { state.modal = null; render(); return; }
      if (state.mailOverlay) { state.mailOverlay = null; state.editingRecId = null; render(); return; }
      if (state.detailLeadId) { state.detailLeadId = null; render(); return; }
      if (state.annOpen) { state.annOpen = false; render(); return; }
      if (state.projectMenu) { state.projectMenu = null; render(); return; }
      if (state.accountOpen) { state.accountOpen = false; render(); return; }
      if (state.ctxOpen) {
        state.ctxOpen = false;
        const ws = document.querySelector('.rf-workspace');
        const edge = document.querySelector('.rf-edge-toggle');
        if (ws) {
          ws.classList.remove('ctx-open');
          if (edge) { edge.classList.remove('hidden-in-open'); edge.removeAttribute('tabindex'); edge.removeAttribute('aria-hidden'); }
        } else render();
        return;
      }
    }
    if (e.key === 'Enter' && e.target.id === 'rf-tpl-ai-prompt') {
      e.preventDefault(); runTplAiGen(state.tplDraft?.variant || 0); return;
    }
    if (e.key === 'Enter' && !e.shiftKey && (e.target.id === 'rf-acquire-input' || e.target.id === 'rf-advisor-input' || e.target.id === 'rf-mail-chat-input')) {
      e.preventDefault(); e.target.closest('form')?.requestSubmit();
    }
  });

  window.RF_WIDGETS.bindRelationGraphEvents(
    () => Object.values(DATA.leadsByProject).flat().find(x => x.id === state.detailLeadId),
    render
  );
  render();

  if (typeof window.initRFAnnotations === 'function') {
    const viewLabels = {
      'agent-acquire': '客户开发 Agent',
      'agent-advisor': '出海顾问 Agent',
      'prospects': '潜在客户',
      'followup:email:step1': '智能跟进 / 1. 绑定邮箱',
      'followup:email:step2': '智能跟进 / 2. 设计签名',
      'followup:email:outreach': '智能跟进 / 3. AI 写邮件',
      'followup:email:inbox': '智能跟进 / 收件箱',
      'followup:email:templates': '智能跟进 / 话术模板',
      'followup:whatsapp': '智能跟进 / WhatsApp',
      'followup:channels': '智能跟进 / 渠道连接',
      'profile': '我的企业资料',
      'subscription': '订阅与用量',
      'orders': '订单记录',
      'settings': '个人设置'
    };
    annApi = window.initRFAnnotations({
      root: document.getElementById('app'),
      getToolbar: () => document.getElementById('annotation-toolbar'),
      getView: () => {
        if (state.activeView !== 'followup') return state.activeView;
        if (state.followupChannel !== 'email') return `followup:${state.followupChannel}`;
        if (state.followupEmailTab === 'outreach') {
          if (!DATA.user.connectedEmail.connected) return 'followup:email:step1';
          if (!DATA.user.connectedEmail.signatureReady) return 'followup:email:step2';
        }
        return `followup:email:${state.followupEmailTab}`;
      },
      getViewLabel: v => viewLabels[v] || v,
      openView: (v) => {
        if (v.startsWith('followup:email:')) {
          const sub = v.split(':')[2];
          state.activeView = 'followup';
          state.followupChannel = 'email';
          if (sub === 'step1') {
            DATA.user.connectedEmail.connected = false;
            DATA.user.connectedEmail.signatureReady = false;
            state.followupEmailTab = 'outreach';
          } else if (sub === 'step2') {
            DATA.user.connectedEmail.connected = true;
            if (!DATA.user.connectedEmail.address) DATA.user.connectedEmail.address = 'matthew@reachfox.ai';
            DATA.user.connectedEmail.signatureReady = false;
            state.followupEmailTab = 'outreach';
          } else {
            if (sub === 'outreach') {
              DATA.user.connectedEmail.connected = true;
              if (!DATA.user.connectedEmail.address) DATA.user.connectedEmail.address = 'matthew@reachfox.ai';
              DATA.user.connectedEmail.signatureReady = true;
            }
            state.followupEmailTab = sub;
          }
        } else if (v.startsWith('followup:')) {
          state.activeView = 'followup';
          state.followupChannel = v.split(':')[1];
        } else {
          state.activeView = v;
        }
        render();
      }
    });
  }
})();
