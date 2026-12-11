/**
 * Athos Dark client interactions. Everything here is progressive enhancement:
 * every page renders complete, crawlable HTML without it.
 */

interface BlogRef {
  title: string;
  slug: string;
  category: string;
}
interface CaseStudyData {
  industry: string;
  tag: string;
  title: string;
  metric1Value: string;
  metric2Value: string;
  problem: string;
  constraint: string;
  move: string;
  result: string;
}
interface CmdItem {
  label: string;
  tag: string;
  href?: string;
  action?: 'copy-bio' | 'copy-email';
}
interface SiteData {
  email: string;
  bio: string;
  siteUrl: string;
  caseStudies: CaseStudyData[];
  keynotes: { tag: string; title: string; desc: string }[];
  cmdk: CmdItem[];
  posts: BlogRef[];
}

const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const $$ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function readSiteData(): SiteData | null {
  const el = document.getElementById('site-data');
  if (!el?.textContent) return null;
  try {
    return JSON.parse(el.textContent) as SiteData;
  } catch {
    return null;
  }
}
const DATA = readSiteData();

/* ── Toast + clipboard ─────────────────────────────────────────────── */
let toastTimer: number | undefined;
function toast(message: string) {
  const el = $('#athos-toast');
  const text = $('#athos-toast-text');
  if (!el || !text) return;
  text.textContent = message;
  el.classList.remove('hidden');
  el.classList.add('flex');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.add('hidden');
    el.classList.remove('flex');
  }, 3400);
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

async function runAction(action: string, trigger?: HTMLElement) {
  if (!DATA) return;
  if (action === 'copy-email') {
    const ok = await copyText(DATA.email);
    const label = $('#contact-copy-label');
    if (label) {
      label.textContent = ok ? `Copied ${DATA.email} ✓` : 'Copy failed';
      label.classList.add('text-emerald-400');
      window.setTimeout(() => {
        label.textContent = 'Copy email';
        label.classList.remove('text-emerald-400');
      }, 2500);
    }
    toast(ok ? `Copied ${DATA.email}` : `Copy failed. Email ${DATA.email}`);
  } else if (action === 'copy-bio') {
    const ok = await copyText(DATA.bio);
    toast(ok ? 'Official speaker bio copied to clipboard.' : 'Copy failed. Select the bio text instead.');
  } else if (action === 'copy-link') {
    const url = trigger?.dataset.url || window.location.href;
    const ok = await copyText(url);
    toast(ok ? 'Copied link to clipboard.' : 'Copy failed. Copy the address bar link instead.');
  }
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  const trigger = target?.closest<HTMLElement>('[data-action]');
  if (trigger?.dataset.action) {
    event.preventDefault();
    void runAction(trigger.dataset.action, trigger);
  }
});

/* ── Modals (⌘K palette + case inspector) ──────────────────────────── */
let lastFocused: HTMLElement | null = null;
function openModal(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  lastFocused = document.activeElement as HTMLElement | null;
  el.classList.remove('hidden');
  el.classList.add('flex');
  document.body.style.overflow = 'hidden';
}
function closeModal(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
  el.classList.remove('flex');
  document.body.style.overflow = '';
  lastFocused?.focus?.();
}
function closeAllModals() {
  ['modal-cmdk', 'modal-case-study'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && !el.classList.contains('hidden')) closeModal(id);
  });
}

$$('[data-modal-overlay]').forEach((overlay) => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});
$$('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.closeModal;
    if (id) closeModal(id);
  });
});

/* Case inspector */
function openCase(index: number) {
  const cs = DATA?.caseStudies[index];
  if (!cs) return;
  const set = (id: string, value: string) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  set('cs-modal-tag', `${cs.industry} • ${cs.tag}`);
  set('cs-modal-title', cs.title);
  set('cs-modal-problem', cs.problem);
  set('cs-modal-constraint', cs.constraint);
  set('cs-modal-move', cs.move);
  set('cs-modal-result', cs.result);
  set('cs-meta-sector', cs.industry);
  set('cs-meta-shift', cs.metric1Value);
  set('cs-meta-efficiency', cs.metric2Value);
  openModal('modal-case-study');
}
$$('[data-case]').forEach((btn) => {
  btn.addEventListener('click', () => openCase(Number(btn.dataset.case)));
});

