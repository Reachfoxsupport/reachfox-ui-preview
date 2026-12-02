/* ==========================================================================
   ReachFox Shared Widgets
   1. Crisp Real Channel Brand Logo Icons (Email, LinkedIn, Phone, FB, WA, IG)
      + Mini Vector Country Flags
   2. Silky Interactive 商业关系穿透图谱 (True Bezier Node-Link Graph with
      Chain Highlighting, Branch Expand/Collapse, Drag-to-Pan, Smooth Zoom,
      Layer Depth Filter & Frosted Node Inspector)
   ========================================================================== */
(function () {
  'use strict';

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* --------------------------------------------------------------------------
     1. REAL BRAND CHANNEL LOGO ICONS & MINI COUNTRY FLAGS
     -------------------------------------------------------------------------- */
  const CH_ICONS = {
    mail: `<span class="rf-ch-ico mail" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><rect x="2" y="3.5" width="12" height="9" rx="1.8" stroke="currentColor" stroke-width="1.35"/><path d="M2.6 4.5 8 8.4l5.4-3.9" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`,
    otherMail: `<span class="rf-ch-ico other-mail" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><rect x="2" y="3.5" width="12" height="9" rx="1.8" stroke="currentColor" stroke-width="1.35"/><path d="M2.6 4.5 8 8.4l5.4-3.9" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`,
    linkedin: `<img class="rf-brand-img linkedin" src="./assets/social/linkedin.svg" alt="LinkedIn" draggable="false">`,
    phone: `<span class="rf-ch-ico phone" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="M5.1 2.7h1.65c.35 0 .65.24.73.58l.45 1.88a.75.75 0 0 1-.22.73l-.92.84a7.7 7.7 0 0 0 2.5 2.5l.84-.92a.75.75 0 0 1 .73-.22l1.88.45c.34.08.58.38.58.73v1.65a.9.9 0 0 1-.95.9C6.8 13.4 2.6 9.2 2.2 3.65a.9.9 0 0 1 .9-.95Z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`,
    facebook: `<img class="rf-brand-img facebook" src="./assets/social/facebook.svg" alt="Facebook" draggable="false">`,
    whatsapp: `<img class="rf-brand-img whatsapp" src="./assets/social/whatsapp.svg" alt="WhatsApp" draggable="false">`,
    instagram: `<img class="rf-brand-img instagram" src="./assets/social/instagram.svg" alt="Instagram" draggable="false">`,
    web: `<span class="rf-ch-ico web" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.35"/><ellipse cx="8" cy="8" rx="2.6" ry="5.5" stroke="currentColor" stroke-width="1.25"/><path d="M2.7 8h10.6" stroke="currentColor" stroke-width="1.25"/></svg></span>`
  };

  function channelIcon(name) {
    const k = String(name || '').toLowerCase();
    if (k.includes('linkedin')) return CH_ICONS.linkedin;
    if (k.includes('facebook') || k === 'fb') return CH_ICONS.facebook;
    if (k.includes('whatsapp') || k === 'wa') return CH_ICONS.whatsapp;
    if (k.includes('instagram') || k === 'ig') return CH_ICONS.instagram;
    if (k.includes('phone')) return CH_ICONS.phone;
    if (k.includes('other')) return CH_ICONS.otherMail;
    if (k.includes('mail')) return CH_ICONS.mail;
    return CH_ICONS.web;
  }

  function socialLogoStack(lead) {
    const keys = [];
    (lead.socialChannels || []).forEach(c => {
      const n = String(c.channel || '').toLowerCase();
      if (n.includes('linkedin') && !keys.includes('linkedin')) keys.push('linkedin');
      else if (n.includes('facebook') && !keys.includes('facebook')) keys.push('facebook');
      else if (n.includes('whatsapp') && !keys.includes('whatsapp')) keys.push('whatsapp');
      else if (n.includes('instagram') && !keys.includes('instagram')) keys.push('instagram');
    });
    if (keys.length === 0) {
      keys.push('linkedin', 'facebook', 'whatsapp');
    } else if (keys.length < 3 && (lead.contactsCount?.social || 0) >= 3) {
      ['linkedin', 'facebook', 'whatsapp'].forEach(k => { if (keys.length < 3 && !keys.includes(k)) keys.push(k); });
    }
    return `<span class="rf-ch-stack" aria-hidden="true">${keys.slice(0, 3).map(k => CH_ICONS[k]).join('')}</span>`;
  }

  /* Compact channel pills for Version A cards (Logo Icons + Text + Count!) */
  function renderCompactChannelRow(lead) {
    const c = lead.contactsCount || {};
    return `
      <div class="rf-ch-inline-row">
        <button type="button" class="rf-ch-inline-pill" data-action="open-detail" data-id="${lead.id}" data-tab="contacts" title="查看互联网邮箱">
          ${CH_ICONS.mail}<span>邮箱</span><b class="tabular">${c.email || 0}</b>
        </button>
        <button type="button" class="rf-ch-inline-pill" data-action="open-detail" data-id="${lead.id}" data-tab="contacts" title="查看领英联系人">
          ${CH_ICONS.linkedin}<span>领英</span><b class="tabular">${c.linkedin || 0}</b>
        </button>
        <button type="button" class="rf-ch-inline-pill" data-action="open-detail" data-id="${lead.id}" data-tab="contacts" title="查看企业电话与 WhatsApp">
          ${CH_ICONS.phone}<span>电话</span><b class="tabular">${c.phone || 0}</b>
        </button>
        <button type="button" class="rf-ch-inline-pill" data-action="open-detail" data-id="${lead.id}" data-tab="contacts" title="查看企业社媒渠道">
          ${socialLogoStack(lead)}<span>社媒</span><b class="tabular">${c.social || 0}</b>
        </button>
      </div>
    `;
  }

  /* Crisp mini vector country flags (reliable across every OS & headless renderer) */
  function flagSvg(codeOrCountry) {
    const c = String(codeOrCountry || '').toUpperCase();
    if (c === 'USA' || c.includes('美国')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" rx="2" fill="#fff"/><path fill="#D02F44" d="M0 0h21v2H0zm0 4h21v2H0zm0 4h21v2H0zm0 4h21v3H0z"/><rect width="9" height="8" rx="1" fill="#1E3A8A"/><circle cx="2.3" cy="2.1" r=".6" fill="#fff"/><circle cx="4.5" cy="2.1" r=".6" fill="#fff"/><circle cx="6.7" cy="2.1" r=".6" fill="#fff"/><circle cx="3.4" cy="4" r=".6" fill="#fff"/><circle cx="5.6" cy="4" r=".6" fill="#fff"/><circle cx="2.3" cy="5.9" r=".6" fill="#fff"/><circle cx="4.5" cy="5.9" r=".6" fill="#fff"/><circle cx="6.7" cy="5.9" r=".6" fill="#fff"/></svg>`;
    }
    if (c === 'CAN' || c.includes('加拿大')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" rx="2" fill="#fff"/><rect width="5.5" height="15" fill="#D52B1E"/><rect x="15.5" width="5.5" height="15" fill="#D52B1E"/><path d="M10.5 3.6 11.4 6l1.7-.4-.7 1.7 1.3.8-1.5.7.2 1.2h-1.4v1.5h-1V10H8.6l.2-1.2-1.5-.7 1.3-.8-.7-1.7 1.7.4.9-2.4Z" fill="#D52B1E"/></svg>`;
    }
    if (c === 'CHN' || c.includes('中国')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" rx="2" fill="#DE2910"/><polygon points="4.3,2.3 4.8,3.8 6.4,3.8 5.1,4.7 5.6,6.2 4.3,5.3 3,6.2 3.5,4.7 2.2,3.8 3.8,3.8" fill="#FFDE00"/><circle cx="7.8" cy="2.6" r=".6" fill="#FFDE00"/><circle cx="8.7" cy="4.1" r=".6" fill="#FFDE00"/><circle cx="8.5" cy="5.8" r=".6" fill="#FFDE00"/><circle cx="7.4" cy="6.9" r=".6" fill="#FFDE00"/></svg>`;
    }
    if (c === 'BRA' || c.includes('巴西')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" rx="2" fill="#009C3B"/><polygon points="10.5,2.2 18.2,7.5 10.5,12.8 2.8,7.5" fill="#FFDF00"/><circle cx="10.5" cy="7.5" r="2.8" fill="#002776"/></svg>`;
    }
    if (c === 'THA' || c.includes('泰国')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" rx="2" fill="#A51931"/><rect y="2.5" width="21" height="10" fill="#fff"/><rect y="5" width="21" height="5" fill="#2D2A4A"/></svg>`;
    }
    if (c === 'VNM' || c.includes('越南')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" rx="2" fill="#DA251D"/><polygon points="10.5,3.5 11.4,6.4 14.4,6.4 12,8.1 12.9,11 10.5,9.2 8.1,11 9,8.1 6.6,6.4 9.6,6.4" fill="#FFFF00"/></svg>`;
    }
    if (c === 'HKG' || c.includes('香港')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" rx="2" fill="#DE2910"/><circle cx="10.5" cy="7.5" r="3.4" fill="none" stroke="#fff" stroke-width="1.3" stroke-dasharray="2.1 1.4"/></svg>`;
    }
    if (c === 'SGP' || c.includes('新加坡')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="7.5" fill="#EF3340"/><rect y="7.5" width="21" height="7.5" fill="#fff"/><circle cx="5.2" cy="3.8" r="2.2" fill="#fff"/><circle cx="6.2" cy="3.8" r="1.9" fill="#EF3340"/></svg>`;
    }
    if (c === 'MYS' || c.includes('马来西亚')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" fill="#fff"/><path fill="#CC0001" d="M0 0h21v2.2H0zm0 4.4h21v2.2H0zm0 4.4h21V11H0zm0 4.4h21V15H0z"/><rect width="10" height="8" fill="#010066"/><circle cx="4.5" cy="4" r="2.1" fill="#FFCC00"/><circle cx="5.3" cy="4" r="1.8" fill="#010066"/></svg>`;
    }
    if (c === 'IND' || c.includes('印度')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="5" fill="#FF9933"/><rect y="5" width="21" height="5" fill="#fff"/><rect y="10" width="21" height="5" fill="#138808"/><circle cx="10.5" cy="7.5" r="1.8" fill="none" stroke="#000080" stroke-width="1"/></svg>`;
    }
    if (c === 'KOR' || c.includes('韩国')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" fill="#fff"/><circle cx="10.5" cy="7.5" r="3" fill="#CD2E3A"/><path d="M7.5 7.5a3 3 0 0 0 6 0 1.5 1.5 0 0 1-3 0 1.5 1.5 0 0 0-3 0Z" fill="#0047A0"/></svg>`;
    }
    if (c === 'ARG' || c.includes('阿根廷')) {
      return `<svg class="rf-flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="5" fill="#74ACDF"/><rect y="5" width="21" height="5" fill="#fff"/><rect y="10" width="21" height="5" fill="#74ACDF"/><circle cx="10.5" cy="7.5" r="1.5" fill="#F6B40E"/></svg>`;
    }
    return `<span class="rf-flag-fallback">${esc(c.slice(0, 3) || 'GLB')}</span>`;
  }

  /* --------------------------------------------------------------------------
     2. SILKY INTERACTIVE 商业关系穿透图谱 ENGINE
     -------------------------------------------------------------------------- */
  const graphState = {
    leadId: null,
    maxDepth: 3, // 1, 2, or 3
    sortMetric: 'amountUsd', // 'amountUsd' | 'trades' | 'weightKg' | 'latest'
    collapsed: new Set(), // node IDs whose downstream children are folded
    selectedId: null,
    zoom: 0.86,
    tx: 12,
    ty: 6
  };

  function ensureGraphForLead(leadId) {
    if (graphState.leadId !== leadId) {
      graphState.leadId = leadId;
      graphState.maxDepth = 3;
      graphState.collapsed = new Set();
      graphState.selectedId = null;
      graphState.zoom = 0.86;
      graphState.tx = 12;
      graphState.ty = 6;
    }
  }

  function formatGraphMetric(node, metric) {
    const usd = node.amountUsd || Math.round((node.trades || 1) * 11200);
    const kg = node.weightKg || Math.round((node.trades || 1) * 280);
    if (metric === 'amountUsd') {
      if (usd >= 1000000) return `US$${(usd / 1000000).toFixed(2)}M`;
      if (usd >= 1000) return `US$${Math.round(usd / 1000)}K`;
      return `US$${usd}`;
    }
    if (metric === 'weightKg') {
      return kg >= 1000 ? `${(kg / 1000).toFixed(1)} 吨` : `${kg} kg`;
    }
    if (metric === 'latest') {
      return node.latest || '—';
    }
    return `${node.trades || 0} 次`;
  }

  function sortGraphNodes(arr, metric) {
    return [...arr].sort((a, b) => {
      if (metric === 'latest') return String(b.latest || '').localeCompare(String(a.latest || ''));
      const va = metric === 'amountUsd' ? (a.amountUsd || (a.trades || 1) * 11200)
        : metric === 'weightKg' ? (a.weightKg || (a.trades || 1) * 280)
          : (a.trades || 0);
      const vb = metric === 'amountUsd' ? (b.amountUsd || (b.trades || 1) * 11200)
        : metric === 'weightKg' ? (b.weightKg || (b.trades || 1) * 280)
          : (b.trades || 0);
      return vb - va;
    });
  }

  function buildGraphModel(lead) {
    ensureGraphForLead(lead.id);
    const r = lead.relations || { tier1Suppliers: [], tier2Buyers: [], tier3Suppliers: [] };

    const NODE_W = 196;
    const NODE_H = 86;
    const COL_X = [20, 294, 568, 842];
    const TOP_PAD = 48;

    const nodes = [];
    const edges = [];

    // Col 0: Origin
    const originNode = {
      id: 'origin',
      tier: 0,
      role: 'origin',
      roleLabel: '当前企业 · 起点',
      name: lead.name,
      country: lead.country,
      trades: lead.trades,
      amountUsd: lead.amountUsd || Math.round((lead.trades || 1) * 18000),
      weightKg: Math.round((lead.trades || 1) * 340),
      share: '查询主体',
      hs: lead.hsCode,
      productFocus: lead.hitProduct,
      latest: lead.lastTrade,
      insight: `当前正在分析的 B2B 采购主体，共识别 ${r.upstreamCount || 0} 家上游供应商与 ${r.downstreamCount || 0} 家同源关联采购商。`,
      childCount: (r.tier1Suppliers || []).length
    };
    nodes.push(originNode);

    // Col 1: Tier 1 Direct Suppliers
    const t1List = (r.tier1Suppliers || []).map((s, idx) => ({
      id: s.id || `s${idx + 1}`,
      tier: 1,
      role: 'supplier',
      roleLabel: '直接供应商 · 第 1 层',
      name: s.name,
      country: s.country,
      trades: s.trades,
      amountUsd: s.amountUsd || Math.round((s.trades || 1) * 11400),
      weightKg: s.weightKg || Math.round((s.trades || 1) * 285),
      share: s.share || '',
      hs: s.hs || lead.hsCode,
      productFocus: s.productFocus || lead.hitCategory,
      latest: s.latest,
      insight: s.insight || `向 ${lead.name} 供货 ${s.trades} 次（占比 ${s.share}），可继续穿透其同源买家。`,
      parentIds: ['origin'],
      rawIdx: idx
    }));

    // Col 2: Tier 2 Co-Buyers
    const t2All = (r.tier2Buyers || []).map((b, idx) => {
      const pids = (b.parentIds && b.parentIds.length)
        ? b.parentIds
        : (t1List.length ? [t1List[idx % t1List.length].id] : ['origin']);
      return {
        id: b.id || `b${idx + 1}`,
        tier: 2,
        role: 'buyer',
        roleLabel: '关联采购商 · 第 2 层',
        name: b.name,
        country: b.country,
        trades: b.trades,
        amountUsd: b.amountUsd || Math.round((b.trades || 1) * 12800),
        weightKg: b.weightKg || Math.round((b.trades || 1) * 275),
        share: b.share || '同源买家',
        hs: b.hs || lead.hsCode,
        productFocus: b.productFocus || lead.hitCategory,
        latest: b.latest,
        added: !!b.added,
        insight: b.insight || `与 ${lead.name} 共享上游供应商的同品类海外买家，适合直接加入潜在客户池开发。`,
        parentIds: pids,
        rawIdx: idx
      };
    });

    // Col 3: Tier 3 Extended Suppliers
    const t3All = (r.tier3Suppliers || []).map((s, idx) => {
      const pids = (s.parentIds && s.parentIds.length)
        ? s.parentIds
        : (t2All.length ? [t2All[idx % t2All.length].id] : (t1List.length ? [t1List[0].id] : ['origin']));
      return {
        id: s.id || `t${idx + 1}`,
        tier: 3,
        role: 'tier3',
        roleLabel: '穿透供应商 · 第 3 层',
        name: s.name,
        country: s.country,
        trades: s.trades,
        amountUsd: s.amountUsd || Math.round((s.trades || 1) * 11900),
        weightKg: s.weightKg || Math.round((s.trades || 1) * 260),
        share: s.share || '竞对供应厂',
        hs: s.hs || lead.hsCode,
        productFocus: s.productFocus || lead.hitCategory,
        latest: s.latest,
        insight: s.insight || `二级关联采购商的核心供货工厂，可用于对标同行供应链结构。`,
        parentIds: pids,
        rawIdx: idx
      };
    });

    // Count downstream children for expand/collapse badges
    t1List.forEach(s => { s.childCount = t2All.filter(b => b.parentIds.includes(s.id)).length; });
    t2All.forEach(b => { b.childCount = t3All.filter(t => t.parentIds.includes(b.id)).length; });

    // Filter visible tiers by maxDepth & collapsed branches, then live-sort by active metric!
    const sm = graphState.sortMetric;
    const visibleT1 = graphState.maxDepth >= 1 && !graphState.collapsed.has('origin') ? sortGraphNodes(t1List, sm) : [];
    const activeT1Ids = new Set(visibleT1.filter(s => !graphState.collapsed.has(s.id)).map(s => s.id));
    const visibleT2 = graphState.maxDepth >= 2
      ? sortGraphNodes(t2All.filter(b => b.parentIds.some(pid => activeT1Ids.has(pid))), sm)
      : [];
    const activeT2Ids = new Set(visibleT2.filter(b => !graphState.collapsed.has(b.id)).map(b => b.id));
    const visibleT3 = graphState.maxDepth >= 3
      ? sortGraphNodes(t3All.filter(t => t.parentIds.some(pid => activeT2Ids.has(pid))), sm)
      : [];

    const columns = [
      [originNode],
      visibleT1,
      visibleT2,
      visibleT3
    ];

    const maxColLen = Math.max(1, ...columns.map(col => col.length));
    const PITCH_Y = 104;
    const contentH = Math.max(264, maxColLen * PITCH_Y);
    const stageH = TOP_PAD + contentH + 22;
    const centerY = TOP_PAD + contentH / 2;

    const nodeMap = new Map();
    columns.forEach((col, colIdx) => {
      const totalH = col.length * NODE_H + Math.max(0, col.length - 1) * (PITCH_Y - NODE_H);
      const startY = centerY - totalH / 2;
      col.forEach((n, rowIdx) => {
        n.x = COL_X[colIdx];
        n.y = Math.round(startY + rowIdx * PITCH_Y);
        n.w = NODE_W;
        n.h = NODE_H;
        nodeMap.set(n.id, n);
        if (colIdx > 0) nodes.push(n);
      });
    });

    // Build Bezier edges between visible nodes (labels reflect active sortMetric!)
    visibleT1.forEach(s => {
      const mTxt = sm === 'trades' ? `${s.share ? s.share + ' · ' : ''}${s.trades}次` : formatGraphMetric(s, sm);
      edges.push({ id: `origin->${s.id}`, from: 'origin', to: s.id, label: mTxt, tone: 'teal' });
    });
    visibleT2.forEach(b => {
      b.parentIds.forEach((pid, i) => {
        if (nodeMap.has(pid) && !graphState.collapsed.has(pid)) {
          edges.push({ id: `${pid}->${b.id}`, from: pid, to: b.id, label: i === 0 ? formatGraphMetric(b, sm) : '', tone: 'amber' });
        }
      });
    });
    visibleT3.forEach(t => {
      t.parentIds.forEach((pid, i) => {
        if (nodeMap.has(pid) && !graphState.collapsed.has(pid)) {
          edges.push({ id: `${pid}->${t.id}`, from: pid, to: t.id, label: i === 0 ? formatGraphMetric(t, sm) : '', tone: 'teal' });
        }
      });
    });

    const visibleColCount = columns.reduce((acc, col, i) => (col.length > 0 ? i + 1 : acc), 1);
    const stageW = COL_X[Math.min(3, visibleColCount - 1)] + NODE_W + 44;

    return { nodes, nodeMap, edges, columns, stageW, stageH, COL_X, NODE_W, NODE_H, totalT1: t1List.length, totalT2: t2All.length, totalT3: t3All.length };
  }

  /* Compute connected upstream + downstream node/edge set for silky chain highlight */
  function getChainIds(nodeId, edges) {
    const hotNodes = new Set([nodeId]);
    const hotEdges = new Set();
    // Upstream BFS
    const upQ = [nodeId];
    while (upQ.length) {
      const cur = upQ.shift();
      edges.forEach(e => {
        if (e.to === cur) {
          hotEdges.add(e.id);
          if (!hotNodes.has(e.from)) { hotNodes.add(e.from); upQ.push(e.from); }
        }
      });
    }
    // Downstream BFS
    const dnQ = [nodeId];
    while (dnQ.length) {
      const cur = dnQ.shift();
      edges.forEach(e => {
        if (e.from === cur) {
          hotEdges.add(e.id);
          if (!hotNodes.has(e.to)) { hotNodes.add(e.to); dnQ.push(e.to); }
        }
      });
    }
    return { hotNodes, hotEdges };
  }

  function cubicPointAt(x1, y1, cx1, cy1, cx2, cy2, x2, y2, t = 0.5) {
    const mt = 1 - t;
    const x = mt * mt * mt * x1 + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * x2;
    const y = mt * mt * mt * y1 + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * y2;
    return { x: Math.round(x), y: Math.round(y) };
  }

  function renderRelationGraph(lead, relMode) {
    ensureGraphForLead(lead.id);
    const r = lead.relations || { upstreamCount: 0, downstreamCount: 0, tier1Suppliers: [], tier2Buyers: [], tier3Suppliers: [] };
    const sm = graphState.sortMetric;
    const sortPillHtml = `
      <div class="rf-g-sort-pill">
        <label for="rf-g-sort-sel">排序与卡片指标</label>
        <select id="rf-g-sort-sel" data-gaction="set-sort">
          <option value="amountUsd" ${sm === 'amountUsd' ? 'selected' : ''}>贸易金额</option>
          <option value="trades" ${sm === 'trades' ? 'selected' : ''}>贸易次数</option>
          <option value="weightKg" ${sm === 'weightKg' ? 'selected' : ''}>贸易重量</option>
          <option value="latest" ${sm === 'latest' ? 'selected' : ''}>最近贸易时间</option>
        </select>
      </div>
    `;

    if (relMode === 'list') {
      const sT1 = sortGraphNodes(r.tier1Suppliers || [], sm);
      const sT2 = sortGraphNodes((r.tier2Buyers || []).map((b, idx) => ({ ...b, _origIdx: idx })), sm);
      const sT3 = sortGraphNodes(r.tier3Suppliers || [], sm);
      const metricColTitle = { amountUsd: '贸易金额', trades: '贸易次数', weightKg: '贸易重量', latest: '最近贸易' }[sm] || '贸易指标';
      return `
        <div class="rf-g-head-bar">
          <div class="flex items-center gap-8 wrap">
            <span class="rf-tag">上游供应商 <b class="tabular">${r.upstreamCount}</b></span>
            <span class="rf-tag rf-tag-amber">关联采购商 <b class="tabular">${r.downstreamCount}</b></span>
            ${sortPillHtml}
          </div>
          <div class="rf-g-mode-seg">
            <button type="button" class="rf-g-mode-btn" data-action="set-rel" data-mode="graph">穿透图谱</button>
            <button type="button" class="rf-g-mode-btn active" data-action="set-rel" data-mode="list">完整列表</button>
          </div>
        </div>
        <div class="rf-table-wrap">
          <table class="rf-table">
            <thead><tr><th>关系企业</th><th>穿透层级 / 角色</th><th>国家</th><th>${metricColTitle}</th><th>最近贸易</th><th style="text-align:right">操作</th></tr></thead>
            <tbody>
              ${sT1.map(s => `
                <tr>
                  <td><b>${esc(s.name)}</b><div class="muted" style="font-size:11.5px">${esc(s.productFocus || '')}</div></td>
                  <td><span class="rf-tag rf-tag-green">第 1 层 · 直接供应商</span></td>
                  <td><span class="flex items-center gap-6">${flagSvg(s.country)} ${esc(s.country)}</span></td>
                  <td class="tabular"><b>${esc(formatGraphMetric(s, sm))}</b>${s.share ? ` · ${esc(s.share)}` : ''}</td>
                  <td class="tabular">${esc(s.latest)}</td>
                  <td style="text-align:right"><span class="muted" style="font-size:12px">上游工厂</span></td>
                </tr>
              `).join('')}
              ${sT2.map(b => `
                <tr>
                  <td><b>${esc(b.name)}</b><div class="muted" style="font-size:11.5px">${esc(b.productFocus || '')}</div></td>
                  <td><span class="rf-tag rf-tag-amber">第 2 层 · 关联采购商</span></td>
                  <td><span class="flex items-center gap-6">${flagSvg(b.country)} ${esc(b.country)}</span></td>
                  <td class="tabular"><b>${esc(formatGraphMetric(b, sm))}</b></td>
                  <td class="tabular">${esc(b.latest)}</td>
                  <td style="text-align:right">
                    <button type="button" class="rf-btn rf-btn-sm ${b.added ? 'rf-btn-soft' : 'rf-btn-dark'}" data-action="add-rel" data-id="${lead.id}" data-idx="${b._origIdx}" ${b.added ? 'disabled' : ''}>${b.added ? '✓ 已加入线索池' : '+ 加入潜在客户'}</button>
                  </td>
                </tr>
              `).join('')}
              ${sT3.map(s => `
                <tr>
                  <td><b>${esc(s.name)}</b><div class="muted" style="font-size:11.5px">${esc(s.productFocus || '')}</div></td>
                  <td><span class="rf-tag">第 3 层 · 穿透供应商</span></td>
                  <td><span class="flex items-center gap-6">${flagSvg(s.country)} ${esc(s.country)}</span></td>
                  <td class="tabular"><b>${esc(formatGraphMetric(s, sm))}</b></td>
                  <td class="tabular">${esc(s.latest)}</td>
                  <td style="text-align:right"><span class="muted" style="font-size:12px">二级工厂</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    const g = buildGraphModel(lead);
    if (g.totalT1 === 0) {
      return `
        <div class="rf-card" style="text-align:center;padding:44px 20px">
          <strong>暂无已穿透的上下游商业关系</strong>
          <p class="muted" style="margin:6px 0 0">该企业暂未匹配到足够海关提单节点以构建多层穿透图谱。</p>
        </div>
      `;
    }

    const activeSel = graphState.selectedId && g.nodeMap.has(graphState.selectedId) ? g.nodeMap.get(graphState.selectedId) : null;
    const activeChain = activeSel ? getChainIds(activeSel.id, g.edges) : null;

    const colHeaders = [
      { idx: 0, title: '当前企业 · 起点', tone: 'origin', count: 1 },
      { idx: 1, title: '第 1 层 · 直接供应商', tone: 'supplier', count: g.columns[1].length },
      { idx: 2, title: '第 2 层 · 关联采购商', tone: 'buyer', count: g.columns[2].length },
      { idx: 3, title: '第 3 层 · 穿透供应商', tone: 'tier3', count: g.columns[3].length }
    ];

    const placedTags = [];
    const svgEdges = g.edges.map(e => {
      const a = g.nodeMap.get(e.from);
      const b = g.nodeMap.get(e.to);
      if (!a || !b) return '';
      const x1 = a.x + a.w;
      const y1 = a.y + a.h / 2;
      const x2 = b.x;
      const y2 = b.y + b.h / 2;
      const dx = Math.max(44, (x2 - x1) * 0.54);
      const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      const pillW = e.label ? Math.max(38, Math.min(68, e.label.length * 7.2 + 12)) : 0;
      const dy = y2 - y1;
      const candidates = Math.abs(dy) <= 18
        ? [0.5, 0.36, 0.64, 0.28, 0.72]
        : (dy > 0 ? [0.34, 0.66, 0.26, 0.74, 0.5] : [0.66, 0.34, 0.74, 0.26, 0.5]);
      let mid = cubicPointAt(x1, y1, x1 + dx, y1, x2 - dx, y2, x2, y2, candidates[0]);
      if (e.label) {
        for (const t of candidates) {
          const pt = cubicPointAt(x1, y1, x1 + dx, y1, x2 - dx, y2, x2, y2, t);
          const box = { l: pt.x - pillW / 2 - 4, r: pt.x + pillW / 2 + 4, t: pt.y - 12, b: pt.y + 12 };
          if (!placedTags.some(p => box.l < p.r && box.r > p.l && box.t < p.b && box.b > p.t)) {
            mid = pt;
            placedTags.push(box);
            break;
          }
        }
      }
      const isHot = activeChain ? activeChain.hotEdges.has(e.id) : false;
      const isDim = activeChain ? !isHot : false;
      const cls = `${e.tone} ${isHot ? 'is-hot' : ''} ${isDim ? 'is-dim' : ''}`;
      return `
        <g class="rf-g-edge-group ${cls}" data-edge-id="${esc(e.id)}" data-from="${esc(e.from)}" data-to="${esc(e.to)}">
          <path class="rf-g-edge-base" d="${d}"/>
          <path class="rf-g-edge-flow" d="${d}"/>
          <circle class="rf-g-dot" cx="${x1}" cy="${y1}" r="3.2"/>
          <circle class="rf-g-dot" cx="${x2}" cy="${y2}" r="3.2"/>
          ${e.label ? `
            <g class="rf-g-edge-tag" transform="translate(${mid.x}, ${mid.y})">
              <rect x="${-(pillW / 2)}" y="-9.5" width="${pillW}" height="19" rx="9.5"/>
              <text text-anchor="middle" dy="3.5">${esc(e.label)}</text>
            </g>
          ` : ''}
        </g>
      `;
    }).join('');

    const nodeHtml = g.nodes.map(n => {
      const isSel = activeSel && activeSel.id === n.id;
      const isHot = activeChain ? activeChain.hotNodes.has(n.id) : false;
      const isDim = activeChain ? !isHot : false;
      const isFolded = graphState.collapsed.has(n.id);
      const shareNum = parseInt(String(n.share || '').replace(/[^\d]/g, ''), 10);
      const showExpand = n.childCount > 0 && n.tier < graphState.maxDepth && n.tier > 0;

      return `
        <div class="rf-g-node ${n.role} ${isSel ? 'is-selected' : ''} ${isHot ? 'is-hot' : ''} ${isDim ? 'is-dim' : ''}"
             data-gnode="${esc(n.id)}"
             style="left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${n.h}px"
             role="button" tabindex="0" aria-label="${esc(n.name)}">
          <div class="rf-g-node-top">
            <span class="rf-g-node-country">${flagSvg(n.country)}<span>${esc(n.country)}</span></span>
            <span class="rf-g-node-trades tabular">${esc(formatGraphMetric(n, graphState.sortMetric))}</span>
          </div>
          <div class="rf-g-node-name" title="${esc(n.name)}">${esc(n.name)}</div>
          <div class="rf-g-node-foot">
            ${n.role === 'buyer' ? `
              <span class="rf-g-share-pill amber">${esc(n.share)}</span>
              <button type="button" class="rf-g-mini-add ${n.added ? 'added' : ''}" data-action="add-rel" data-id="${lead.id}" data-idx="${n.rawIdx}" ${n.added ? 'disabled' : ''}>${n.added ? '✓ 已加入' : '+ 加入'}</button>
            ` : n.role === 'supplier' && !isNaN(shareNum) ? `
              <div class="rf-g-share-bar"><i style="width:${Math.min(100, shareNum)}%"></i></div>
              <span class="rf-g-share-txt tabular">${esc(n.share)}</span>
            ` : `
              <span class="rf-g-share-pill">${esc(n.share || n.latest)}</span>
            `}
          </div>
          ${showExpand ? `
            <button type="button" class="rf-g-expand-btn ${isFolded ? 'folded' : ''}" data-gaction="toggle-branch" data-nid="${esc(n.id)}" title="${isFolded ? '展开下级穿透节点' : '折叠下级节点'}">
              ${isFolded ? `+${n.childCount}` : '‹'}
            </button>
          ` : ''}
        </div>
      `;
    }).join('');

    const inspectorHtml = activeSel ? `
      <div class="rf-g-inspector" role="region" aria-label="选中节点详情">
        <div class="rf-g-insp-main">
          <div class="flex items-center gap-8 wrap">
            <span class="rf-tag ${activeSel.role === 'buyer' || activeSel.role === 'origin' ? 'rf-tag-amber' : 'rf-tag-green'}">${esc(activeSel.roleLabel)}</span>
            <strong style="font-size:14.5px;color:var(--rf-ink)">${esc(activeSel.name)}</strong>
            <span class="rf-g-node-country">${flagSvg(activeSel.country)}<span>${esc(activeSel.country)}</span></span>
          </div>
          <div class="rf-g-insp-insight">${esc(activeSel.insight)}</div>
          <div class="rf-g-insp-meta">
            <span>主营品类：<b>${esc(activeSel.productFocus || '—')}</b></span>
            <span>HS：<b>${esc(activeSel.hs || '—')}</b></span>
            <span>贸易金额：<b class="tabular">${esc(formatGraphMetric(activeSel, 'amountUsd'))}</b></span>
            <span>贸易次数：<b class="tabular">${activeSel.trades} 次</b></span>
            <span>贸易重量：<b class="tabular">${esc(formatGraphMetric(activeSel, 'weightKg'))}</b></span>
            <span>最近提单：<b class="tabular">${esc(activeSel.latest || '—')}</b></span>
          </div>
        </div>
        <div class="rf-g-insp-acts">
          ${activeSel.role === 'buyer' ? `
            <button type="button" class="rf-btn rf-btn-sm ${activeSel.added ? 'rf-btn-soft' : 'rf-btn-dark'} rf-btn-pill" data-action="add-rel" data-id="${lead.id}" data-idx="${activeSel.rawIdx}" ${activeSel.added ? 'disabled' : ''}>${activeSel.added ? '✓ 已加入线索池' : '+ 加入潜在客户'}</button>
          ` : ''}
          <button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" data-gaction="clear-sel">取消选中</button>
        </div>
      </div>
    ` : `
      <div class="rf-g-hint-bar">
        <span>悬停任意节点高亮上下游穿透链路 · 点击节点查看贸易洞察与一键加入线索池 · 拖动画布平移 / 右上角缩放</span>
      </div>
    `;

    return `
      <div class="rf-g-shell" id="rf-rel-graph-root" data-lead-id="${esc(lead.id)}">
        <div class="rf-g-head-bar">
          <div class="flex items-center gap-8 wrap">
            <span class="rf-tag">上游供应商 <b class="tabular">${r.upstreamCount}</b></span>
            <span class="rf-tag rf-tag-amber">关联采购商 <b class="tabular">${r.downstreamCount}</b></span>
            <div class="rf-g-sort-pill">
              <label for="rf-g-sort-sel">排序与卡片指标</label>
              <select id="rf-g-sort-sel" data-gaction="set-sort">
                <option value="amountUsd" ${graphState.sortMetric === 'amountUsd' ? 'selected' : ''}>贸易金额</option>
                <option value="trades" ${graphState.sortMetric === 'trades' ? 'selected' : ''}>贸易次数</option>
                <option value="weightKg" ${graphState.sortMetric === 'weightKg' ? 'selected' : ''}>贸易重量</option>
                <option value="latest" ${graphState.sortMetric === 'latest' ? 'selected' : ''}>最近贸易时间</option>
              </select>
            </div>
            <div class="rf-g-depth-pills" role="group" aria-label="穿透层级">
              ${[1, 2, 3].map(d => `
                <button type="button" class="rf-g-depth-btn ${graphState.maxDepth === d ? 'active' : ''}" data-gaction="set-depth" data-depth="${d}">${d === 3 ? '全部 3 层' : `穿透 ${d} 层`}</button>
              `).join('')}
            </div>
          </div>

          <div class="flex items-center gap-8">
            <div class="rf-g-zoom-bar">
              <button type="button" data-gaction="zoom-out" title="缩小" aria-label="缩小">−</button>
              <span class="tabular" id="rf-g-zoom-pct">${Math.round(graphState.zoom * 100)}%</span>
              <button type="button" data-gaction="zoom-in" title="放大" aria-label="放大">+</button>
              <button type="button" data-gaction="zoom-fit" title="适应画布" style="padding:0 8px;width:auto;font-size:11.5px">适应</button>
            </div>
            <div class="rf-g-mode-seg">
              <button type="button" class="rf-g-mode-btn active" data-action="set-rel" data-mode="graph">穿透图谱</button>
              <button type="button" class="rf-g-mode-btn" data-action="set-rel" data-mode="list">完整列表</button>
            </div>
          </div>
        </div>

        <div class="rf-g-viewport" id="rf-g-viewport">
          <div class="rf-g-stage" id="rf-g-stage" style="width:${g.stageW}px;height:${g.stageH}px;transform:translate(${graphState.tx}px, ${graphState.ty}px) scale(${graphState.zoom})">
            <!-- Column Lane Guides & Headers -->
            ${colHeaders.filter(h => g.columns[h.idx].length > 0).map(h => `
              <div class="rf-g-lane" style="left:${g.COL_X[h.idx] - 10}px;width:${g.NODE_W + 20}px;height:${g.stageH - 16}px">
                <div class="rf-g-lane-head ${h.tone}">
                  <span>${h.title}</span>
                  <b class="tabular">${h.count}</b>
                </div>
              </div>
            `).join('')}

            <!-- Smooth Bezier Flow Edges -->
            <svg class="rf-g-svg" width="${g.stageW}" height="${g.stageH}" viewBox="0 0 ${g.stageW} ${g.stageH}" aria-hidden="true">
              ${svgEdges}
            </svg>

            <!-- Interactive Entity Nodes -->
            ${nodeHtml}
          </div>

          ${inspectorHtml}
        </div>
      </div>
    `;
  }

  /* In-place 60fps hover highlighting, drag-to-pan, smooth zoom & node selection */
  let bound = false;
  function bindRelationGraphEvents(getActiveLead, rerender) {
    if (bound) return;
    bound = true;

    let dragging = false;
    let dragStartX = 0, dragStartY = 0, baseTx = 0, baseTy = 0;

    function applyStageTransform(smooth) {
      const stage = document.getElementById('rf-g-stage');
      if (!stage) return;
      stage.classList.toggle('smooth-move', !!smooth);
      stage.style.transform = `translate(${graphState.tx}px, ${graphState.ty}px) scale(${graphState.zoom})`;
      const pct = document.getElementById('rf-g-zoom-pct');
      if (pct) pct.textContent = `${Math.round(graphState.zoom * 100)}%`;
    }

    function applyHoverChain(nodeId) {
      const root = document.getElementById('rf-rel-graph-root');
      if (!root) return;
      const lead = getActiveLead();
      if (!lead) return;
      const g = buildGraphModel(lead);
      const targetId = nodeId || graphState.selectedId;
      const nodesEl = root.querySelectorAll('.rf-g-node');
      const edgesEl = root.querySelectorAll('.rf-g-edge-group');
      if (!targetId) {
        nodesEl.forEach(el => { el.classList.remove('is-hot', 'is-dim'); });
        edgesEl.forEach(el => { el.classList.remove('is-hot', 'is-dim'); });
        return;
      }
      const { hotNodes, hotEdges } = getChainIds(targetId, g.edges);
      nodesEl.forEach(el => {
        const hot = hotNodes.has(el.dataset.gnode);
        el.classList.toggle('is-hot', hot);
        el.classList.toggle('is-dim', !hot);
      });
      edgesEl.forEach(el => {
        const hot = hotEdges.has(el.dataset.edgeId);
        el.classList.toggle('is-hot', hot);
        el.classList.toggle('is-dim', !hot);
      });
    }

    document.addEventListener('pointerover', (e) => {
      const nodeEl = e.target.closest?.('.rf-g-node');
      if (nodeEl && document.getElementById('rf-rel-graph-root')) {
        applyHoverChain(nodeEl.dataset.gnode);
      }
    });

    document.addEventListener('pointerout', (e) => {
      const nodeEl = e.target.closest?.('.rf-g-node');
      if (nodeEl && !nodeEl.contains(e.relatedTarget) && document.getElementById('rf-rel-graph-root')) {
        applyHoverChain(null);
      }
    });

    document.addEventListener('pointerdown', (e) => {
      const vp = e.target.closest?.('#rf-g-viewport');
      if (!vp) return;
      if (e.target.closest('.rf-g-node') || e.target.closest('.rf-g-inspector') || e.target.closest('button')) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      baseTx = graphState.tx;
      baseTy = graphState.ty;
      vp.classList.add('grabbing');
    });

    document.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      graphState.tx = Math.round(baseTx + (e.clientX - dragStartX));
      graphState.ty = Math.round(baseTy + (e.clientY - dragStartY));
      applyStageTransform(false);
    });

    document.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      document.getElementById('rf-g-viewport')?.classList.remove('grabbing');
    });

    document.addEventListener('wheel', (e) => {
      const vp = e.target.closest?.('#rf-g-viewport');
      if (!vp) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.08 : -0.08;
      graphState.zoom = Math.max(0.6, Math.min(1.38, Number((graphState.zoom + delta).toFixed(2))));
      applyStageTransform(true);
    }, { passive: false });

    document.addEventListener('click', (e) => {
      const actBtn = e.target.closest?.('[data-gaction]');
      if (actBtn) {
        const ga = actBtn.dataset.gaction;
        if (ga === 'set-depth') {
          graphState.maxDepth = Number(actBtn.dataset.depth) || 3;
          graphState.collapsed.clear();
          graphState.tx = 12; graphState.ty = 6;
          graphState.zoom = graphState.maxDepth === 1 ? 1.02 : graphState.maxDepth === 2 ? 0.94 : 0.86;
          rerender();
        } else if (ga === 'toggle-branch') {
          const nid = actBtn.dataset.nid;
          if (graphState.collapsed.has(nid)) graphState.collapsed.delete(nid);
          else graphState.collapsed.add(nid);
          rerender();
        } else if (ga === 'zoom-in') {
          graphState.zoom = Math.min(1.38, Number((graphState.zoom + 0.12).toFixed(2)));
          applyStageTransform(true);
        } else if (ga === 'zoom-out') {
          graphState.zoom = Math.max(0.6, Number((graphState.zoom - 0.12).toFixed(2)));
          applyStageTransform(true);
        } else if (ga === 'zoom-fit') {
          const vp = document.getElementById('rf-g-viewport');
          const stage = document.getElementById('rf-g-stage');
          if (vp && stage) {
            const sw = parseFloat(stage.style.width) || 980;
            const fit = Math.max(0.72, Math.min(1.02, Number(((vp.clientWidth - 28) / sw).toFixed(2))));
            graphState.zoom = fit;
          } else graphState.zoom = 0.92;
          graphState.tx = 14; graphState.ty = 8;
          applyStageTransform(true);
        } else if (ga === 'clear-sel') {
          graphState.selectedId = null;
          rerender();
        }
        return;
      }

      // Click a node card (not its inner button) -> select & open frosted inspector
      const nodeEl = e.target.closest?.('.rf-g-node');
      if (nodeEl && !e.target.closest('button')) {
        const nid = nodeEl.dataset.gnode;
        graphState.selectedId = graphState.selectedId === nid ? null : nid;
        rerender();
      }
    });

    document.addEventListener('change', (e) => {
      const sel = e.target.closest?.('[data-gaction="set-sort"]');
      if (sel) {
        graphState.sortMetric = sel.value || 'amountUsd';
        rerender();
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. REDESIGNED 订阅与用量 (Warm Editorial Billing Cockpit w/ Radial Meters)
     -------------------------------------------------------------------------- */
  function ringGauge(pct, tone, uid) {
    const r = 25;
    const c = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    const offset = (c * (1 - clamped / 100)).toFixed(2);
    const track = tone === 'teal' ? '#e5f1ec' : '#f3ece0';
    const c1 = tone === 'teal' ? '#2ba87f' : '#ffb13c';
    const c2 = tone === 'teal' ? '#177554' : '#e6840e';
    return `
      <div class="rf-ring-wrap">
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="rf-ring-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${c1}"/>
              <stop offset="100%" stop-color="${c2}"/>
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="${r}" fill="none" stroke="${track}" stroke-width="6"/>
          <circle cx="32" cy="32" r="${r}" fill="none" stroke="url(#rf-ring-${uid})" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset}"/>
        </svg>
        <div class="rf-ring-val tabular">${clamped}%</div>
      </div>
    `;
  }

  function buildDailyUsageCells() {
    const weeks = 24;
    const total = weeks * 7;
    const base = new Date(2026, 11, 2); // 2026-12-02
    const lvText = ['无使用', '低用量', '常规用量', '较活跃', '高峰用量'];
    const cells = [];
    let activeDays = 0;
    for (let i = total - 1; i >= 0; i--) {
      const d = new Date(base.getTime() - i * 86400000);
      const dow = d.getDay();
      const seed = ((i * 37 + dow * 13 + 7) * 2654435761) >>> 0;
      const r = (seed % 100);
      let lv = 0;
      if (dow === 0 || dow === 6) {
        lv = r < 68 ? 0 : r < 90 ? 1 : 2;
      } else {
        lv = r < 18 ? 0 : r < 44 ? 1 : r < 72 ? 2 : r < 90 ? 3 : 4;
      }
      if (i < 5 && dow !== 0 && dow !== 6) lv = Math.max(lv, i === 0 ? 3 : 2);
      if (lv > 0) activeDays++;
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      cells.push({ date: `${mm}/${dd}`, lv, desc: lvText[lv] });
    }
    return { cells, activeDays, weeks };
  }

  function renderSubscriptionView(DATA, state, ico) {
    const u = DATA.user;
    const rec = DATA.orders[0];
    const ann = state.billingCycle === 'annual';
    const hm = buildDailyUsageCells();

    return `
      <div class="rf-wrap" style="gap:16px">
        <div class="rf-page-head">
          <h1 class="rf-page-title">订阅与用量</h1>
          <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="nav" data-view="orders">${ico('receipt')} 订单记录</button>
        </div>

        <!-- Hero Billing Grid (Dual Percentage Quota + Codex-Style Daily Usage Heatmap) -->
        <div class="rf-sub-top-grid">
          <section class="rf-sub-value-card" data-annotate="sub-quota-card" data-annotate-label="订阅余量与每日用量热力图">
            <div class="flex items-center justify-between wrap" style="gap:12px">
              <div class="flex items-center wrap" style="gap:10px">
                <span class="rf-plan-dark-pill">${esc(u.plan)}<span>年付版</span></span>
                <span class="rf-sub-save-pill">已享年付 8 折</span>
                <span class="muted tabular" style="font-size:12.5px">有效至 ${esc(u.dates.serviceEnd.split(' ')[0])}</span>
              </div>
              <span class="muted tabular" style="font-size:12.5px">进行中项目 <b style="color:var(--rf-ink)">${DATA.projects.length}/${u.slotLimit}</b></span>
            </div>

            <div class="rf-sub-hero-body">
              <!-- Left: Dual Percentage-Only Quota Rings (Original Plan + Bonus) -->
              <div class="rf-sub-dual-pct">
                <div class="rf-sub-pct-row">
                  ${ringGauge(u.planQuotaPct, 'amber', 'monthly')}
                  <div class="rf-sub-pct-meta">
                    <strong>套餐额度剩余</strong>
                    <span class="rf-sub-pct-sub tabular">${esc(u.dates.periodEnd.split(' ')[0].slice(5))} 自动刷新</span>
                  </div>
                </div>
                <div class="rf-sub-pct-row">
                  ${ringGauge(u.bonusQuotaPct, 'teal', 'bonus')}
                  <div class="rf-sub-pct-meta">
                    <strong>赠送额度剩余</strong>
                    <span class="rf-sub-pct-sub tabular">优先抵扣 · ${esc(u.dates.bonusEnd.split(' ')[0].slice(5))} 到期</span>
                  </div>
                </div>
              </div>

              <!-- Right: Codex-Style Daily Usage Activity Squares -->
              <div class="rf-sub-heatmap-panel" data-annotate="sub-daily-heatmap" data-annotate-label="每日用量热力方格">
                <div class="rf-hm-head">
                  <span class="rf-hm-title">每日用量</span>
                  <span id="rf-hm-readout" class="rf-hm-readout">近 ${hm.weeks} 周活跃 ${hm.activeDays} 天</span>
                </div>
                <div class="rf-hm-grid" role="img" aria-label="近 ${hm.weeks} 周每日额度使用热力图">
                  ${hm.cells.map(c => `<span class="rf-hm-cell lv-${c.lv}" data-hm-day="${c.date}" data-hm-desc="${c.desc}" title="${c.date} · ${c.desc}"></span>`).join('')}
                </div>
                <div class="rf-hm-foot">
                  <span>悬停方格查看当日活跃度</span>
                  <span class="rf-hm-legend" aria-hidden="true">
                    <span>少</span>
                    <i style="background:#f0eee8"></i>
                    <i style="background:#fde6c2"></i>
                    <i style="background:#f6be6c"></i>
                    <i style="background:#e88b22"></i>
                    <i style="background:#b84f0a"></i>
                    <span>多</span>
                  </span>
                </div>
              </div>
            </div>
          </section>

          <!-- Right: Clean CDK & Recent Order Cards (Left Small Icons Removed) -->
          <div class="rf-sub-right-stack">
            <section class="rf-cdk-compact">
              <div class="flex items-center justify-between gap-8">
                <div>
                  <strong style="font-size:14.5px;display:block;line-height:1.25">兑换额度（CDK）</strong>
                  <span class="muted" style="font-size:11.5px">全项目共用，不改变套餐服务期</span>
                </div>
                <button type="button" class="rf-link" style="font-size:12px" data-action="toggle-cdk">记录 (${DATA.cdkHistory.length})</button>
              </div>
              <form id="rf-cdk-form" class="rf-cdk-pill-form">
                <input id="rf-cdk-input" value="${esc(state.cdkInput)}" placeholder="输入 CDK 码（如 RF-PRO-2026）" aria-label="CDK 兑换码">
                <button type="submit" class="rf-btn rf-btn-sm rf-btn-dark" style="height:32px;border-radius:9px;padding:0 13px" ${state.cdkInput.trim().length < 6 ? 'disabled' : ''}>兑换</button>
              </form>
              ${state.cdkOpen && DATA.cdkHistory.length ? `<div class="flex-col gap-6">${DATA.cdkHistory.map(h => `<div class="rf-kv mono" style="padding:7px 10px;font-size:11.5px">${esc(h.code)} · +${h.credits.toLocaleString()} 额度</div>`).join('')}</div>` : ''}
            </section>

            <section class="rf-recent-order-mini">
              <div class="flex items-center justify-between gap-8">
                <div>
                  <strong style="font-size:13.5px;display:block;line-height:1.25">${esc(rec.plan)}</strong>
                  <span class="muted tabular" style="font-size:11.5px;display:inline-flex;align-items:center;gap:5px">${renderPayChannelInline(rec.channel, rec.provider)}<span>· ${esc(rec.createdAt.split(' ')[0])}</span></span>
                </div>
                <span class="rf-tag rf-tag-green" style="height:21px;font-size:11px">${esc(rec.statusLabel)}</span>
              </div>
              <div class="flex items-baseline justify-between gap-8" style="padding-top:4px;border-top:1px dashed rgba(23,26,31,0.08)">
                <strong class="din" style="font-size:20px">${esc(rec.amount)}</strong>
                <button type="button" class="rf-link" style="font-size:12px" data-action="nav" data-view="orders">账单与发票 →</button>
              </div>
            </section>
          </div>
        </div>

        <!-- Plans Comparison Header -->
        <div class="flex items-center justify-between wrap gap-12" style="margin-top:2px">
          <div>
            <strong style="font-size:17px">套餐方案对比</strong>
            <span class="muted" style="font-size:12.5px;margin-left:8px">支持随时补差升级，升级立即生效</span>
          </div>
          <div class="rf-cycle-seg" role="tablist" aria-label="计费周期">
            <button type="button" role="tab" aria-selected="${!ann}" class="rf-cycle-btn ${!ann ? 'active' : ''}" data-action="set-cycle" data-c="monthly">月付</button>
            <button type="button" role="tab" aria-selected="${ann}" class="rf-cycle-btn ${ann ? 'active' : ''}" data-action="set-cycle" data-c="annual">年付 <span class="rf-save-badge">省 20%</span></button>
          </div>
        </div>

        <div class="rf-plans-grid">
          ${DATA.plans.map(pl => {
            const cur = pl.id === 'pro';
            const recm = pl.id === 'promax';
            const pr = ann ? pl.annualPrice : pl.monthlyPrice;
            let lbl = '选择方案', dis = false, cls = 'rf-btn-dark', tip = '';
            if (pl.id === 'free' || pl.id === 'starter') { lbl = '当前套餐高于此档'; dis = true; cls = ''; }
            else if (pl.id === 'pro') { lbl = ann ? '立即续费' : '当前为 Pro 年付'; dis = !ann; cls = ann ? 'rf-btn-orange' : ''; tip = ann ? '' : '年付期内暂不支持转月付'; }
            else if (pl.id === 'promax') { lbl = ann ? '补差升级' : '切至年付补差升级'; cls = ann ? 'rf-btn-dark' : 'rf-btn-soft'; tip = ann ? '' : '升级保持年付周期生效'; }
            return `
              <div class="rf-plan-card ${cur ? 'current' : ''} ${recm ? 'recommended' : ''}">
                <div class="flex items-center justify-between gap-6">
                  <strong style="font-size:17px">${esc(pl.name)}</strong>
                  ${cur ? `<span class="rf-tag rf-tag-amber">当前套餐</span>` : recm ? `<span class="rf-tag" style="background:#17231d;color:#fff">团队推荐</span>` : ''}
                </div>
                <div>
                  <span class="din" style="font-size:30px">${pr === 0 ? '免费' : `¥${pr}`}</span>
                  ${pr > 0 ? `<span class="muted" style="font-size:12.5px"> / 月</span>` : ''}
                  ${ann && pl.monthlyPrice > pl.annualPrice ? `<del class="muted" style="font-size:12px;margin-left:5px">¥${pl.monthlyPrice}</del>` : ''}
                </div>
                <div style="font-size:12.5px;line-height:1.5">
                  <b style="color:var(--rf-ink)">${esc(pl.quota)}</b>${pl.bonus ? `<span class="muted"> · ${esc(pl.bonus)}</span>` : ''}
                  <div class="muted" style="margin-top:2px;font-size:12px">${esc(pl.model)} · ${esc(pl.slots)}</div>
                </div>
                <div class="rf-plan-divider"></div>
                <ul class="rf-plan-ul">${pl.features.map(ft => `<li>${ico('check')} <span>${esc(ft)}</span></li>`).join('')}</ul>
                <button type="button" class="rf-btn rf-btn-pill ${cls}" style="width:100%" data-action="plan-go" data-id="${pl.id}" ${dis ? 'disabled' : ''}>${lbl}</button>
                ${tip ? `<small class="muted" style="text-align:center;font-size:11.5px">${tip}</small>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <section class="rf-topup-banner">
          <div class="flex items-center gap-12">
            <span class="rf-ico-chip teal" style="width:38px;height:38px;border-radius:11px">${ico('plus')}</span>
            <div>
              <div class="flex items-center gap-8 wrap">
                <strong style="font-size:15px">额外额度包 · 补充包 Plus</strong>
                <span class="rf-tag rf-tag-green">长期有效</span>
              </div>
              <div class="muted" style="font-size:12.5px;margin-top:2px">一次性到账 <b style="color:var(--rf-ink)">100,000</b> 额度，全项目通用，在赠送与月度额度之后消耗。</div>
            </div>
          </div>
          <div class="flex items-center gap-16">
            <span class="din" style="font-size:26px">¥339</span>
            <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="buy-topup">立即购买</button>
          </div>
        </section>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     4. REDESIGNED 个人设置 (Structured 2-Column Linear/Vercel Account Settings)
     -------------------------------------------------------------------------- */
  function renderSettingsView(DATA, state, ico, initialsStr) {
    const u = DATA.user;
    const tab = state.settingsTab || 'profile';
    const prefs = state.prefs || { confirmBeforeSend: true, autoTranslateZh: false, notifyReplies: true };

    let panelHtml = '';
    if (tab === 'profile') {
      panelHtml = `
        <form id="rf-set-profile" class="rf-set-card">
          <div class="rf-set-card-head">
            <div>
              <h2>基本资料与时区偏好</h2>
              <p>更新账户对外显示名称、通知邮箱与工作台默认时区。</p>
            </div>
            <span class="rf-tag rf-tag-green">已同步</span>
          </div>

          <div class="rf-set-rows">
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>账户身份与登录 ID</strong>
                <small>系统自动生成，用于登录校验且不可修改。</small>
              </div>
              <div class="rf-set-row-ctrl stretch">
                <span class="rf-avatar" style="width:38px;height:38px;font-size:13px">${esc(initialsStr)}</span>
                <div style="min-width:0">
                  <div class="flex items-center gap-8">
                    <span class="mono" style="font-weight:600;color:var(--rf-ink)">${esc(u.username)}</span>
                    <span class="rf-tag" style="height:20px;font-size:11px">不可修改</span>
                  </div>
                  <span class="muted" style="font-size:11.5px">绑定手机 +86 ${esc(u.phone)}</span>
                </div>
                <button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" style="margin-left:auto" data-action="copy" data-text="${esc(u.username)}">${ico('copy')} 复制 ID</button>
              </div>
            </div>

            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>显示名称</strong>
                <small>显示在左下角账户栏与外发签名记录中。</small>
              </div>
              <div class="rf-set-row-ctrl stretch">
                <input class="rf-input" name="displayName" value="${esc(u.displayName)}" placeholder="输入显示名称">
              </div>
            </div>

            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>联系邮箱</strong>
                <small>用于接收账单凭证、名单导出与异常提醒。</small>
              </div>
              <div class="rf-set-row-ctrl stretch">
                <input class="rf-input" type="email" name="email" value="${esc(u.email)}" placeholder="name@company.com">
              </div>
            </div>

            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>默认时区</strong>
                <small>控制邮件定时触达、提单日期及账单时间戳。</small>
              </div>
              <div class="rf-set-row-ctrl stretch">
                <select class="rf-select" name="timezone">
                  ${['Asia/Shanghai (UTC+8)', 'Asia/Singapore (UTC+8)', 'America/Los_Angeles (UTC-8)', 'America/New_York (UTC-5)', 'Europe/London (UTC+0)'].map(tz => `<option ${u.timezone === tz ? 'selected' : ''}>${tz}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <div class="rf-set-card-foot">
            <span class="muted" style="font-size:12px">保存后将实时同步至所有活跃项目工作区。</span>
            <button type="submit" class="rf-btn rf-btn-dark rf-btn-pill">保存更改</button>
          </div>
        </form>

        <!-- Compact Quick-Jump Overview Card for Security & Archives -->
        <section class="rf-set-card">
          <div class="rf-set-card-head">
            <div>
              <h2>账户安全与归档速览</h2>
              <p>快捷查看当前登录绑定状态与归档项目数量。</p>
            </div>
          </div>
          <div class="rf-set-rows">
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>登录手机号与密码</strong>
                <small>+86 ${esc(u.phone)} · 已启用短信验证与密码登录</small>
              </div>
              <div class="rf-set-row-ctrl">
                <span class="rf-tag rf-tag-green">保护中</span>
                <button type="button" class="rf-btn rf-btn-sm" data-action="set-stab" data-tab="security">前往安全设置 →</button>
              </div>
            </div>
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>已归档客户开发项目</strong>
                <small>当前共 ${DATA.archivedProjects.length} 个归档项目，随时可一键恢复至左侧工作区。</small>
              </div>
              <div class="rf-set-row-ctrl">
                <button type="button" class="rf-btn rf-btn-sm" data-action="set-stab" data-tab="workspace">管理偏好与归档 →</button>
              </div>
            </div>
          </div>
        </section>
      `;
    } else if (tab === 'security') {
      panelHtml = `
        <section class="rf-set-card">
          <div class="rf-set-card-head">
            <div>
              <h2>登录方式与设备状态</h2>
              <p>管理已绑定的登录手机号并检查当前活跃会话。</p>
            </div>
          </div>
          <div class="rf-set-rows">
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>绑定手机号</strong>
                <small>用于接收登录验证码与改密安全校验。</small>
              </div>
              <div class="rf-set-row-ctrl">
                <span class="tabular" style="font-weight:600">+86 ${esc(u.phone)}</span>
                <span class="rf-tag rf-tag-green">已绑定</span>
                <button type="button" class="rf-btn rf-btn-sm" data-action="open-chphone">更换手机号</button>
              </div>
            </div>
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>当前登录设备</strong>
                <small>macOS · Chrome 桌面端 · 刚刚活跃</small>
              </div>
              <div class="rf-set-row-ctrl">
                <span class="rf-tag rf-tag-green">本机在线</span>
              </div>
            </div>
          </div>
        </section>

        <form id="rf-set-pw" class="rf-set-card">
          <div class="rf-set-card-head">
            <div>
              <h2>修改登录密码</h2>
              <p>需先验证绑定手机号，新密码至少 8 位且包含数字。</p>
            </div>
          </div>
          <div class="rf-set-rows">
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>改密短信验证码</strong>
                <small>将发送 6 位验证码至 +86 ${esc(u.phone)}</small>
              </div>
              <div class="rf-set-row-ctrl stretch">
                <input class="rf-input" style="max-width:210px" name="otp" maxlength="6" placeholder="输入 6 位验证码">
                <button type="button" class="rf-btn" style="height:39px;flex-shrink:0" data-action="send-set-otp" ${state.settingsOtpCountdown > 0 ? 'disabled' : ''}>${state.settingsOtpCountdown > 0 ? `${state.settingsOtpCountdown}s` : '获取验证码'}</button>
              </div>
            </div>
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>设置新密码</strong>
                <small>建议同时包含字母与数字以提高安全性。</small>
              </div>
              <div class="rf-set-row-ctrl stretch">
                <input class="rf-input" type="password" name="newPw" placeholder="至少 8 位，包含数字">
              </div>
            </div>
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>确认新密码</strong>
                <small>再次输入上方新密码以确保一致。</small>
              </div>
              <div class="rf-set-row-ctrl stretch">
                <input class="rf-input" type="password" name="confirmPw" placeholder="再次输入新密码">
              </div>
            </div>
          </div>
          <div class="rf-set-card-foot">
            <span class="muted" style="font-size:12px">更新密码后，其他已登录设备将自动退出。</span>
            <button type="submit" class="rf-btn rf-btn-dark rf-btn-pill">更新密码</button>
          </div>
        </form>
      `;
    } else if (tab === 'workspace') {
      panelHtml = `
        <section class="rf-set-card">
          <div class="rf-set-card-head">
            <div>
              <h2>工作台操作偏好</h2>
              <p>自定义开发信复核、列表翻译与站内提醒规则。</p>
            </div>
          </div>
          <div class="rf-set-rows">
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>发信前人工确认</strong>
                <small>Agent 起草完单封或批量邮件后，需你确认才正式发出。</small>
              </div>
              <div class="rf-set-row-ctrl">
                <button type="button" role="switch" aria-checked="${!!prefs.confirmBeforeSend}" class="rf-switch ${prefs.confirmBeforeSend ? 'on' : ''}" data-action="toggle-pref" data-pref="confirmBeforeSend" aria-label="发信前人工确认"><i></i></button>
              </div>
            </div>
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>潜在客户默认展示中文简介</strong>
                <small>自动将海外买家的英文企业介绍切换为中文阅读态。</small>
              </div>
              <div class="rf-set-row-ctrl">
                <button type="button" role="switch" aria-checked="${!!prefs.autoTranslateZh}" class="rf-switch ${prefs.autoTranslateZh ? 'on' : ''}" data-action="toggle-pref" data-pref="autoTranslateZh" aria-label="默认展示中文简介"><i></i></button>
              </div>
            </div>
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>采购商回复与任务暂停提醒</strong>
                <small>客户回信或采集批次暂停等待确认时，在顶栏公告中心提示。</small>
              </div>
              <div class="rf-set-row-ctrl">
                <button type="button" role="switch" aria-checked="${!!prefs.notifyReplies}" class="rf-switch ${prefs.notifyReplies ? 'on' : ''}" data-action="toggle-pref" data-pref="notifyReplies" aria-label="回复与暂停提醒"><i></i></button>
              </div>
            </div>
          </div>
        </section>

        <section class="rf-set-card">
          <div class="rf-set-card-head">
            <div>
              <h2>已归档项目（${DATA.archivedProjects.length}）</h2>
              <p>归档项目不占用活跃项目槽位，恢复后保留完整对话与客户名单。</p>
            </div>
            <span class="muted tabular" style="font-size:12px">活跃槽位 ${DATA.projects.length}/${u.slotLimit}</span>
          </div>
          ${DATA.archivedProjects.length ? `
            <div class="rf-set-rows">
              ${DATA.archivedProjects.map(it => `
                <div class="rf-set-row">
                  <div class="rf-set-row-lbl">
                    <strong>${esc(it.name)}</strong>
                    <small>候选企业 ${it.counts?.all || 0} 家 · 更新于 ${esc(it.lastUpdated || '近期')}</small>
                  </div>
                  <div class="rf-set-row-ctrl">
                    <button type="button" class="rf-btn rf-btn-sm rf-btn-soft" data-action="restore-proj" data-id="${it.id}">恢复至工作区</button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div style="padding:32px 22px;text-align:center">
              <span class="muted" style="font-size:13px">当前暂无已归档项目。你可以在左侧工作区项目菜单「···」中选择归档。</span>
            </div>
          `}
        </section>
      `;
    } else {
      panelHtml = `
        <section class="rf-set-card danger">
          <div class="rf-set-card-head">
            <div>
              <h2 style="color:var(--rf-red)">永久注销账户</h2>
              <p>此操作不可撤销，请务必先导出需要保留的潜在客户名单与历史订单发票。</p>
            </div>
          </div>
          <div class="rf-set-rows">
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>注销后将清除</strong>
                <small>企业画像资料、所有客户开发会话、潜在客户池、跟进草稿及关联邮箱配置。</small>
              </div>
              <div class="rf-set-row-ctrl">
                <span class="rf-tag rf-tag-red">不可恢复</span>
              </div>
            </div>
            <div class="rf-set-row">
              <div class="rf-set-row-lbl">
                <strong>当前有效订阅</strong>
                <small>Pro 年付服务有效至 ${esc(u.dates.serviceEnd.split(' ')[0])}，剩余 ${u.planQuotaLeft.toLocaleString()} 额度。</small>
              </div>
              <div class="rf-set-row-ctrl">
                <button type="button" class="rf-btn rf-btn-sm" data-action="nav" data-view="subscription">查看订阅详情</button>
              </div>
            </div>
          </div>
          <div class="rf-set-card-foot">
            <span class="muted" style="font-size:12px">点击右侧按钮后仍需手动输入 DELETE 二次确认。</span>
            <button type="button" class="rf-btn rf-btn-danger rf-btn-pill" data-action="open-del">申请注销账户</button>
          </div>
        </section>
      `;
    }

    return `
      <div class="rf-wrap" style="gap:16px">
        <div class="rf-page-head">
          <div>
            <h1 class="rf-page-title">个人设置</h1>
            <p class="rf-page-sub">管理个人资料、时区偏好、登录安全与工作区归档。</p>
          </div>
          <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="nav" data-view="agent-acquire">${ico('arrowLeft')} 返回 Agent</button>
        </div>

        <div class="rf-settings-grid">
          <!-- Left Sticky Settings Identity + Category Menu -->
          <aside class="rf-set-nav-col" aria-label="个人设置分类">
            <section class="rf-set-id-card">
              <div class="rf-set-id-top">
                <span class="rf-set-avatar-lg">${esc(initialsStr)}</span>
                <div style="min-width:0">
                  <strong class="truncate" style="display:block;font-size:14.5px">${esc(u.displayName)}</strong>
                  <span class="muted tabular" style="font-size:12px">+86 ${esc(u.phone)}</span>
                </div>
              </div>
              <div class="rf-set-id-meta">
                <span class="rf-tag rf-tag-green">${esc(u.plan)} 年付有效</span>
                <button type="button" class="rf-link" style="font-size:12px" data-action="nav" data-view="subscription">查看用量</button>
              </div>
            </section>

            <nav class="rf-set-menu" role="tablist" aria-label="设置分组">
              <button type="button" role="tab" aria-selected="${tab === 'profile'}" class="rf-set-tab ${tab === 'profile' ? 'active' : ''}" data-action="set-stab" data-tab="profile">
                ${ico('settings')}<span>基本资料与时区</span>
              </button>
              <button type="button" role="tab" aria-selected="${tab === 'security'}" class="rf-set-tab ${tab === 'security' ? 'active' : ''}" data-action="set-stab" data-tab="security">
                ${ico('check')}<span>账号与密码安全</span>
              </button>
              <button type="button" role="tab" aria-selected="${tab === 'workspace'}" class="rf-set-tab ${tab === 'workspace' ? 'active' : ''}" data-action="set-stab" data-tab="workspace">
                ${ico('archive')}<span>工作区与归档</span>
                ${DATA.archivedProjects.length > 0 ? `<span class="rf-set-tab-count tabular">${DATA.archivedProjects.length}</span>` : ''}
              </button>
              <div style="height:1px;background:var(--rf-line);margin:4px 6px"></div>
              <button type="button" role="tab" aria-selected="${tab === 'danger'}" class="rf-set-tab danger ${tab === 'danger' ? 'active' : ''}" data-action="set-stab" data-tab="danger">
                ${ico('trash')}<span>注销账户</span>
              </button>
            </nav>
          </aside>

          <!-- Right Focused Settings Content Column -->
          <div class="rf-set-panel">
            ${panelHtml}
          </div>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     5. ORIGINAL-FAITHFUL COMPANY DOSSIER OVERVIEW (概览)
     Preserves exact original fields, 3 summary tiles & bordered 基本信息 table!
     -------------------------------------------------------------------------- */
  function renderDetailOverview(lead, translated) {
    const webRaw = String(lead.website || '').trim();
    const hasWeb = webRaw && webRaw !== '—' && webRaw !== '-';
    const webHref = hasWeb ? (webRaw.startsWith('http') ? webRaw : `https://${webRaw}`) : '';
    const webCell = hasWeb
      ? `<a href="${esc(webHref)}" target="_blank" rel="noopener noreferrer">${esc(webRaw)}</a>`
      : '<span class="muted">—</span>';

    const priorityCls = lead.priority === 'excluded' ? 'excluded' : (!lead.verified ? 'pending' : '');

    return `
      <section class="rf-ov-priority-card">
        <div class="flex items-center justify-between wrap gap-8">
          <strong style="font-size:15.5px;color:var(--rf-ink)">匹配与开发优先级</strong>
          <span class="rf-ov-priority-pill ${priorityCls}">${esc(lead.priorityLabel || '优先线索')}</span>
        </div>
        <p style="margin:0;font-size:14px;color:var(--rf-ink);line-height:1.65">${esc(lead.matchReason || '命中已确认产品关键词或译词。采购资格以独立核验结果为准。')}</p>
        <div class="flex items-center gap-8 wrap muted" style="font-size:13px">
          <span>命中来源</span>
          <span class="rf-tag rf-tag-amber" style="height:24px;font-weight:600">${esc(lead.hitCategory || '—')}</span>
          <span>相关贸易 <b class="tabular" style="color:var(--rf-ink)">${lead.trades || 0}</b> 次 · 供应商 <b class="tabular" style="color:var(--rf-ink)">${lead.suppliers || 0}</b> 家 · 最近采购 <span class="tabular">${esc(lead.lastTrade || '—')}</span></span>
        </div>
      </section>

      <section class="rf-card">
        <div class="flex items-center justify-between wrap gap-8" style="margin-bottom:14px">
          <strong style="font-size:15.5px;color:var(--rf-ink)">企业档案</strong>
          <div class="flex items-center gap-12">
            <span class="muted" style="font-size:12px">企业数据源</span>
            <button type="button" class="rf-btn rf-btn-sm rf-btn-dark rf-btn-pill" data-action="one-click-fu" data-id="${esc(lead.id)}">一键触达该企业</button>
          </div>
        </div>

        <!-- Exact 3 Highlighted Match Tiles (2-Column Grid matching Original) -->
        <div class="rf-ov-tiles">
          <div class="rf-ov-tile warm">
            <small>命中来源</small>
            <strong>${esc(lead.hitCategory || '—')}</strong>
          </div>
          <div class="rf-ov-tile warm">
            <small>来源商品描述</small>
            <strong>${esc(lead.hitProduct || '—')}</strong>
          </div>
          <div class="rf-ov-tile">
            <small>HS 编码</small>
            <strong class="mono">${esc(lead.hsCode || '—')}</strong>
          </div>
        </div>

        <!-- Exact Bordered Enterprise 基本信息 Table -->
        <h3 class="rf-ov-sec-title">基本信息</h3>
        <div class="rf-dossier-kv-wrap">
          <table class="rf-dossier-kv-table">
            <tbody>
              <tr>
                <th>公司名称</th>
                <td colspan="3">
                  <span>${esc(lead.name)}</span>
                  ${lead.localName && lead.localName !== lead.name ? `<span class="muted" style="font-weight:400;margin-left:8px;font-size:12.5px">(${esc(lead.localName)})</span>` : ''}
                </td>
              </tr>
              <tr>
                <th>所在地</th>
                <td>${esc(lead.country)} · ${esc(lead.countryCode)}</td>
                <th>网址</th>
                <td>${webCell}</td>
              </tr>
              <tr>
                <th>运营状态</th>
                <td>${esc(lead.operatingStatus || '—')}</td>
                <th>机构类型</th>
                <td>${esc(lead.orgType || '—')}</td>
              </tr>
              <tr>
                <th>成立时间</th>
                <td class="tabular">${esc(lead.founded || '—')}</td>
                <th>企业规模</th>
                <td>${esc(lead.employees || '—')}</td>
              </tr>
              <tr>
                <th>地址</th>
                <td colspan="3">${esc(lead.address || '—')}</td>
              </tr>
              <tr>
                <th>所属行业</th>
                <td colspan="3">${esc(lead.industry || '—')}</td>
              </tr>
              <tr>
                <th>业务简介</th>
                <td colspan="3" style="font-weight:400;line-height:1.68">${esc(translated ? (lead.summaryZh || lead.summaryEn) : (lead.summaryEn || lead.summaryZh || '—'))}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  /* --------------------------------------------------------------------------
     6. REDESIGNED EMAIL OUTREACH AGENT STUDIO + 3 EXACT ORIGINAL OVERLAYS
     Preserves 100% of live ReachFox logic: 3 Tabs (邮件触达/收件箱/话术模板管理),
     Multi-Round Selector, Verification Progress Bar, Sample Draft Canvas,
     与 Agent 的对话 Copilot, Locked Round State, & All 3 Drawers/Modals!
     -------------------------------------------------------------------------- */
  function getActiveRound(DATA) {
    const fu = DATA.followup;
    const rounds = fu.rounds || [];
    return rounds.find(r => r.id === fu.activeRoundId) || rounds[0];
  }

  function countSendable(round) {
    if (!round) return 0;
    const selectedInList = (round.recipients || []).filter(r => r.status === 'selected' && r.email && r.email.trim()).length;
    return selectedInList + (round.extraSendableOffset || 0);
  }

  function getMissingVars(round, DATA) {
    if (!round) return [];
    const combined = `${round.subjectEn || ''} ${round.bodyEn || ''} ${round.subjectZh || ''} ${round.bodyZh || ''}`;
    const missing = [];
    if (combined.includes('{{sender_company}}') && !String(DATA.followup.senderCompany || '').trim()) {
      missing.push({ key: 'sender_company', label: '我方公司' });
    }
    if (combined.includes('{{sender_name}}') && !String(DATA.followup.senderName || '').trim()) {
      missing.push({ key: 'sender_name', label: '我方联系人' });
    }
    return missing;
  }

  function renderInterpolatedHtml(tpl, rec, DATA) {
    const safeRec = rec || { company: 'BEAUTY ELEMENT CO.', contact: 'Elena Morales' };
    const sComp = String(DATA.followup.senderCompany || '').trim();
    const sName = String(DATA.followup.senderName || '').trim();
    const parts = String(tpl || '').split(/(\{\{[a-z_]+\}\})/g);
    return parts.map(part => {
      if (part === '{{company}}' || part === '{{company_name}}') {
        return esc(safeRec.company || '目标企业');
      }
      if (part === '{{name}}' || part === '{{contact_name}}') {
        return esc(safeRec.contact || `${safeRec.company || '目标企业'} Team`);
      }
      if (part === '{{category}}') {
        return esc('hair extensions & wigs');
      }
      if (part === '{{sender_company}}') {
        return sComp ? esc(sComp) : `<span class="rf-var-chip-inline">我方公司 · 待填写</span>`;
      }
      if (part === '{{sender_name}}') {
        return sName ? esc(sName) : `<span class="rf-var-chip-inline">我方联系人 · 待填写</span>`;
      }
      return esc(part);
    }).join('');
  }

  function applyMailQuickRefinement(DATA, cmd) {
    const round = getActiveRound(DATA);
    if (!round || round.status === 'created') return false;
    const now = new Date();
    const tm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    round.chat.push({ role: 'user', text: cmd, time: tm });

    if (cmd.includes('简短')) {
      round.subjectEn = 'Remy Hair Extension Supply for {{company}} — {{sender_company}}';
      round.bodyEn = 'Dear {{name}},\n\nI\'m {{sender_name}} at {{sender_company}}. We supply salon-grade 100% Remy human hair wefts, tape-ins, and clip-ins with 20-set trial MOQs and 7-day fulfillment.\n\nOpen to a complimentary Color Ring sample kit and 2026 wholesale sheet?\n\nBest,\n{{sender_name}}\n{{sender_company}}';
      round.bodyZh = '{{company}} {{name}} 您好，\n\n我是 {{sender_company}} 的 {{sender_name}}。我们直供沙龙级 100% 真人发发帘、无痕胶片及发卡接发，支持 20 套小单试单与 7 天快发。\n\n方便为您寄出一套免费实体色板及 2026 B2B 批发价目表吗？';
      round.chat.push({ role: 'agent', text: '已按「简短一点」压缩至 3 段直切核心卖点（20 套起订 + 7 天快发），左侧样稿已同步更新。', time: tm });
    } else if (cmd.includes('目录')) {
      round.subjectEn = 'Direct Remy Hair Factory Intro for {{company}}';
      round.bodyEn = 'Dear {{name}},\n\nI\'m {{sender_name}} from {{sender_company}}. Saw {{company}}\'s active US hair extension sourcing and wanted to introduce our factory as a reliable backup supplier.\n\nWe focus on consistent multi-batch shade matching and zero-shedding reinforcement, with direct quotes tailored to your top-selling lengths and textures.\n\nHappy to share pricing on your current core SKUs if helpful.\n\nBest regards,\n{{sender_name}}\n{{sender_company}}';
      round.bodyZh = '{{company}} {{name}} 您好，\n\n我是 {{sender_company}} 的 {{sender_name}}。了解到贵司在美国接发市场采购稳定，特来引荐我方源头工厂作为备选供应链。\n\n我们注重多批次色差稳定与防掉发加固工艺，可直接按贵司主力长度与发质定向报价。如需比价，欢迎告知常规规格。';
      round.chat.push({ role: 'agent', text: '已移除产品目录与附件邀约，改为围绕贵司主力 SKU 定向报价，左侧样稿已更新。', time: tm });
    } else if (cmd.includes('规格')) {
      round.subjectEn = '14"–26" Double-Drawn Remy Hair Factory Specs — {{company}}';
      round.bodyEn = 'Dear {{name}},\n\nI\'m {{sender_name}} from {{sender_company}}. We manufacture salon-grade 100% cuticle-aligned Remy extensions across 32 matched shades:\n• Hand-tied & Genius Wefts (14"–26", 100g/bundle, double-drawn)\n• Invisible Seamless Tape-ins (40pcs/100g, medical-grade tape)\n• K-Tip & I-Tip Keratin Strands (Italian keratin bond)\n\nTrial orders start at 20 sets with 7–15 day dispatch. Would you like our Color Ring sample kit and wholesale sheet?\n\nBest regards,\n{{sender_name}}\n{{sender_company}}';
      round.bodyZh = '{{company}} {{name}} 您好，\n\n我是 {{sender_company}} 的 {{sender_name}}。我们直供 32 色沙龙级 100% 顺发毛鳞片真人发接发：\n• 手工发帘 / 无痕发帘（14"–26"，100g/束，双抽齐尾）\n• 隐形无痕胶片接发（40片/100g，医用级胶条）\n• 意大利角蛋白 K-Tip / I-Tip 接发\n\n支持 20 套小单试单与 7–15 天交付，欢迎回复索取实体色板与批发价目表。';
      round.chat.push({ role: 'agent', text: '已补充 14"–26" 规格、32 色与工艺参数要点，强化工厂源头专业度，左侧样稿已更新。', time: tm });
    } else {
      round.bodyEn = round.bodyEn.replace(/\n\nBest/, `\n\n[Refined per request: ${cmd}]\n\nBest`);
      round.chat.push({ role: 'agent', text: `已按「${cmd}」微调语气与表达结构，左侧样稿已更新。`, time: tm });
    }
    return true;
  }

  function syncZhToEnDraft(zhSub, zhBody) {
    const cleanSub = String(zhSub || '').trim();
    const cleanBody = String(zhBody || '').trim();

    /* 1. Subject correspondence */
    let subjectEn = 'Direct Supply Partnership for {{company}} — {{sender_company}}';
    if (cleanSub) {
      const hasSample = /样品|色板|寄样/.test(cleanSub);
      const hasQuote = /报价|价目|价格|折扣|优惠/.test(cleanSub);
      const hasFast = /交期|快发|现货|加急/.test(cleanSub);
      const hasOem = /定制|贴牌|OEM|ODM/i.test(cleanSub);
      const yr = (cleanSub.match(/20\d{2}/) || [])[0];
      if (hasSample && hasQuote) {
        subjectEn = `${yr ? yr + ' ' : ''}Sample Kit & Wholesale Pricing for {{company}} — {{sender_company}}`;
      } else if (hasSample) {
        subjectEn = `Complimentary Sample Kit for {{company}} — {{sender_company}}`;
      } else if (hasQuote) {
        subjectEn = `${yr ? yr + ' ' : ''}Factory-Direct Pricing for {{company}} — {{sender_company}}`;
      } else if (hasOem) {
        subjectEn = `OEM & Private-Label Supply for {{company}} — {{sender_company}}`;
      } else if (hasFast) {
        subjectEn = `Fast-Dispatch Factory Supply for {{company}} — {{sender_company}}`;
      } else if (/^[A-Za-z0-9\s\-—,&./{}]+$/.test(cleanSub)) {
        subjectEn = cleanSub;
      } else {
        subjectEn = `Direct Supply Partnership for {{company}} — {{sender_company}}`;
      }
    }

    /* 2. Paragraph-by-paragraph correspondence */
    const paras = cleanBody ? cleanBody.split(/\n{2,}/).map(p => p.trim()).filter(Boolean) : [];
    const out = [];

    paras.forEach((p, idx) => {
      if (idx === 0 && (/尊敬的|您好|你好/.test(p) || p.length <= 28 && /\{\{name\}\}|\{\{company\}\}/.test(p))) {
        out.push(/尊敬/.test(p) ? 'Dear {{name}},' : 'Hi {{name}},');
        return;
      }
      if (/^[A-Za-z0-9\s\-—,&./'"?!()%{}:;]+$/.test(p)) {
        out.push(p);
        return;
      }
      if (p.length <= 24 && /^(?:期待|盼复|感谢|静候|顺祝|祝好|谢谢|期待您的回复)/.test(p)) {
        out.push('Looking forward to your reply.');
        return;
      }

      const moq = p.match(/(\d+)\s*(?:套|件|束|pcs|个|起订)/i);
      const days = p.match(/(\d+(?:[–\-~]\d+)?)\s*天/);
      const discount = p.match(/(\d+(?:\.\d+)?)\s*折/);
      const hasFactory = /我是|工厂|直供|专注|源头|采购|备选|供应|品牌/.test(p);
      const hasOffer = /色板|样品|价目|报价|目录|视频|看厂|寄出|索取|试单|比价/.test(p);

      if (hasFactory && !(/^如方便|^欢迎|^方便/.test(p))) {
        const cat = /发帘|胶片|发卡|接发|假发|真人发/.test(p)
          ? 'salon-grade 100% Remy human hair extensions'
          : /农机|拖拉机/.test(p)
            ? 'agricultural machinery & parts'
            : /医美|美容仪/.test(p)
              ? 'medical aesthetic devices'
              : 'your core product lines';
        const perks = [];
        if (moq) perks.push(`${moq[1]}-set flexible trial MOQs`);
        if (days) perks.push(`${days[1]}-day dispatch`);
        if (/现货/.test(p)) perks.push('ready-to-ship inventory');
        if (/定制|贴牌|OEM|ODM/i.test(p)) perks.push('OEM / private-label customization');
        if (/质检|认证|色差|毛鳞片|工艺/.test(p)) perks.push('strict batch QC consistency');
        if (discount) perks.push(`introductory ${discount[1]}-off trial terms`);

        const intro = /我是/.test(p)
          ? `I'm {{sender_name}} from {{sender_company}}. `
          : '';
        const ctx = /了解到|近期|活跃|关注到/.test(p)
          ? `We noticed {{company}}'s active sourcing in ${cat} and would love to introduce our direct factory`
          : `We are a direct factory supplying ${cat}`;
        const tail = perks.length
          ? `, supporting ${perks.join(', ')}.`
          : ' as a reliable backup supplier.';
        out.push(intro + ctx + tail);
        return;
      }

      if (hasOffer) {
        const offers = [];
        if (/色板/.test(p)) offers.push(/免费/.test(p) ? 'a complimentary physical Color Ring' : 'our physical Color Ring');
        if (/样品|寄样/.test(p)) offers.push(/免费/.test(p) && !offers.length ? 'a complimentary sample kit' : 'a sample kit');
        if (/价目|报价|比价/.test(p)) offers.push('our 2026 B2B wholesale price sheet');
        if (/目录/.test(p)) offers.push('our latest product catalog');
        if (/视频|看厂/.test(p)) offers.push('a quick live factory video tour');
        if (discount) offers.push(`special ${discount[1]}-off first-order pricing`);
        if (!offers.length) offers.push('a sample kit and wholesale sheet');

        const offerStr = offers.length <= 2
          ? offers.join(' and ')
          : `${offers.slice(0, -1).join(', ')}, and ${offers[offers.length - 1]}`;
        const loc = /迈阿密|Miami/i.test(p) ? ' to Miami' : /加州|洛杉矶/i.test(p) ? ' to California' : /美国|北美/.test(p) ? ' to the US' : '';
        const when = /下周/.test(p) ? ' next week' : /本周|这周/.test(p) ? ' this week' : '';
        const extra = [];
        if (moq) extra.push(`MOQ starting at ${moq[1]} sets`);
        if (days) extra.push(`${days[1]}-day dispatch`);
        if (/现货/.test(p)) extra.push('ready-to-ship stock');
        if (/包邮|免运费/.test(p)) extra.push('free sample shipping');
        const extraStr = extra.length ? ` (${extra.join(', ')})` : '';
        out.push(`Would you be open to receiving ${offerStr}${loc}${when}${extraStr}?`);
        return;
      }

      /* Custom Chinese paragraph: preserve numbers/keywords + clear correspondence */
      const customBits = [];
      if (moq) customBits.push(`trial MOQ from ${moq[1]} units`);
      if (days) customBits.push(`${days[1]}-day lead time`);
      if (discount) customBits.push(`${discount[1]}-off first-order offer`);
      if (/包邮|免运费/.test(p)) customBits.push('free sample shipping');
      if (/现货/.test(p)) customBits.push('in-stock readiness');
      if (/质保|售后/.test(p)) customBits.push('after-sales quality guarantee');
      if (/定制|贴牌|OEM|ODM/i.test(p)) customBits.push('OEM / private-label support');
      if (/WhatsApp|微信|电话/i.test(p)) customBits.push('direct WhatsApp / phone follow-up');
      if (/展会/.test(p)) customBits.push('meeting at the upcoming trade show');
      if (customBits.length) {
        out.push(`We can also offer ${customBits.join(', ')} tailored to {{company}}'s needs.`);
      } else {
        out.push(`[Synced from CN draft: ${p}]`);
      }
    });

    if (!out.length) {
      out.push('Dear {{name}},', 'I\'m {{sender_name}} from {{sender_company}}. Would you be open to receiving our sample kit and wholesale sheet?');
    }
    const last = out[out.length - 1] || '';
    if (!/^Best/i.test(last)) {
      out.push('Best regards,\n{{sender_name}}\n{{sender_company}}');
    }

    return { subjectEn, bodyEn: out.join('\n\n') };
  }

  function renderSignatureHtml(em) {
    const mode = em.signatureMode || 'card';
    if (mode === 'text') {
      return `<div style="font-size:12.5px;color:var(--rf-ink-2);white-space:pre-line;line-height:1.6">${esc(em.signature || '')}</div>`;
    }
    if (mode === 'image') {
      return em.sigImage
        ? `<img src="${em.sigImage}" alt="发信签名" style="max-height:78px;max-width:100%;border-radius:8px;border:1px solid var(--rf-line)">`
        : `<div class="rf-sig-empty-slot">上传签名图片后将显示在这里</div>`;
    }
    const name = em.sigName || 'Matthew Chen';
    const initials = name.slice(0, 2).toUpperCase();
    return `
      <div class="rf-sig-card-rendered">
        <div class="rf-sig-monogram">${esc(initials)}</div>
        <div style="min-width:0">
          <div style="font-size:13px;font-weight:600;color:var(--rf-ink)">${esc(name)}${em.sigTitle ? ` <span style="font-weight:400;color:var(--rf-muted)">· ${esc(em.sigTitle)}</span>` : ''}</div>
          <div style="font-size:12px;color:var(--rf-ink-2)">${esc(em.sigCompany || 'LuxyHairExtension')}</div>
          <div class="mono" style="font-size:11.5px;color:var(--rf-muted)">${esc(em.address || 'matthew@reachfox.ai')}${em.sigContact ? ` · ${esc(em.sigContact)}` : ''}</div>
        </div>
      </div>
    `;
  }

  function renderOnboardingStepper(step) {
    const items = [
      { n: 1, label: '绑定邮箱' },
      { n: 2, label: '设计签名' },
      { n: 3, label: 'AI 写邮件' }
    ];
    return `
      <nav class="rf-stepper" aria-label="首次邮件触达步骤" data-annotate="onboard-stepper" data-annotate-label="首次触达三步进度条">
        ${items.map((it, idx) => {
          const done = step > it.n;
          const active = step === it.n;
          return `
            ${idx > 0 ? `<span class="rf-step-line ${done || active ? 'done' : ''}" aria-hidden="true"></span>` : ''}
            <span class="rf-step-node ${done ? 'done' : active ? 'active' : ''}">
              <span class="rf-step-num">${done ? '✓' : it.n}</span>
              <span>${it.label}</span>
            </span>
          `;
        }).join('')}
      </nav>
    `;
  }

  function renderEmailOutreachView(DATA, state, ico) {
    const fu = DATA.followup;
    const em = DATA.user.connectedEmail;
    const round = getActiveRound(DATA);
    const sendableCount = countSendable(round);
    const tab = ['outreach', 'inbox', 'templates'].includes(state.followupEmailTab) ? state.followupEmailTab : 'outreach';
    const unreadCount = (fu.inbox || []).filter(m => m.unread).length;

    const firstTargetLabel = round.totalCount === 1
      ? (round.recipients?.[0]?.company || '目标企业')
      : `${round.totalCount} 家候选企业`;

    let mainBody = '';

    /* ============================================================
       TAB 1: 写邮件 (Strict Flow: 1 Bind Email -> 2 Design Signature -> 3 AI Draft)
       ============================================================ */
    if (tab === 'outreach') {
      /* STEP 1: 首次未绑定发件邮箱 -> 绑定邮箱 */
      if (!em.connected) {
        const bindTab = state.onboardBindTab === 'assist' ? 'assist' : 'self';
        mainBody = `
          <div class="rf-onboard-wrap">
            ${renderOnboardingStepper(1)}
            <section class="rf-onboard-card" data-annotate="step-bind-email" data-annotate-label="步骤一：绑定发件邮箱">
              <div class="rf-onboard-head">
                <div>
                  <h2>先绑定一个发件邮箱</h2>
                  <p>绑定后即可设计签名，并由 AI 直接生成开发信。</p>
                </div>
                <span class="rf-target-context-pill">即将触达：${esc(firstTargetLabel)}</span>
              </div>

              <div class="rf-mail-top-tabs" style="align-self:flex-start">
                <button type="button" class="rf-mail-top-tab ${bindTab === 'self' ? 'active' : ''}" data-action="set-onboard-bind" data-val="self">已有邮箱</button>
                <button type="button" class="rf-mail-top-tab ${bindTab === 'assist' ? 'active' : ''}" data-action="set-onboard-bind" data-val="assist">请团队协助开通</button>
              </div>

              ${bindTab === 'self' ? `
                <div class="rf-oauth-grid">
                  <button type="button" class="rf-oauth-btn" data-action="onboard-quick-bind" data-prov="Google Mail" data-addr="matthew@luxyhairextension.com">
                    <strong>Google / Gmail</strong>
                    <span>一键 OAuth 授权</span>
                  </button>
                  <button type="button" class="rf-oauth-btn" data-action="onboard-quick-bind" data-prov="Microsoft 365" data-addr="sales@luxyhairextension.com">
                    <strong>Outlook / 365</strong>
                    <span>一键 OAuth 授权</span>
                  </button>
                  <button type="button" class="rf-oauth-btn" data-action="onboard-quick-bind" data-prov="Zoho Mail" data-addr="matthew@reachfox.ai">
                    <strong>Zoho Mail</strong>
                    <span>沿用企业发信通道</span>
                  </button>
                </div>

                <div class="rf-divider-or">或输入其他企业邮箱</div>

                <form id="rf-onboard-email-form" class="flex items-center gap-8 wrap">
                  <input class="rf-input grow" type="email" name="addr" placeholder="例如 sales@yourcompany.com" required style="min-width:220px">
                  <button type="submit" class="rf-btn rf-btn-dark rf-btn-pill">连接并下一步 →</button>
                </form>
              ` : `
                <form id="rf-onboard-assist-form" class="flex-col gap-12">
                  <div class="rf-kv-grid">
                    <div class="rf-field">
                      <label class="rf-label" for="rf-assist-domain">期望域名</label>
                      <input id="rf-assist-domain" class="rf-input" name="domain" placeholder="luxyhair-us.com" required>
                    </div>
                    <div class="rf-field">
                      <label class="rf-label" for="rf-assist-prefix">邮箱前缀</label>
                      <input id="rf-assist-prefix" class="rf-input" name="prefix" placeholder="sales" required>
                    </div>
                  </div>
                  <div class="flex items-center justify-between wrap gap-8">
                    <span class="muted" style="font-size:12px">提交后由 ReachFox 协助配置域名解析</span>
                    <button type="submit" class="rf-btn rf-btn-dark rf-btn-pill">提交申请</button>
                  </div>
                </form>
              `}
            </section>
          </div>
        `;
      } else if (!em.signatureReady) {
        /* STEP 2: 绑定完成后 -> 设计签名 */
        const sigMode = em.signatureMode || 'card';
        mainBody = `
          <div class="rf-onboard-wrap" style="max-width:820px">
            ${renderOnboardingStepper(2)}
            <section class="rf-onboard-card" data-annotate="step-design-sig" data-annotate-label="步骤二：设计发信签名">
              <div class="rf-onboard-head">
                <div>
                  <h2>设计你的发信签名</h2>
                  <p>发件邮箱 <span class="mono" style="color:var(--rf-ink)">${esc(em.address)}</span> 已连接，签名会自动附在开发信末尾。</p>
                </div>
                <span class="rf-target-context-pill">下一步：AI 为 ${esc(firstTargetLabel)} 写信</span>
              </div>

              <div class="rf-sig-grid">
                <div class="flex-col gap-12">
                  <div class="rf-mail-top-tabs" style="align-self:flex-start">
                    <button type="button" class="rf-mail-top-tab ${sigMode === 'card' ? 'active' : ''}" data-action="set-sig-mode" data-val="card">名片</button>
                    <button type="button" class="rf-mail-top-tab ${sigMode === 'text' ? 'active' : ''}" data-action="set-sig-mode" data-val="text">纯文字</button>
                    <button type="button" class="rf-mail-top-tab ${sigMode === 'image' ? 'active' : ''}" data-action="set-sig-mode" data-val="image">上传</button>
                  </div>

                  ${sigMode === 'card' ? `
                    <div class="rf-field">
                      <label class="rf-label" for="rf-sig-name">发件人姓名</label>
                      <input id="rf-sig-name" class="rf-input" data-sig-bind="sigName" value="${esc(em.sigName || '')}" placeholder="Matthew Chen">
                    </div>
                    <div class="rf-field">
                      <label class="rf-label" for="rf-sig-title">职位</label>
                      <input id="rf-sig-title" class="rf-input" data-sig-bind="sigTitle" value="${esc(em.sigTitle || '')}" placeholder="Export Sales">
                    </div>
                    <div class="rf-field">
                      <label class="rf-label" for="rf-sig-company">公司名称</label>
                      <input id="rf-sig-company" class="rf-input" data-sig-bind="sigCompany" value="${esc(em.sigCompany || '')}" placeholder="LuxyHairExtension">
                    </div>
                    <div class="rf-field">
                      <label class="rf-label" for="rf-sig-contact">官网或电话</label>
                      <input id="rf-sig-contact" class="rf-input" data-sig-bind="sigContact" value="${esc(em.sigContact || '')}" placeholder="www.luxyhairextension.com">
                    </div>
                  ` : sigMode === 'text' ? `
                    <div class="rf-field">
                      <label class="rf-label" for="rf-sig-raw">文字签名</label>
                      <textarea id="rf-sig-raw" class="rf-textarea" rows="5" data-sig-bind="signature">${esc(em.signature || '')}</textarea>
                    </div>
                  ` : `
                    <label class="rf-sig-upload-box" data-annotate="sig-upload-box" data-annotate-label="上传签名图片区域">
                      <span style="font-size:13.5px;font-weight:600;color:var(--rf-ink)">${em.sigImage ? '更换签名图片' : '点击上传签名图片'}</span>
                      <span class="muted" style="font-size:12px">支持 PNG / JPG / WebP，建议横版名片图</span>
                      <input type="file" accept="image/png,image/jpeg,image/webp" id="rf-sig-upload" style="display:none">
                    </label>
                    ${em.sigImage ? `
                      <div class="flex items-center justify-between" style="font-size:12px">
                        <span style="color:var(--rf-green)">✓ 已上传签名图</span>
                        <button type="button" class="rf-lite-text-op muted-op" data-action="clear-sig-img">移除图片</button>
                      </div>
                    ` : ''}
                  `}
                </div>

                <div class="rf-sig-preview-paper">
                  <span class="muted" style="font-size:12px">邮件末尾预览</span>
                  <div style="font-size:13px;color:var(--rf-muted);line-height:1.65">
                    …Would you be open to a quick sample kit review?<br><br>Best regards,
                  </div>
                  <div id="rf-sig-live-preview">${renderSignatureHtml(em)}</div>
                </div>
              </div>

              <div class="flex items-center justify-between wrap gap-10" style="padding-top:4px;border-top:1px solid var(--rf-line)">
                <button type="button" class="rf-btn rf-btn-ghost rf-btn-sm" data-action="onboard-back-bind">← 更换邮箱</button>
                <div class="flex items-center gap-8">
                  <button type="button" class="rf-btn rf-btn-ghost rf-btn-sm" data-action="onboard-finish-sig" data-skip="1">跳过</button>
                  <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="onboard-finish-sig">保存，让 AI 写邮件 →</button>
                </div>
              </div>
            </section>
          </div>
        `;
      } else {
        /* STEP 3: AI 直接生成邮件 (Light, Minimal, Zero Clutter) */
        const sendableRecs = (round.recipients || []).filter(r => r.status === 'selected' && r.email);
        const sampleRec = sendableRecs[0] || (round.recipients || [])[0] || { company: 'BEAUTY ELEMENT CO.', contact: 'Elena Morales', email: 'buyers@beautyelement.com' };
        const missingVars = getMissingVars(round, DATA);
        const isLocked = round.status === 'created';
        const showZh = !!state.mailShowZh;
        const isGen = !!state.aiMailGenerating;
        const showNudge = !isLocked && !isGen && !state.tplNudgeDismissed;

        mainBody = `
          <section class="rf-mail-bar-light" data-annotate="mail-control-bar" data-annotate-label="邮件轮次与主发送栏">
            <div class="flex items-center gap-8 wrap">
              <select id="rf-round-select" class="rf-round-select" style="height:32px;font-size:12.5px" data-action="select-round" aria-label="切换触达轮次">
                ${(fu.rounds || []).map(r => `<option value="${esc(r.id)}" ${r.id === round.id ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}
              </select>
              <button type="button" class="rf-lite-link" data-action="open-recs">
                收件人 <b class="tabular">${sendableCount}/${round.totalCount}</b>
              </button>
              <button type="button" class="rf-lite-link" data-action="nav-fu" data-ch="channels" title="管理发件邮箱与签名">
                <span class="mono" style="font-size:11.5px">${esc(em.address)}</span>
              </button>
            </div>
            <div class="flex items-center gap-8">
              ${!isLocked ? `<button type="button" class="rf-lite-link" data-action="ai-regen-draft">${ico('refresh')} 重写</button>` : ''}
              <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" style="height:34px;padding:0 16px" data-action="open-preview-mail" ${sendableCount === 0 || isGen ? 'disabled' : ''}>
                ${isLocked ? `查看已发 ${sendableCount} 封` : `预览并发送 (${sendableCount})`}
              </button>
            </div>
          </section>

          <section class="rf-mail-studio-light">
            <!-- Left: Pure Email Paper -->
            <div class="rf-paper-stage" data-annotate="mail-draft-paper" data-annotate-label="AI 邮件成稿区">
              <header class="rf-paper-head">
                <div class="flex items-center gap-8 wrap" style="min-width:0">
                  <span style="font-size:13px;font-weight:600;color:var(--rf-ink)">${esc(sampleRec.company)}</span>
                  ${sampleRec.email ? `<span class="mono muted" style="font-size:11.5px">${esc(sampleRec.email)}</span>` : ''}
                  ${isLocked ? '<span class="rf-tag rf-tag-green" style="height:20px;font-size:11px">已发送</span>' : ''}
                </div>
                <div class="flex items-center gap-6">
                  <button type="button" class="rf-zh-toggle-pill ${showZh ? 'active' : ''}" data-action="toggle-mail-zh" aria-pressed="${showZh}">${showZh ? '中文校对 · 已开启' : '开启中文校对'}</button>
                  ${!isLocked ? `<button type="button" class="rf-lite-link" data-action="open-edit-draft">${ico('edit')} 编辑</button>` : ''}
                </div>
              </header>

              ${isGen ? `
                <div class="rf-ai-skeleton" role="status">
                  <div style="font-size:13px;font-weight:600;color:var(--rf-ink)">AI 正在根据企业画像生成开发信…</div>
                  <div class="rf-skel-line" style="width:62%"></div>
                  <div class="rf-skel-line" style="width:92%"></div>
                  <div class="rf-skel-line" style="width:86%"></div>
                  <div class="rf-skel-line" style="width:74%"></div>
                </div>
              ` : `
                <div class="rf-paper-content">
                  ${missingVars.length > 0 && !isLocked ? `
                    <div class="flex items-center justify-between wrap gap-8" style="padding:7px 11px;border-radius:9px;background:#fff8eb;font-size:12px;color:#8c4f04">
                      <span>待补发件人信息：${missingVars.map(v => v.label).join('、')}</span>
                      <button type="button" class="rf-link" style="font-size:12px" data-action="open-preview-mail">去补全</button>
                    </div>
                  ` : ''}

                  ${showZh ? `
                    <section class="rf-paper-zh" data-annotate="mail-zh-proofread" data-annotate-label="开发信中文校对区">
                      <div class="rf-zh-proof-head">
                        <div class="flex items-center gap-8 wrap">
                          <span class="rf-zh-badge">中文校对</span>
                          <span class="muted" style="font-size:11.5px">确认中文意思无误，实际将发送下方英文原文</span>
                        </div>
                        ${!isLocked ? `<button type="button" class="rf-tpl-nudge-btn" data-action="open-edit-draft">改中文</button>` : ''}
                      </div>
                      ${round.subjectZh ? `<div class="rf-paper-zh-sub">${renderInterpolatedHtml(round.subjectZh, sampleRec, DATA)}</div>` : ''}
                      <div class="rf-paper-zh-body">${renderInterpolatedHtml(round.bodyZh, sampleRec, DATA)}</div>
                    </section>
                    <div class="rf-en-section-kicker">英文发送原文</div>
                  ` : ''}

                  <div class="rf-paper-subject">${renderInterpolatedHtml(round.subjectEn, sampleRec, DATA)}</div>
                  <div class="rf-paper-body">${renderInterpolatedHtml(String(round.bodyEn || '').replace(/\n+\{\{sender_name\}\}(?:\n+\{\{sender_company\}\})?\s*$/, ''), sampleRec, DATA)}</div>

                  <div class="rf-paper-sig">
                    ${renderSignatureHtml(em)}
                    <button type="button" class="rf-lite-text-op muted-op" data-action="open-step-sig">改签名</button>
                  </div>
                </div>

                ${showNudge ? `
                  <div class="rf-tpl-nudge" data-annotate="save-template-nudge" data-annotate-label="轻提示存入话术模板">
                    ${state.savedRoundToTpl === round.id
                      ? `<span style="color:var(--rf-green)">✓ 已存入「模板」，下次需要时可随时取用</span>`
                      : `<span>觉得这类写法不错？<button type="button" class="rf-tpl-nudge-btn" data-action="save-draft-to-tpl">存入话术模板</button></span>`}
                    <button type="button" class="rf-lite-text-op muted-op" style="font-size:13px;line-height:1" data-action="dismiss-tpl-nudge" aria-label="忽略提示">×</button>
                  </div>
                ` : ''}
              `}
            </div>

            <!-- Right: Calm Lightweight AI Copilot -->
            <aside class="rf-copilot-light" aria-label="AI 改稿对话" data-annotate="mail-ai-copilot" data-annotate-label="AI 改稿助手">
              <div class="rf-copilot-turns">
                ${round.chat.length ? round.chat.map(c => `
                  <div class="rf-mail-chat-bubble ${c.role === 'user' ? 'user' : 'agent'}">
                    <div>${esc(c.text)}</div>
                  </div>
                `).join('') : `
                  <div style="margin:auto 0;padding:12px 6px;text-align:center;color:var(--rf-muted);font-size:12.5px;line-height:1.6">
                    AI 已生成初稿。<br>想调短一点或换个切入点，直接说就行。
                  </div>
                `}

                ${isLocked ? `
                  <div class="rf-mail-locked-box">
                    <span class="rf-tag rf-tag-green">已创建发送任务</span>
                    <button type="button" class="rf-btn rf-btn-sm rf-btn-dark rf-btn-pill" data-action="go-sent-log">查看发件记录 →</button>
                  </div>
                ` : ''}
              </div>

              ${!isLocked ? `
                <div class="rf-copilot-dock">
                  <div class="rf-mail-quick-chips">
                    <button type="button" class="rf-mail-quick-chip" data-action="mail-quick" data-cmd="简短一点">简短一点</button>
                    <button type="button" class="rf-mail-quick-chip" data-action="mail-quick" data-cmd="突出产品规格">突出规格</button>
                    <button type="button" class="rf-mail-quick-chip" data-action="mail-quick" data-cmd="不要提目录">去目录直接问价</button>
                  </div>
                  <form id="rf-mail-chat-form" class="rf-mail-composer">
                    <textarea id="rf-mail-chat-input" rows="2" placeholder="告诉 AI 怎么改，比如：语气更轻松、强调 7 天交期…">${esc(state.mailChatInput || '')}</textarea>
                    <button type="submit" class="rf-btn rf-btn-sm rf-btn-dark" style="height:32px;border-radius:8px;flex-shrink:0" ${(state.mailChatInput || '').trim() ? '' : 'disabled'}>改稿</button>
                  </form>
                </div>
              ` : ''}
            </aside>
          </section>
        `;
      }
    } else if (tab === 'inbox') {
      /* ============================================================
         TAB 2: 收件箱与发件记录 (Clean Single Bar + Direct Reply)
         ============================================================ */
      const list = state.inboxTab === 'sent' ? fu.sent : fu.inbox;
      const cur = list.find(x => x.id === state.selectedMailId) || list[0];
      mainBody = `
        <div class="rf-mail-bar-light" data-annotate="inbox-bar" data-annotate-label="收件箱与发件记录切换">
          <div class="rf-mail-top-tabs">
            <button type="button" class="rf-mail-top-tab ${state.inboxTab !== 'sent' ? 'active' : ''}" data-action="set-itab" data-tab="inbox">收件箱 (${fu.inbox.length})</button>
            <button type="button" class="rf-mail-top-tab ${state.inboxTab === 'sent' ? 'active' : ''}" data-action="set-itab" data-tab="sent">发件记录 (${fu.sent.length})</button>
          </div>
          <div class="flex items-center gap-8">
            <span class="muted mono" style="font-size:12px">${esc(em.address || '未连接邮箱')}</span>
            <button type="button" class="rf-lite-link" data-action="refresh-inbox">${ico('refresh')} 同步</button>
          </div>
        </div>

        <div class="rf-inbox" data-annotate="inbox-main" data-annotate-label="邮件会话列表与阅读区">
          <div class="rf-inbox-list">
            ${list.length ? list.map(m => `
              <button type="button" class="rf-inbox-row ${cur && cur.id === m.id ? 'active' : ''}" data-action="sel-mail" data-id="${esc(m.id)}">
                <div class="flex items-center justify-between gap-8">
                  <div class="flex items-center gap-6" style="min-width:0;flex:1">
                    ${m.unread ? '<span class="rf-inbox-unread-dot" aria-label="未读"></span>' : ''}
                    <strong class="truncate" style="font-size:13px">${esc(m.company)}</strong>
                  </div>
                  <span class="muted tabular" style="font-size:11.5px;flex-shrink:0">${esc(m.time)}</span>
                </div>
                <div class="truncate" style="font-size:12.5px;font-weight:${m.unread ? '600' : '500'};color:var(--rf-ink)">${esc(m.subject)}</div>
                <div class="flex items-center justify-between gap-8">
                  <span class="muted truncate" style="font-size:11.5px;flex:1;min-width:0">${esc(m.from || m.to)}</span>
                  <span class="rf-tag ${m.tag === '退信提醒' ? 'rf-tag-red' : 'rf-tag-green'}" style="height:19px;font-size:11px;flex-shrink:0">${esc(m.tag || m.status)}</span>
                </div>
              </button>
            `).join('') : '<div style="padding:32px 18px;text-align:center" class="muted">暂无记录</div>'}
          </div>
          <div class="rf-inbox-read">
            ${cur ? `
              <div class="flex items-start justify-between wrap gap-10">
                <div style="min-width:0;flex:1">
                  <h3 style="margin:0;font-size:16px;word-break:break-word">${esc(cur.subject)}</h3>
                  <div class="muted" style="font-size:12px;margin-top:3px">${state.inboxTab === 'sent' ? `收件人：${esc(cur.to)}` : `发件人：${esc(cur.from)}`} · ${esc(cur.time)}</div>
                </div>
                <button type="button" class="rf-lite-link" data-action="copy" data-text="${esc(cur.body)}">${ico('copy')} 复制</button>
              </div>
              <div style="height:1px;background:var(--rf-line);flex-shrink:0"></div>
              <div style="white-space:pre-line;line-height:1.78;font-size:13.5px;color:var(--rf-ink-2);word-break:break-word;overflow-y:auto;flex:1;padding-bottom:14px">${esc(cur.body)}</div>
            ` : '<span class="muted" style="margin:auto">选择左侧邮件查看</span>'}
          </div>
        </div>
      `;
    } else {
      /* ============================================================
         TAB 3: 模板 (Lightweight, Quiet, On-Demand, Yet Real & Useful)
         ============================================================ */
      const list = fu.templates.filter(t => state.templateFilter === 'all' || t.channel === state.templateFilter);
      mainBody = `
        <div class="rf-mail-bar-light" data-annotate="templates-bar" data-annotate-label="话术模板筛选栏">
          <div class="rf-mail-top-tabs">
            ${[{ k: 'all', l: '全部' }, { k: 'email', l: '邮件' }, { k: 'whatsapp', l: 'WhatsApp' }, { k: 'linkedin', l: 'LinkedIn' }].map(c => `
              <button type="button" class="rf-mail-top-tab ${state.templateFilter === c.k ? 'active' : ''}" data-action="set-tfilter" data-ch="${c.k}">${c.l}</button>
            `).join('')}
          </div>
          <button type="button" class="rf-btn rf-btn-sm rf-btn-dark rf-btn-pill" data-action="open-new-tpl">${ico('plus')} 新建</button>
        </div>

        <div class="flex-col gap-10" data-annotate="templates-list" data-annotate-label="话术模板列表">
          ${list.length ? list.map(t => `
            <article class="rf-card rf-card-sm" style="padding:14px 16px">
              <div class="flex items-center justify-between wrap gap-8">
                <div class="flex items-center gap-8 wrap">
                  <strong style="font-size:14px">${esc(t.name)}</strong>
                  <span class="muted" style="font-size:12px">${esc(t.channel === 'email' ? '邮件' : t.channel === 'whatsapp' ? 'WhatsApp' : 'LinkedIn')} · ${esc(t.updated || '近期')}</span>
                </div>
                <div class="flex items-center gap-6">
                  <button type="button" class="rf-lite-text-op" data-action="open-edit-tpl" data-id="${esc(t.id)}">编辑</button>
                  <button type="button" class="rf-lite-text-op muted-op" data-action="del-tpl" data-id="${esc(t.id)}">删除</button>
                  ${t.channel === 'email'
                    ? `<button type="button" class="rf-lite-link" data-action="use-tpl-in-round" data-id="${esc(t.id)}">套用</button>`
                    : t.channel === 'whatsapp'
                      ? `<button type="button" class="rf-lite-link" data-action="use-tpl-wa" data-id="${esc(t.id)}">用于 WhatsApp</button>`
                      : `<button type="button" class="rf-lite-link" data-action="copy" data-text="${esc(t.body)}">复制</button>`}
                </div>
              </div>
              ${t.zhPreview ? `<div class="rf-tpl-zh-list-box">${esc(t.zhPreview)}</div>` : ''}
              <p style="margin:8px 0 0;font-size:12.5px;color:var(--rf-muted);white-space:pre-line;line-height:1.6">${esc(t.body)}</p>
            </article>
          `).join('') : `
            <div class="rf-card" style="text-align:center;padding:36px 20px">
              <span class="muted">暂无模板</span>
            </div>
          `}
        </div>
      `;
    }

    return `
      <div class="rf-wrap rf-wrap-wide">
        <div class="rf-mail-shell-light">
          <header class="rf-mail-top-light">
            <div class="flex items-center gap-12 wrap">
              <h1 style="margin:0;font-size:19px;font-weight:650">邮件触达</h1>
              <nav class="rf-mail-top-tabs" role="tablist" aria-label="邮件触达视图">
                <button type="button" role="tab" aria-selected="${tab === 'outreach'}" class="rf-mail-top-tab ${tab === 'outreach' ? 'active' : ''}" data-action="set-futab" data-tab="outreach">写邮件</button>
                <button type="button" role="tab" aria-selected="${tab === 'inbox'}" class="rf-mail-top-tab ${tab === 'inbox' ? 'active' : ''}" data-action="set-futab" data-tab="inbox">
                  收件箱${unreadCount > 0 ? `<span class="rf-mail-tab-badge tabular">${unreadCount}</span>` : ''}
                </button>
                <button type="button" role="tab" aria-selected="${tab === 'templates'}" class="rf-mail-top-tab is-quiet ${tab === 'templates' ? 'active' : ''}" data-action="set-futab" data-tab="templates">模板</button>
              </nav>
            </div>
            ${em.connected ? `
              <button type="button" class="rf-lite-text-op muted-op" data-action="reset-first-touch" title="重置为未绑定邮箱状态，便于重新体验首次触达流程">重走首次流程</button>
            ` : ''}
          </header>

          ${mainBody}
        </div>
      </div>
    `;
  }

  function renderEmailOverlays(DATA, state, ico) {
    if (!state.mailOverlay) return '';
    const fu = DATA.followup;
    const em = DATA.user.connectedEmail;
    const round = getActiveRound(DATA);
    if (!round) return '';
    const sendableList = (round.recipients || []).filter(r => r.status === 'selected' && r.email);
    const sendableCount = countSendable(round);
    const sampleRec = sendableList[0] || (round.recipients || [])[0] || { company: 'BEAUTY ELEMENT CO.', contact: 'Elena Morales', email: 'buyers@beautyelement.com' };

    /* Overlay 1: 编辑草稿 (Quiet on-demand template selector) */
    if (state.mailOverlay === 'edit-draft') {
      const emailTpls = (fu.templates || []).filter(t => t.channel === 'email');
      const enOpen = !!state.editDraftEnOpen;
      const cleanEnPreviewBody = String(round.bodyEn || '').replace(/\n+\{\{sender_name\}\}(?:\n+\{\{sender_company\}\})?\s*$/, '');

      return `
        <div class="rf-drawer-mask" data-backdrop="mail-overlay">
          <div class="rf-drawer" style="width:min(700px,94vw)" role="dialog" aria-modal="true" aria-label="编辑中文草稿并对应英文原文">
            <header class="rf-drawer-head">
              <div>
                <h2 style="font-size:17px;margin:0">编辑草稿</h2>
                <div class="muted" style="font-size:12px;margin-top:2px">直接修改中文内容，下方英文发送原文实时对应更新</div>
              </div>
              <div class="flex items-center gap-8">
                <select class="rf-round-select" style="height:31px;font-size:12px;color:var(--rf-muted)" data-action="apply-tpl-select" aria-label="从已有模板套用">
                  <option value="">套用已有模板…</option>
                  ${emailTpls.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}
                </select>
                <button type="button" class="rf-btn-ghost rf-btn-icon" data-action="close-mail-overlay" aria-label="关闭">${ico('x')}</button>
              </div>
            </header>

            <div class="rf-drawer-body" style="padding-bottom:20px">
              <!-- 主编辑区：中文草稿 -->
              <div class="rf-field" data-annotate="edit-zh-subject" data-annotate-label="中文草稿主题">
                <label class="rf-label" for="rf-ed-sub-zh">中文主题</label>
                <input id="rf-ed-sub-zh" class="rf-input" value="${esc(round.subjectZh || '')}" placeholder="输入中文主题，自动对应英文主题">
              </div>

              <div class="rf-field" data-annotate="edit-zh-body" data-annotate-label="中文草稿正文">
                <label class="rf-label" for="rf-ed-body-zh">中文正文</label>
                <textarea id="rf-ed-body-zh" class="rf-textarea" rows="7" placeholder="直接改写中文内容，例如修改起订量、交期或寄样方式…">${esc(round.bodyZh || '')}</textarea>
                <div class="rf-var-bar">
                  <button type="button" class="rf-var-btn" data-action="insert-var" data-var="{{company}}">+ 企业名</button>
                  <button type="button" class="rf-var-btn" data-action="insert-var" data-var="{{name}}">+ 联系人</button>
                  <button type="button" class="rf-var-btn" data-action="insert-var" data-var="{{sender_company}}">+ 我方公司</button>
                  <button type="button" class="rf-var-btn" data-action="insert-var" data-var="{{sender_name}}">+ 发件人</button>
                </div>
              </div>

              <!-- 对应英文发送原文（实时同步） -->
              <section id="rf-en-correspond-box" class="rf-en-correspond-box" data-annotate="edit-en-correspond" data-annotate-label="对应英文发送原文">
                <div class="flex items-center justify-between wrap gap-8">
                  <div class="flex items-center gap-8">
                    <strong style="font-size:13px;color:var(--rf-ink)">对应英文原文</strong>
                    <span id="rf-en-sync-badge" class="rf-sync-pill">${state.editDraftEnManual ? '已手动微调' : '已随中文同步'}</span>
                  </div>
                  <button type="button" class="rf-lite-text-op" data-action="toggle-en-fine">${enOpen ? '收起微调' : '微调英文'}</button>
                </div>

                ${enOpen ? `
                  <div class="rf-field">
                    <label class="rf-label" for="rf-ed-sub-en" style="font-size:12px;color:var(--rf-muted)">英文主题</label>
                    <input id="rf-ed-sub-en" class="rf-input" style="background:#ffffff;height:36px;font-size:13px" value="${esc(round.subjectEn || '')}">
                  </div>
                  <div class="rf-field">
                    <label class="rf-label" for="rf-ed-body-en" style="font-size:12px;color:var(--rf-muted)">英文正文</label>
                    <textarea id="rf-ed-body-en" class="rf-textarea" rows="6" style="background:#ffffff;font-size:13px">${esc(round.bodyEn || '')}</textarea>
                  </div>
                ` : `
                  <div id="rf-ed-en-sub-preview" class="rf-en-preview-sub">${renderInterpolatedHtml(round.subjectEn || '', sampleRec, DATA)}</div>
                  <div id="rf-ed-en-body-preview" class="rf-en-preview-body">${renderInterpolatedHtml(cleanEnPreviewBody, sampleRec, DATA)}</div>
                `}
              </section>
            </div>

            <footer style="padding:12px 22px;border-top:1px solid var(--rf-line);background:#ffffff;display:flex;align-items:center;justify-content:flex-end;gap:8px">
              <button type="button" class="rf-btn rf-btn-ghost rf-btn-sm" data-action="close-mail-overlay">取消</button>
              <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="save-draft">保存并同步原文</button>
            </footer>
          </div>
        </div>
      `;
    }

    /* Overlay 2: 发送前预览与确认 */
    if (state.mailOverlay === 'preview-mail') {
      const safeIdx = sendableList.length ? (state.previewRecIdx % sendableList.length) : 0;
      const curRec = sendableList[safeIdx] || sampleRec;
      const missingVars = getMissingVars(round, DATA);
      const isLocked = round.status === 'created';
      const canCreate = !isLocked && sendableCount > 0 && missingVars.length === 0;

      return `
        <div class="rf-drawer-mask" data-backdrop="mail-overlay">
          <div class="rf-drawer" style="width:min(760px,94vw)" role="dialog" aria-modal="true" aria-label="发送前预览">
            <header class="rf-drawer-head">
              <div>
                <h2 style="font-size:17px;margin:0">预览并发送（${sendableCount} 封）</h2>
              </div>
              <button type="button" class="rf-btn-ghost rf-btn-icon" data-action="close-mail-overlay" aria-label="关闭">${ico('x')}</button>
            </header>

            <div class="rf-drawer-body" style="padding-bottom:20px">
              <div class="flex items-center justify-between wrap gap-8">
                <select id="rf-prev-rec-sel" class="rf-round-select" style="min-width:240px;height:32px" data-action="select-prev-rec">
                  ${sendableList.map((r, i) => `<option value="${i}" ${i === safeIdx ? 'selected' : ''}>${esc(r.company)} · ${esc(r.email)}</option>`).join('')}
                </select>
                <div class="flex items-center gap-8">
                  <span class="muted tabular" style="font-size:12px">${safeIdx + 1} / ${Math.max(1, sendableList.length)}</span>
                  <button type="button" class="rf-lite-link" data-action="preview-next" ${sendableList.length <= 1 ? 'disabled' : ''}>下一封 →</button>
                </div>
              </div>

              ${missingVars.length > 0 ? `
                <div class="rf-card rf-card-sm flex-col gap-10" style="background:#fffaf0;border-color:#efd19e">
                  <strong style="font-size:13px">先补全我方发件人信息</strong>
                  <div class="rf-kv-grid">
                    <div class="rf-field">
                      <label class="rf-label" for="rf-var-scomp">我方公司</label>
                      <input id="rf-var-scomp" class="rf-input" value="${esc(fu.senderCompany || '')}" placeholder="LuxyHairExtension">
                    </div>
                    <div class="rf-field">
                      <label class="rf-label" for="rf-var-sname">我方联系人</label>
                      <input id="rf-var-sname" class="rf-input" value="${esc(fu.senderName || '')}" placeholder="Matthew Chen">
                    </div>
                  </div>
                </div>
              ` : ''}

              ${round.bodyZh ? `
                <section class="rf-paper-zh">
                  <div class="rf-zh-proof-head">
                    <span class="rf-zh-badge">中文校对</span>
                    <span class="muted" style="font-size:11.5px">发送前再核对一遍中文意思</span>
                  </div>
                  ${round.subjectZh ? `<div class="rf-paper-zh-sub">${renderInterpolatedHtml(round.subjectZh, curRec, DATA)}</div>` : ''}
                  <div class="rf-paper-zh-body">${renderInterpolatedHtml(round.bodyZh, curRec, DATA)}</div>
                </section>
              ` : ''}

              <article class="rf-paper-stage">
                <div class="rf-paper-content">
                  <div class="muted" style="font-size:12px">
                    发件人 <span class="mono" style="color:var(--rf-ink)">${esc(em.address)}</span> → 收件人 <span class="mono" style="color:var(--rf-ink)">${esc(curRec.email)}</span>
                  </div>
                  <div class="rf-paper-subject">${renderInterpolatedHtml(round.subjectEn, curRec, DATA)}</div>
                  <div class="rf-paper-body">${renderInterpolatedHtml(String(round.bodyEn || '').replace(/\n+\{\{sender_name\}\}(?:\n+\{\{sender_company\}\})?\s*$/, ''), curRec, DATA)}</div>
                  <div class="rf-paper-sig">${renderSignatureHtml(em)}</div>
                </div>
              </article>
            </div>

            <footer style="padding:12px 22px;border-top:1px solid var(--rf-line);background:#ffffff;display:flex;align-items:center;justify-content:space-between;gap:10px">
              <button type="button" class="rf-btn rf-btn-ghost rf-btn-sm" data-action="open-edit-draft" ${isLocked ? 'disabled' : ''}>返回修改</button>
              <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" id="rf-create-task-btn" data-action="create-send-task" ${canCreate ? '' : 'disabled'}>
                ${isLocked ? '已建立发送任务' : `确认发送 ${sendableCount} 封`}
              </button>
            </footer>
          </div>
        </div>
      `;
    }

    /* Overlay 3: 本轮收件人核对 */
    if (state.mailOverlay === 'recipients') {
      const q = String(state.recSearch || '').trim().toLowerCase();
      const allRecs = round.recipients || [];
      const filtered = q ? allRecs.filter(r => `${r.company} ${r.contact} ${r.email}`.toLowerCase().includes(q)) : allRecs;
      const pageSize = 5;
      const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      const curPage = Math.max(1, Math.min(totalPages, state.recPage || 1));
      const pageRows = filtered.slice((curPage - 1) * pageSize, curPage * pageSize);

      return `
        <div class="rf-modal-mask" data-backdrop="mail-overlay">
          <div class="rf-modal" style="width:min(700px,94vw)" role="dialog" aria-modal="true" aria-label="本轮收件人">
            <div class="rf-modal-head">
              <h3>收件人（可发 ${sendableCount} / ${round.totalCount}）</h3>
              <button type="button" class="rf-btn-ghost rf-btn-icon" data-action="close-mail-overlay" aria-label="关闭">${ico('x')}</button>
            </div>

            <div class="rf-modal-body" style="padding:14px 20px">
              <div class="rf-search-pill" style="width:min(300px,100%)">
                <input id="rf-rec-search" type="search" value="${esc(state.recSearch || '')}" placeholder="搜索企业或邮箱…">
              </div>

              <div class="rf-dossier-kv-wrap">
                ${pageRows.length ? pageRows.map(r => {
                  const isLockedRound = round.status === 'created';
                  const isEd = !isLockedRound && state.editingRecId === r.id;
                  const ready = r.status === 'selected' && r.email;
                  return `
                    <div class="rf-rec-row" style="flex-direction:column;align-items:stretch;gap:8px">
                      <div class="flex items-center justify-between wrap gap-8">
                        <div style="min-width:0;flex:1">
                          <strong style="font-size:13.5px">${esc(r.company)}</strong>
                          <div class="muted mono" style="font-size:12px;margin-top:2px">${esc(r.email || '缺邮箱')}</div>
                        </div>
                        ${isLockedRound
                          ? `<span class="muted" style="font-size:12px">已锁定</span>`
                          : `<button type="button" class="rf-lite-link" data-action="toggle-rec-edit" data-rid="${esc(r.id)}">${isEd ? '收起' : '编辑'}</button>`}
                      </div>
                      ${isEd ? `
                        <form data-rec-form="${esc(r.id)}" style="display:flex;align-items:flex-end;flex-wrap:wrap;gap:8px;padding:10px;border-radius:10px;background:#faf9f6">
                          <div class="rf-field" style="flex:1 1 140px"><label class="rf-label">联系人</label><input class="rf-input" style="height:32px" name="contact" value="${esc(r.contact || '')}"></div>
                          <div class="rf-field" style="flex:1.4 1 190px"><label class="rf-label">邮箱</label><input class="rf-input" style="height:32px" type="email" name="email" value="${esc(r.email || '')}"></div>
                          <button type="submit" class="rf-btn rf-btn-sm rf-btn-dark" style="height:32px">保存</button>
                          ${ready ? `<button type="button" class="rf-lite-text-op muted-op" data-action="disable-rec" data-rid="${esc(r.id)}">跳过</button>` : ''}
                        </form>
                      ` : ''}
                    </div>
                  `;
                }).join('') : '<div style="padding:24px;text-align:center" class="muted">无匹配企业</div>'}
              </div>
            </div>

            <div class="rf-modal-foot" style="justify-content:space-between;align-items:center">
              <div class="flex items-center gap-8">
                <button type="button" class="rf-btn rf-btn-sm" data-action="rec-prev" ${curPage <= 1 ? 'disabled' : ''}>上一页</button>
                <span class="muted tabular" style="font-size:12px">${curPage} / ${totalPages}</span>
                <button type="button" class="rf-btn rf-btn-sm" data-action="rec-next" ${curPage >= totalPages ? 'disabled' : ''}>下一页</button>
              </div>
              <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="close-mail-overlay">完成</button>
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  /* --------------------------------------------------------------------------
     7. ORIGINAL-FAITHFUL COMPANY PROFILE VIEW (我的企业画像 / 企业资料)
     Matches live ReachFox section order, 3-column grouped fields, 7-dimension
     evidence breakdown, 12-row field sources table, library, crawl results,
     and collapsible manual editor — visually refined without structural bloat.
     -------------------------------------------------------------------------- */
  function renderProfileView(proj, sc, state, ico, buildingSvg) {
    const p = proj.profile || {};
    const score = sc.score;
    const r = 74;
    const arcLen = Math.PI * r;
    const clampedPct = Math.max(0.03, Math.min(1, score / 100));
    const dashOffset = (arcLen * (1 - clampedPct)).toFixed(2);
    // Calculate amber tip dot coordinates along semi-circle (center 100,98, r=74, from 180deg to 0deg)
    const theta = Math.PI * (1 - clampedPct);
    const dotX = (100 + r * Math.cos(theta)).toFixed(1);
    const dotY = (98 - r * Math.sin(theta)).toFixed(1);

    const productsArr = (p.productsList && p.productsList.length)
      ? p.productsList
      : (p.products ? p.products.split(/[,，、/]/).map(s => s.trim()).filter(Boolean) : []);
    const seriesArr = (p.seriesList && p.seriesList.length) ? p.seriesList : [];
    const specsArr = (p.specsList && p.specsList.length) ? p.specsList : [];
    const deliveryArr = (p.deliveryList && p.deliveryList.length)
      ? p.deliveryList
      : (p.moqCapacity ? p.moqCapacity.split(/[；;]/).map(s => s.trim()).filter(Boolean) : []);
    const customerArr = (p.customerTypesList && p.customerTypesList.length)
      ? p.customerTypesList
      : (p.customerTypes ? p.customerTypes.split(/[,，、]/).map(s => s.trim()).filter(Boolean) : []);

    const emptyCopy = '待补充，可让 Agent 帮你整理';
    const hasWeb = p.website && p.website.trim();
    const webHref = hasWeb ? (p.website.startsWith('http') ? p.website : `https://${p.website}`) : '';

    // 7-dimension evidence breakdown (scales realistically as user completes fields/files)
    const isDefaultLuxy = p.companyName === 'LuxyHairExtension' && !p.country && (!p.files || p.files.length === 0) && !p.exportMarkets;
    const dims = isDefaultLuxy ? [
      { k: '企业主体与数字身份', v: 6, max: 10 },
      { k: '产品、型号与技术参数', v: 6.6, max: 20 },
      { k: '标准、认证与检测', v: 0, max: 20 },
      { k: '产能、交付与商务条件', v: 2.4, max: 15 },
      { k: '出口市场与项目案例', v: 0, max: 15 },
      { k: 'ICP 与获客可用度', v: 2.4, max: 15 },
      { k: '证据治理质量', v: 3, max: 5 }
    ] : [
      { k: '企业主体与数字身份', v: p.country ? 10 : 6, max: 10 },
      { k: '产品、型号与技术参数', v: Math.min(20, 6.6 + (p.files?.length || 0) * 6), max: 20 },
      { k: '标准、认证与检测', v: p.certifications ? 12 : (p.files?.length ? 8 : 0), max: 20 },
      { k: '产能、交付与商务条件', v: p.moqCapacity ? 10 : 2.4, max: 15 },
      { k: '出口市场与项目案例', v: p.exportMarkets ? 10 : 0, max: 15 },
      { k: 'ICP 与获客可用度', v: p.customerTypes ? 10 : 2.4, max: 15 },
      { k: '证据治理质量', v: Math.min(5, 3 + (p.files?.length || 0)), max: 5 }
    ];

    const hostLabel = hasWeb ? p.website.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] : '官网';
    const fieldSourceRows = [
      { f: '企业名称', val: p.companyName, src: p.companyName ? `本次对话 / ${hostLabel} · 网页正文` : '—' },
      { f: '企业官网', val: p.website, src: p.website ? '此前保存的企业信息' : '—' },
      { f: '所在国家 / 地区', val: p.country, src: p.country ? '手动补充' : '—' },
      { f: '主营产品', val: productsArr.join(' · '), src: productsArr.length ? `${hostLabel} · 网页正文 / 产品页面正文` : '—' },
      { f: '核心优势', val: p.advantages, src: p.advantages ? `${hostLabel} · 网页正文` : '—' },
      { f: '目标客户类型', val: customerArr.join(' · '), src: customerArr.length ? `${hostLabel} · 产品页面正文` : '—' },
      { f: '资料声称的认证', val: p.certifications, src: p.certifications ? '企业资料提取' : '—' },
      { f: '已有出口市场', val: p.exportMarkets, src: p.exportMarkets ? '手动补充' : '—' },
      { f: '目标开发市场', val: (proj.targetMarkets || []).join('、'), src: (proj.targetMarkets || []).length ? '项目检索偏好' : '—' },
      { f: '产品系列', val: seriesArr.join(', '), src: seriesArr.length ? `${hostLabel} · 网页正文` : '—' },
      { f: '产品规格', val: specsArr.join('；'), src: specsArr.length ? `${hostLabel} · 产品页面正文` : '—' },
      { f: '生产与交付能力', val: deliveryArr.join('；'), src: deliveryArr.length ? `${hostLabel} · 产品页面正文` : '—' }
    ];

    const crawlSources = p.crawlSources || [];

    return `
      <div class="rf-wrap">
        <div class="rf-prof-wrap">
          <!-- Page Title & Exact Subheader -->
          <div>
            <h1 class="rf-page-title" style="margin-bottom:8px">我的企业画像</h1>
            <div class="rf-prof-subhead">
              <div>
                <span class="rf-prof-kicker">企业资料</span>
                <p class="rf-page-sub" style="margin:0">Agent 帮你整理企业信息，你可以随时查看或补充。</p>
              </div>
              <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="nav" data-view="agent-acquire">${ico('arrowLeft')} 返回 Agent</button>
            </div>
          </div>

          <!-- Section B: Exact 3-Column Score & Evidence Card -->
          <section class="rf-prof-card" aria-label="企业画像评分">
            <div class="rf-prof-score-hero">
              <div class="rf-arc-box" role="progressbar" aria-valuenow="${score}" aria-valuemin="0" aria-valuemax="100" aria-label="资料证据分 ${score} 分">
                <svg viewBox="0 0 200 116" aria-hidden="true">
                  <defs>
                    <linearGradient id="rf-prof-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stop-color="#fff4e0"/>
                      <stop offset="100%" stop-color="#f9ebd5"/>
                    </linearGradient>
                  </defs>
                  <path d="M 26 98 A 74 74 0 0 1 174 98" fill="none" stroke="url(#rf-prof-glow)" stroke-width="18" stroke-linecap="round"/>
                  <path d="M 26 98 A 74 74 0 0 1 174 98" fill="none" stroke="#ff9d20" stroke-width="11" stroke-linecap="round" stroke-dasharray="${arcLen.toFixed(2)}" stroke-dashoffset="${dashOffset}"/>
                  <circle cx="${dotX}" cy="${dotY}" r="5.5" fill="#ff9d20" stroke="#ffffff" stroke-width="2.5"/>
                </svg>
                <div class="rf-arc-val tabular">${score}<span> /100</span></div>
                <div style="font-size:12.5px;font-weight:600;color:var(--rf-ink-2);margin-top:-2px">资料证据分</div>
                <div class="muted" style="font-size:11.5px;margin-top:2px">基础字段 ${sc.basic}/5 项已填写</div>
              </div>

              <div style="min-width:0">
                <div class="rf-prof-uses">
                  <span>画像帮助 Agent 判断</span>
                  <span class="rf-prof-use-pill">市场选择</span>
                  <span class="rf-prof-use-pill">客户匹配</span>
                  <span class="rf-prof-use-pill">机会判断</span>
                  <span class="rf-prof-use-pill">首次沟通</span>
                </div>
                <h2 style="margin:0;font-size:18px;font-weight:600;color:var(--rf-ink);letter-spacing:-0.01em">
                  ${score >= 60 ? '企业画像依据较充分，可直接支撑精准获客' : '基础信息已填写，继续积累业务依据'}
                </h2>
                <p style="margin:6px 0 4px;font-size:13.5px;color:var(--rf-ink-2)">接下来可补充：${esc(sc.missing)}</p>
                <div class="muted" style="font-size:12px">通过官网、公司资料或对话逐步整理；也可以按需手动补充。</div>
              </div>

              <div class="rf-prof-ev-col">
                <span class="muted" style="font-size:12px;font-weight:500">资料证据分</span>
                <strong class="tabular">${score} <small>/ 100</small></strong>
                <p class="muted" style="margin:0;font-size:11.5px;line-height:1.55">衡量资料覆盖和来源依据。官网与用户陈述不等于已独立核验。</p>
              </div>
            </div>

            <div class="rf-prof-score-note">分数用于指导补充资料，不限制与 Agent 对话。</div>

            <details class="rf-prof-details" ${state.evidenceOpen ? 'open' : ''}>
              <summary>
                <span>查看证据评分依据</span>
                <span class="rf-chev">${ico('chevDown')}</span>
              </summary>
              <div class="rf-prof-dim-grid">
                ${dims.map(d => `
                  <div class="rf-prof-dim-row">
                    <span>${esc(d.k)}</span>
                    <div class="flex items-center gap-10">
                      <span class="rf-prof-dim-bar"><i style="width:${Math.round((d.v / d.max) * 100)}%"></i></span>
                      <span class="tabular" style="min-width:48px;text-align:right;font-weight:600;color:var(--rf-ink)">${d.v} / ${d.max}</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </details>
          </section>

          <!-- Section C: Exact Grouped 3-Column Current Company Profile Card -->
          <section class="rf-prof-card" aria-label="当前企业画像">
            <div class="flex items-center justify-between wrap gap-12">
              <div class="flex items-center gap-12">
                <span class="rf-prof-sym">${buildingSvg}</span>
                <div>
                  <span class="muted" style="display:block;font-size:12px">当前项目企业信息</span>
                  <h3 style="margin:2px 0 0;font-size:21px;font-weight:700;letter-spacing:-0.015em">${esc(p.companyName || '尚未命名')}</h3>
                </div>
              </div>
              <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="toggle-pedit">${ico('edit')} ${state.profileEditing ? '收起编辑' : '修改信息'}</button>
            </div>

            <!-- Group 1: 企业基本画像 -->
            <div class="rf-prof-group">
              <h4>企业基本画像</h4>
              <dl class="rf-prof-dl">
                <div>
                  <dt>企业名称</dt>
                  <dd class="${p.companyName ? '' : 'is-empty'}">${esc(p.companyName || emptyCopy)}</dd>
                </div>
                <div>
                  <dt>所在国家 / 地区</dt>
                  <dd class="${p.country ? '' : 'is-empty'}">${esc(p.country || emptyCopy)}</dd>
                </div>
                <div>
                  <dt>企业官网</dt>
                  <dd class="${hasWeb ? '' : 'is-empty'}">${hasWeb ? `<a href="${esc(webHref)}" target="_blank" rel="noopener noreferrer">${esc(p.website)}</a>` : emptyCopy}</dd>
                </div>
              </dl>
            </div>

            <!-- Group 2: 产品与交付能力 -->
            <div class="rf-prof-group">
              <h4>产品与交付能力</h4>
              <dl class="rf-prof-dl">
                <div>
                  <dt>主营产品</dt>
                  <dd class="${productsArr.length ? '' : 'is-empty'}">
                    ${productsArr.length ? `<ul class="rf-prof-val-list">${productsArr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : emptyCopy}
                  </dd>
                </div>
                <div>
                  <dt>核心优势</dt>
                  <dd class="${p.advantages ? '' : 'is-empty'}">${esc(p.advantages || emptyCopy)}</dd>
                </div>
                <div>
                  <dt>资料声称的认证</dt>
                  <dd class="${p.certifications ? '' : 'is-empty'}">${esc(p.certifications || emptyCopy)}</dd>
                </div>
                <div>
                  <dt>产品系列</dt>
                  <dd class="${seriesArr.length ? '' : 'is-empty'}">
                    ${seriesArr.length ? `<ul class="rf-prof-val-list">${seriesArr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : emptyCopy}
                  </dd>
                </div>
                <div>
                  <dt>产品规格</dt>
                  <dd class="${specsArr.length ? '' : 'is-empty'}">
                    ${specsArr.length ? `<ul class="rf-prof-val-list bulleted">${specsArr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : emptyCopy}
                  </dd>
                </div>
                <div>
                  <dt>生产与交付能力</dt>
                  <dd class="${deliveryArr.length ? '' : 'is-empty'}">
                    ${deliveryArr.length ? `<ul class="rf-prof-val-list">${deliveryArr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : emptyCopy}
                  </dd>
                </div>
              </dl>
            </div>

            <!-- Group 3: 客户与出口经验 -->
            <div class="rf-prof-group">
              <h4>客户与出口经验</h4>
              <dl class="rf-prof-dl">
                <div>
                  <dt>目标客户类型</dt>
                  <dd class="${customerArr.length ? '' : 'is-empty'}">
                    ${customerArr.length ? `<ul class="rf-prof-val-list">${customerArr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : emptyCopy}
                  </dd>
                </div>
                <div>
                  <dt>已有出口市场</dt>
                  <dd class="${p.exportMarkets ? '' : 'is-empty'}">${esc(p.exportMarkets || emptyCopy)}</dd>
                </div>
              </dl>
            </div>

            <!-- Collapsible 12-Row Field Sources Table -->
            <details class="rf-prof-details">
              <summary>
                <span>查看字段来源与更新状态</span>
                <span class="rf-chev">${ico('chevDown')}</span>
              </summary>
              <div class="rf-table-wrap" style="margin-top:12px;box-shadow:none">
                <table class="rf-table" aria-label="当前企业画像字段">
                  <thead>
                    <tr><th style="width:16%">字段</th><th style="width:44%">整理结果</th><th style="width:26%">来源</th><th style="width:14%">更新状态</th></tr>
                  </thead>
                  <tbody>
                    ${fieldSourceRows.map(row => `
                      <tr>
                        <td style="font-weight:600;white-space:nowrap">${esc(row.f)}</td>
                        <td style="color:${row.val ? 'var(--rf-ink)' : '#9ea49b'}">${esc(row.val || '尚未提供')}</td>
                        <td class="muted" style="font-size:12px">${esc(row.src)}</td>
                        <td><span class="rf-tag ${row.val ? '' : 'rf-tag-amber'}" style="height:22px;font-size:11.5px">${row.val ? '已有信息' : '待补充'}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </details>

            <!-- Exact Original 3 Footer Action Buttons -->
            <div class="rf-prof-foot-acts">
              <button type="button" class="rf-btn rf-btn-dark rf-btn-pill" data-action="nav" data-view="agent-acquire">进入客户开发 ${ico('arrowRight')}</button>
              <button type="button" class="rf-btn rf-btn-pill" data-action="prefill-profile-agent">与 Agent 完善画像 ${ico('arrowRight')}</button>
              <button type="button" class="rf-btn rf-btn-pill" data-action="upload-doc">${ico('upload')} 上传企业资料</button>
            </div>
          </section>

          <!-- Section D: Exact Company Materials Library Card -->
          <section class="rf-prof-card" aria-label="企业资料库">
            <div class="flex items-center justify-between wrap gap-10" style="margin-bottom:14px">
              <div class="flex items-center gap-8">
                <strong style="font-size:15.5px">企业资料</strong>
                <span class="rf-tag tabular">${(p.files || []).length} 份</span>
              </div>
              <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="reparse" ${(p.files || []).length === 0 ? 'disabled' : ''}>${ico('refresh')} 重新整理资料</button>
            </div>
            <button type="button" class="rf-prof-dropzone" data-action="upload-doc">
              <span style="color:#b77b34">${ico('upload')}</span>
              <strong style="font-size:14.5px;color:var(--rf-ink)">添加公司介绍或产品资料</strong>
              <span class="muted" style="font-size:13px">拖拽到这里或点击上传，自动读取并补充画像</span>
              <small class="muted" style="font-size:11.5px">PDF、Word、PPT、Excel、文字与图片 · 图片 10 MB，文档 25 MB，表格 50 MB 以内</small>
            </button>
            ${(p.files || []).length ? `
              <div class="flex-col gap-8" style="margin-top:12px">
                ${p.files.map((f, i) => `
                  <div class="flex items-center justify-between" style="padding:10px 14px;background:#f7f8f6;border-radius:10px">
                    <div><b>${esc(f.name)}</b> <span class="muted" style="font-size:12px">· ${esc(f.size)} · ${esc(f.status || '已解析')}</span></div>
                    <button type="button" class="rf-btn rf-btn-sm rf-btn-ghost" data-action="rm-doc" data-idx="${i}">移除</button>
                  </div>
                `).join('')}
              </div>
            ` : ''}
            <p class="muted" style="margin:12px 0 0;font-size:12px">优先提供自己的企业介绍或产品目录。客户线索和竞品资料只作参考。</p>
          </section>

          <!-- Section E: Exact Crawl & Reading Results Card -->
          <section class="rf-prof-card" aria-label="资料与官网读取结果">
            <div class="flex items-center gap-8 wrap">
              <span style="color:var(--rf-ink-2)">${ico('search')}</span>
              <strong style="font-size:15px">资料与官网读取结果</strong>
              <span class="muted tabular" style="font-size:12px">已读取 ${crawlSources.length} 项 · 待处理 0 项 · 图片识别 0 项</span>
            </div>
            ${hasWeb ? `
              <div style="margin-top:10px;font-size:13px">
                <span class="muted">本次官网：</span>
                <a href="${esc(webHref)}" target="_blank" rel="noopener noreferrer" style="color:#1b6e4e;text-decoration:underline;text-underline-offset:3px">${esc(p.website)}</a>
                <div class="muted" style="font-size:11.5px;margin-top:2px">来源：企业官网字段</div>
              </div>
            ` : ''}
            <p class="rf-prof-reading-note">读取结果与企业信息分别保存。只有明确属于你的企业的信息才会补充画像。</p>

            <details class="rf-prof-details">
              <summary>
                <span>查看识别内容与资料来源（${crawlSources.length} 项）</span>
                <span class="rf-chev">${ico('chevDown')}</span>
              </summary>
              <div class="flex-col gap-10" style="margin-top:12px">
                ${crawlSources.length ? crawlSources.map(src => `
                  <article class="rf-prof-crawl-card">
                    <div class="flex items-center justify-between wrap gap-8">
                      <div class="flex items-center gap-8">
                        <strong style="font-size:13px">${esc(src.type || '网页正文')}</strong>
                        <span class="rf-tag rf-tag-green" style="height:20px;font-size:11px">${esc(src.status || '已读取')}</span>
                      </div>
                      <a href="${esc(src.url || '#')}" target="_blank" rel="noopener noreferrer" class="rf-link" style="font-size:12px">查看原始来源 ↗</a>
                    </div>
                    <div class="mono muted" style="font-size:12px">${esc(src.url || '')}</div>
                    ${src.excerpt ? `<div style="font-size:12.5px;color:var(--rf-ink-2);line-height:1.58;background:#faf9f6;padding:8px 10px;border-radius:8px">${esc(src.excerpt)}</div>` : ''}
                  </article>
                `).join('') : '<span class="muted" style="font-size:12.5px">暂无官网读取记录。</span>'}
              </div>
            </details>

            <details class="rf-prof-details">
              <summary>
                <span>读取范围与未完成原因</span>
                <span class="rf-chev">${ico('chevDown')}</span>
              </summary>
              <p class="muted" style="margin:10px 0 0;font-size:12.5px;line-height:1.65">已按本次产品页图片清单检查；大目录每轮最多识别 8 张新原图，可继续剩余项。原图可读取不代表整个网站或所有浏览器均加载正常。</p>
            </details>
          </section>

          <!-- Section F: Collapsible Manual Edit Accordion Card (Exact Original!) -->
          <section class="rf-prof-card" style="padding:0;overflow:hidden" aria-label="手动补充或修改企业信息">
            <button type="button" class="rf-prof-manual-btn" data-action="toggle-pedit" aria-expanded="${!!state.profileEditing}">
              <div class="flex items-center gap-10">
                <span style="color:var(--rf-ink-2)">${ico('edit')}</span>
                <div>
                  <strong style="display:block;font-size:14.5px;color:var(--rf-ink)">手动补充或修改企业信息</strong>
                  <span class="muted" style="font-size:12px">可选；Agent 已整理的内容会自动带入</span>
                </div>
              </div>
              <span class="muted">${ico(state.profileEditing ? 'chevUp' : 'chevDown')}</span>
            </button>
            ${state.profileEditing ? `
              <form id="rf-pedit-form" class="flex-col gap-12" style="padding:0 22px 22px;border-top:1px solid var(--rf-line);padding-top:18px">
                <div class="rf-kv-grid">
                  <div class="rf-field"><label class="rf-label">企业名称</label><input class="rf-input" name="companyName" value="${esc(p.companyName || '')}"></div>
                  <div class="rf-field"><label class="rf-label">所在国家 / 地区</label><input class="rf-input" name="country" value="${esc(p.country || '')}" placeholder="例如：中国 · 山东青岛"></div>
                  <div class="rf-field"><label class="rf-label">企业官网</label><input class="rf-input" name="website" value="${esc(p.website || '')}"></div>
                  <div class="rf-field"><label class="rf-label">已有出口市场</label><input class="rf-input" name="exportMarkets" value="${esc(p.exportMarkets || '')}" placeholder="例如：美国、加拿大"></div>
                </div>
                <div class="rf-kv-grid">
                  <div class="rf-field"><label class="rf-label">主营产品</label><input class="rf-input" name="products" value="${esc(p.products || '')}"></div>
                  <div class="rf-field"><label class="rf-label">资料声称的认证</label><input class="rf-input" name="certifications" value="${esc(p.certifications || '')}" placeholder="例如：ISO9001 / CE / FDA"></div>
                </div>
                <div class="rf-field"><label class="rf-label">目标客户类型</label><input class="rf-input" name="customerTypes" value="${esc(p.customerTypes || '')}"></div>
                <div class="rf-field"><label class="rf-label">核心优势与产能</label><textarea class="rf-textarea" name="advantages" rows="2">${esc(p.advantages || '')}</textarea></div>
                <div class="flex justify-end gap-8">
                  <button type="button" class="rf-btn rf-btn-pill" data-action="toggle-pedit">取消</button>
                  <button type="submit" class="rf-btn rf-btn-dark rf-btn-pill">保存修改</button>
                </div>
              </form>
            ` : ''}
          </section>

          <!-- Section G: Governance & Update History Accordion -->
          <section class="rf-prof-card" style="padding:16px 22px">
            <details class="rf-prof-details" style="border-top:0;margin-top:0;padding-top:0">
              <summary>
                <span>资料依据与本次更新</span>
                <span class="rf-chev">${ico('chevDown')}</span>
              </summary>
              <div class="muted flex-col gap-6" style="margin-top:12px;font-size:12.5px;line-height:1.65">
                <div>明确的企业信息已按来源整理，推测和冲突内容不会自动覆盖画像。</div>
                <div>资料和官网中的认证、产能与优势属于来源声明，尚未独立核验。</div>
              </div>
            </details>
          </section>
        </div>
      </div>
    `;
  }

  /* Exact Original ReachFox Payment Channel SVGs (Alipay & WeChat Pay) */
  const PAY_SVGS = {
    alipay: `<svg stroke="currentColor" fill="currentColor" stroke-width="0" role="img" viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M19.695 15.07c3.426 1.158 4.203 1.22 4.203 1.22V3.846c0-2.124-1.705-3.845-3.81-3.845H3.914C1.808.001.102 1.722.102 3.846v16.31c0 2.123 1.706 3.845 3.813 3.845h16.173c2.105 0 3.81-1.722 3.81-3.845v-.157s-6.19-2.602-9.315-4.119c-2.096 2.602-4.8 4.181-7.607 4.181-4.75 0-6.361-4.19-4.112-6.949.49-.602 1.324-1.175 2.617-1.497 2.025-.502 5.247.313 8.266 1.317a16.796 16.796 0 0 0 1.341-3.302H5.781v-.952h4.799V6.975H4.77v-.953h5.81V3.591s0-.409.411-.409h2.347v2.84h5.744v.951h-5.744v1.704h4.69a19.453 19.453 0 0 1-1.986 5.06c1.424.52 2.702 1.011 3.654 1.333m-13.81-2.032c-.596.06-1.71.325-2.321.869-1.83 1.608-.735 4.55 2.968 4.55 2.151 0 4.301-1.388 5.99-3.61-2.403-1.182-4.438-2.028-6.637-1.809"/></svg>`,
    wechatpay: `<svg stroke="currentColor" fill="currentColor" stroke-width="0" role="img" viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 10.436 7.17c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/></svg>`
  };

  function resolvePayProvider(channel, provider) {
    if (provider === 'wechatpay' || provider === 'alipay') return provider;
    return /微信|wechat/i.test(String(channel || '')) ? 'wechatpay' : 'alipay';
  }

  function renderPayChannelBadge(channel, provider) {
    const prov = resolvePayProvider(channel, provider);
    const label = channel || (prov === 'wechatpay' ? '微信支付' : '支付宝');
    return `<span class="rf-order-ch ${prov}"><span class="rf-pay-mark" role="img" aria-label="${esc(label)}">${PAY_SVGS[prov]}</span><span>${esc(label)}</span></span>`;
  }

  function renderPayChannelInline(channel, provider) {
    const prov = resolvePayProvider(channel, provider);
    const label = channel || (prov === 'wechatpay' ? '微信支付' : '支付宝');
    return `<span class="rf-pay-inline ${prov}">${PAY_SVGS[prov]}<span>${esc(label)}</span></span>`;
  }

  /* --------------------------------------------------------------------------
     9. ORDERS VIEW (Proportional Zero-Overlap Ledger Cards)
     -------------------------------------------------------------------------- */
  function renderOrdersView(DATA, state, ico) {
    const cnt = k => k === 'all' ? DATA.orders.length : DATA.orders.filter(o => o.status === k).length;
    const list = state.ordersTab === 'all' ? DATA.orders : DATA.orders.filter(o => o.status === state.ordersTab);
    const tabs = [
      { k: 'all', l: '全部' },
      { k: 'paid', l: '已支付' },
      { k: 'pending', l: '待支付' },
      { k: 'confirming', l: '确认到账中' },
      { k: 'failed', l: '处理失败' },
      { k: 'cancelled', l: '已取消' }
    ];

    return `
      <div class="rf-wrap rf-wrap-orders">
        <div class="rf-page-head">
          <div>
            <h1 class="rf-page-title">我的订单</h1>
            <p class="rf-page-sub">查看套餐与额度购买记录，以及当前支付状态。</p>
          </div>
          <div class="flex gap-8">
            <button type="button" class="rf-btn rf-btn-sm rf-btn-pill" data-action="nav" data-view="agent-acquire">${ico('arrowLeft')} 返回 Agent</button>
            <button type="button" class="rf-btn rf-btn-sm rf-btn-dark rf-btn-pill" data-action="nav" data-view="subscription">购买套餐或额度</button>
          </div>
        </div>

        <nav class="rf-tabs" role="tablist" aria-label="订单状态筛选">
          ${tabs.map(t => `
            <button type="button" role="tab" aria-selected="${state.ordersTab === t.k}" class="rf-tab ${state.ordersTab === t.k ? 'active' : ''}" data-action="set-otab" data-tab="${t.k}">
              ${t.l} <span class="muted tabular">${cnt(t.k)}</span>
            </button>
          `).join('')}
        </nav>

        <div class="rf-order-list">
          ${list.length ? list.map(o => {
            const isPaid = o.status === 'paid';
            const isCancelled = o.status === 'cancelled';
            const unpaidTime = !o.paidAt || o.paidAt === '尚未支付';
            const note = isPaid
              ? (o.invoiced ? '电子普通发票已开具并发送至预留邮箱' : '订单已支付 · 支持申请增值税电子普通发票')
              : '订单已取消 · 未产生扣款';
            return `
              <article class="rf-order-card">
                <header class="rf-order-head">
                  <div class="rf-order-head-left">
                    ${renderPayChannelBadge(o.channel, o.provider)}
                    <strong class="rf-order-plan">${esc(o.plan)}</strong>
                  </div>
                  <span class="rf-tag ${isPaid ? 'rf-tag-green' : ''}">${esc(o.statusLabel)}</span>
                </header>

                <div class="rf-order-meta">
                  <div class="rf-order-field">
                    <span class="rf-order-lbl">订单号</span>
                    <div class="rf-order-id-row">
                      <span class="rf-order-id mono" title="${esc(o.id)}">${esc(o.id)}</span>
                      <button type="button" class="rf-order-copy" data-action="copy" data-text="${esc(o.id)}" title="复制订单号" aria-label="复制订单号">${ico('copy')}</button>
                    </div>
                  </div>
                  <div class="rf-order-field">
                    <span class="rf-order-lbl">实付金额</span>
                    <strong class="rf-order-amt tabular ${isCancelled ? 'is-cancelled' : ''}">${esc(o.amount)}</strong>
                  </div>
                  <div class="rf-order-field">
                    <span class="rf-order-lbl">下单时间</span>
                    <span class="rf-order-val tabular">${esc(o.createdAt)}</span>
                  </div>
                  <div class="rf-order-field">
                    <span class="rf-order-lbl">支付时间</span>
                    <span class="rf-order-val tabular ${unpaidTime ? 'is-muted' : ''}">${esc(o.paidAt)}</span>
                  </div>
                </div>

                <footer class="rf-order-foot">
                  <span class="rf-order-note">${note}</span>
                  ${isPaid
                    ? `<button type="button" class="rf-btn rf-btn-sm ${o.invoiced ? 'rf-btn-soft' : ''}" data-action="req-inv" data-id="${esc(o.id)}" ${o.invoiced ? 'disabled' : ''}>${o.invoiced ? '已申请电子发票' : '申请电子发票'}</button>`
                    : `<button type="button" class="rf-btn rf-btn-sm" data-action="nav" data-view="subscription">重新购买方案</button>`}
                </footer>
              </article>
            `;
          }).join('') : '<div class="rf-card" style="text-align:center;padding:42px 20px"><span class="muted">暂无该状态订单</span></div>'}
        </div>
      </div>
    `;
  }

  /* Scheme A: Semantic Clean Linear Sidebar Navigation Icons (1.75px rounded stroke) */
  const NAV_ICONS = {
    acquire: `<span class="rf-nav-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9"/><path d="M17.2 12a5.2 5.2 0 1 1-5.2-5.2"/><circle cx="12" cy="12" r="1.9"/><path d="M19 2.2l.75 2.05L21.8 5l-2.05.75L19 7.8l-.75-2.05L16.2 5l2.05-.75Z" fill="currentColor" stroke="none"/></svg></span>`,
    advisor: `<span class="rf-nav-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></span>`,
    prospects: `<span class="rf-nav-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20.5v-1.8a3.7 3.7 0 0 0-3.7-3.7H6.7A3.7 3.7 0 0 0 3 18.7v1.8"/><circle cx="9.5" cy="7.5" r="3.4"/><path d="M21.5 20.5v-1.8a3.7 3.7 0 0 0-2.7-3.55"/><path d="M15.8 4.2a3.4 3.4 0 0 1 0 6.6"/></svg></span>`,
    followup: `<span class="rf-nav-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21.4 2.6 10.6 13.4"/><path d="M21.4 2.6 14.7 21a.6.6 0 0 1-1.12.03l-2.98-7.43a1.5 1.5 0 0 0-.84-.84L2.33 9.78A.6.6 0 0 1 2.36 8.66Z"/></svg></span>`,
    profile: `<span class="rf-nav-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M6 12H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2"/><path d="M10 7.5h4M10 11.5h4M10 21v-4a2 2 0 0 1 4 0v4"/></svg></span>`
  };

  window.RF_WIDGETS = {
    NAV_ICONS,
    CH_ICONS,
    channelIcon,
    socialLogoStack,
    renderCompactChannelRow,
    flagSvg,
    renderRelationGraph,
    bindRelationGraphEvents,
    renderSubscriptionView,
    renderSettingsView,
    renderDetailOverview,
    getActiveRound,
    countSendable,
    getMissingVars,
    renderInterpolatedHtml,
    applyMailQuickRefinement,
    syncZhToEnDraft,
    renderSignatureHtml,
    renderEmailOutreachView,
    renderEmailOverlays,
    renderProfileView,
    renderOrdersView
  };
})();