/* ⌘K palette */
let activeItems: CmdItem[] = [];
function renderCmdK(query: string) {
  const list = $('#cmdk-list');
  if (!list || !DATA) return;
  const q = query.toLowerCase().trim();
  const all: CmdItem[] = [
    ...DATA.cmdk,
    ...DATA.posts.map((p) => ({ label: `Note: ${p.title}`, tag: 'Blog', href: `/blog/${p.slug}/` })),
  ];
  activeItems = all.filter((i) => !q || i.label.toLowerCase().includes(q) || i.tag.toLowerCase().includes(q));
  list.replaceChildren();
  if (!activeItems.length) {
    const empty = document.createElement('div');
    empty.className = 'px-4 py-6 text-center text-xs text-athos-muted';
    empty.textContent = 'No matching pages or actions.';
    list.appendChild(empty);
    return;
  }
  activeItems.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.cmdIndex = String(idx);
    btn.className =
      'w-full px-3.5 py-2.5 rounded-xl hover:bg-white/[0.08] focus-visible:bg-white/[0.08] text-left flex items-center justify-between gap-3 group transition-colors';
    const label = document.createElement('span');
    label.className = 'text-xs sm:text-sm text-neutral-200 group-hover:text-white truncate';
    label.textContent = item.label;
    const tag = document.createElement('span');
    tag.className = 'px-2 py-0.5 rounded-md bg-white/[0.05] text-[10px] text-athos-muted shrink-0';
    tag.textContent = item.tag;
    btn.append(label, tag);
    list.appendChild(btn);
  });
}
function openCmdK() {
  openModal('modal-cmdk');
  const input = $<HTMLInputElement>('#cmdk-input');
  if (input) {
    input.value = '';
    renderCmdK('');
    window.setTimeout(() => input.focus(), 30);
  }
}
$('#cmdk-input')?.addEventListener('input', (e) => renderCmdK((e.target as HTMLInputElement).value));
$('#cmdk-input')?.addEventListener('keydown', (e) => {
  if ((e as KeyboardEvent).key === 'Enter') {
    $<HTMLButtonElement>('#cmdk-list button')?.click();
  }
});
$('#cmdk-list')?.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-cmd-index]');
  if (!btn) return;
  const item = activeItems[Number(btn.dataset.cmdIndex)];
  if (!item) return;
  closeModal('modal-cmdk');
  if (item.action) void runAction(item.action);
  else if (item.href) window.location.assign(item.href);
});
$$('[data-open-cmdk]').forEach((btn) => btn.addEventListener('click', openCmdK));

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCmdK();
  }
  if (e.key === 'Escape') closeAllModals();
});

/* ── Mobile nav drawer ─────────────────────────────────────────────── */
const drawer = $('#mobile-nav-drawer');
const drawerToggle = $<HTMLButtonElement>('#mobile-nav-toggle');
drawerToggle?.addEventListener('click', () => {
  if (!drawer) return;
  const open = drawer.classList.toggle('hidden') === false;
  drawerToggle.setAttribute('aria-expanded', String(open));
});

/* ── Sliding glass nav pill ────────────────────────────────────────── */
const navTrack = $('#nav-track');
const navPill = $('#nav-pill');
const navItems = $$<HTMLAnchorElement>('.nav-item');
const activeNav = navItems.find((a) => a.dataset.active === 'true') ?? null;
function movePill(target: HTMLElement | null) {
  if (!navPill || !navTrack || !target) return;
  const t = navTrack.getBoundingClientRect();
  const r = target.getBoundingClientRect();
  if (r.width === 0) return;
  navPill.style.width = `${r.width}px`;
  navPill.style.transform = `translateX(${r.left - t.left}px)`;
  navPill.style.opacity = '1';
}
navItems.forEach((a) => {
  a.addEventListener('mouseenter', () => movePill(a));
  a.addEventListener('focus', () => movePill(a));
});
navTrack?.addEventListener('mouseleave', () => (activeNav ? movePill(activeNav) : navPill && (navPill.style.opacity = '0')));
window.addEventListener('resize', () => movePill(activeNav));
if (activeNav) window.setTimeout(() => movePill(activeNav), 40);

/* ── Scroll progress beam ──────────────────────────────────────────── */
const progress = $('#scroll-progress');
if (progress) {
  const update = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    progress.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ── Cursor-tracked spotlight cards ────────────────────────────────── */
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  let ticking = false;
  document.addEventListener('mousemove', (e) => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      $$('.spotlight-card').forEach((card) => {
        const r = card.getBoundingClientRect();
        if (r.width > 0 && r.bottom > -80 && r.top < window.innerHeight + 80) {
          card.style.setProperty('--mouse-x', `${e.clientX - r.left}px`);
          card.style.setProperty('--mouse-y', `${e.clientY - r.top}px`);
        }
      });
      ticking = false;
    });
  });
}

/* ── Scroll reveals ────────────────────────────────────────────────── */
const reveals = $$('.reveal-on-scroll');
if (!('IntersectionObserver' in window) || reduceMotion) {
  reveals.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' },
  );
  reveals.forEach((el) => io.observe(el));
}

/* ── Home: interactive chart + bio pills ───────────────────────────── */
const readout = $('#am-chart-readout');
$$('[data-readout]').forEach((node) => {
  const set = () => {
    if (readout && node.dataset.readout) readout.textContent = node.dataset.readout;
  };
  node.addEventListener('mouseenter', set);
  node.addEventListener('focus', set);
});
const bioCaption = $('#bio-pill-caption');
$$('[data-bio]').forEach((node) => {
  const set = () => {
    if (bioCaption && node.dataset.bio) {
      bioCaption.textContent = node.dataset.bio;
      bioCaption.classList.add('text-white');
    }
  };
  node.addEventListener('mouseenter', set);
  node.addEventListener('focus', set);
});

/* ── Services: keynote topics + FAQ accordion ──────────────────────── */
const ACTIVE_PILL = 'kn-pill px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-black transition-all';
const IDLE_PILL =
  'kn-pill px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#1A1A1A] text-neutral-300 hover:text-white border border-white/10 transition-all';
$$('.kn-pill').forEach((pill, idx, pills) => {
  pill.addEventListener('click', () => {
    const topic = DATA?.keynotes[idx];
    if (!topic) return;
    const set = (id: string, value: string) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };
    set('kn-preview-tag', topic.tag);
    set('kn-preview-title', topic.title);
    set('kn-preview-desc', topic.desc);
    pills.forEach((p, i) => {
      p.className = i === idx ? ACTIVE_PILL : IDLE_PILL;
      p.setAttribute('aria-pressed', String(i === idx));
    });
  });
});

$$('[data-faq-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('[data-faq-item]');
    const body = item?.querySelector<HTMLElement>('.accordion-body');
    const plus = btn.querySelector<HTMLElement>('[data-faq-plus]');
    if (!item || !body) return;
    const willOpen = !body.classList.contains('is-open');
    $$('[data-faq-item]').forEach((other) => {
      other.querySelector('.accordion-body')?.classList.remove('is-open');
      other.querySelector('[data-faq-plus]')?.classList.remove('rotate-45');
      other.querySelector('[data-faq-toggle]')?.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      body.classList.add('is-open');
      plus?.classList.add('rotate-45');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ── Blog: category filter + search ────────────────────────────────── */
const blogItems = $$('[data-blog-item]');
if (blogItems.length) {
  let category = 'All';
  let query = '';
  const pills = $$<HTMLButtonElement>('[data-blog-filter]');
  const empty = $('#blog-empty');
  const ACTIVE = 'bg-white text-black font-semibold';
  const IDLE = 'bg-[#151515] text-athos-muted hover:text-white border border-white/[0.08]';
  const apply = () => {
    let visible = 0;
    blogItems.forEach((item) => {
      const okCat = category === 'All' || item.dataset.category === category;
      const okQuery = !query || (item.dataset.search ?? '').includes(query);
      const show = okCat && okQuery;
      item.classList.toggle('hidden', !show);
      if (show) visible += 1;
    });
    empty?.classList.toggle('hidden', visible > 0);
    pills.forEach((p) => {
      const on = p.dataset.blogFilter === category;
      p.setAttribute('aria-pressed', String(on));
      ACTIVE.split(' ').forEach((c) => p.classList.toggle(c, on));
      IDLE.split(' ').forEach((c) => p.classList.toggle(c, !on));
    });
  };
  pills.forEach((p) =>
    p.addEventListener('click', () => {
      category = p.dataset.blogFilter ?? 'All';
      apply();
    }),
  );
  $<HTMLInputElement>('#blog-search-input')?.addEventListener('input', (e) => {
    query = (e.target as HTMLInputElement).value.toLowerCase().trim();
    apply();
  });
}

/* ── Contact: smart 3-path intake ──────────────────────────────────── */
const intakeForm = $<HTMLFormElement>('#contact-page-form');
if (intakeForm) {
  const TOPICS = ['diagnostic', 'advisory', 'speaking'] as const;
  type Topic = (typeof TOPICS)[number];
  const ON = 'contact-topic-btn p-3.5 rounded-2xl text-left border transition-all bg-white text-black border-white shadow-md';
  const OFF =
    'contact-topic-btn p-3.5 rounded-2xl text-left border transition-all bg-[#171717] text-white border-white/[0.08] hover:border-white/20';
  const topicInput = $<HTMLInputElement>('#contact-selected-topic');
  const success = $('#contact-success-card');
  let current: Topic = 'diagnostic';

  const select = (raw: string | null) => {
    const normalized = raw === 'fractional' ? 'diagnostic' : raw;
    const key: Topic = (TOPICS as readonly string[]).includes(normalized ?? '') ? (normalized as Topic) : 'diagnostic';
    current = key;
    $$<HTMLButtonElement>('.contact-topic-btn').forEach((btn) => {
      const on = btn.dataset.topic === key;
      btn.className = on ? ON : OFF;
      btn.setAttribute('aria-pressed', String(on));
      if (on && topicInput) topicInput.value = btn.dataset.label ?? key;
    });
    $$('[data-intake-group]').forEach((group) => {
      const on = group.dataset.intakeGroup === key;
      group.classList.toggle('hidden', !on);
      group.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach(
        (field) => {
          field.disabled = !on;
          if (field.dataset.requiredWhenOn === 'true') field.required = on;
        },
      );
    });
    success?.classList.add('hidden');
  };

  $$<HTMLButtonElement>('.contact-topic-btn').forEach((btn) => {
    btn.addEventListener('click', () => select(btn.dataset.topic ?? null));
  });
  // form.reset() restores the default hidden topic value; re-apply the active path.
  intakeForm.addEventListener('intake:reset', () => select(current));
  select(new URLSearchParams(window.location.search).get('topic'));
}

/* ── Netlify Forms over fetch (contact, newsletter, podcast list) ──── */
$$<HTMLFormElement>('form[data-netlify-ajax]').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const original = button?.innerHTML ?? '';
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending…';
    }
    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => {
        if (typeof value === 'string') body.append(key, value);
      });
      const res = await fetch(window.location.pathname, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      form.dispatchEvent(new Event('intake:reset'));
      if (form.id === 'contact-page-form') {
        $('#contact-success-card')?.classList.remove('hidden');
        const topic = $<HTMLInputElement>('#contact-selected-topic')?.value;
        toast(topic ? `Sent to Nick (${topic}).` : 'Message sent to Nick.');
      } else {
        toast(form.dataset.successToast ?? 'Thanks. You are on the list.');
      }
    } catch {
      toast(`Couldn’t send right now. Email ${DATA?.email ?? 'nick@nickcavuoto.com'} directly.`);
    } finally {
      if (button) {
        button.disabled = false;
        button.innerHTML = original;
      }
    }
  });
});
