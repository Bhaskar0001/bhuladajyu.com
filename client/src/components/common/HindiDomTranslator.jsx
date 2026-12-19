import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { EXACT_PHRASES_HI, REGEX_RULES_HI, WORD_MAP_HI } from '../../data/hindiDictionary.js';

const originalTextNodes = new WeakMap();
const originalAttrs = new WeakMap();
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'SVG', 'PATH', 'NOSCRIPT']);

// Pre-sort longest words first so multi-word tokens replace cleanly
const WORD_ENTRIES = Object.entries(WORD_MAP_HI).sort((a, b) => b[0].length - a[0].length);

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function translateString(raw) {
  if (!raw || typeof raw !== 'string') return raw;
  const trimmed = raw.trim();
  if (!trimmed) return raw;

  // Skip pure numbers, URLs, coordinates, phone numbers, emails
  if (/^[\d\s+().°,°NSEW/:—–-]+$/.test(trimmed)) return raw;
  if (/^(https?:\/\/|\/images\/|\/videos\/|mailto:)/i.test(trimmed)) return raw;
  if (trimmed.includes('@') && trimmed.includes('.')) return raw;

  // 1. Exact phrase match
  if (EXACT_PHRASES_HI[trimmed]) {
    const leading = raw.slice(0, raw.indexOf(trimmed));
    const trailing = raw.slice(raw.indexOf(trimmed) + trimmed.length);
    return leading + EXACT_PHRASES_HI[trimmed] + trailing;
  }

  // 2. Regex dynamic patterns
  for (const [re, rep] of REGEX_RULES_HI) {
    if (re.test(trimmed)) {
      const translated = trimmed.replace(re, rep);
      // Translate inner captured English nouns if present in exact dictionary
      let finalStr = translated;
      for (const [en, hi] of Object.entries(EXACT_PHRASES_HI)) {
        if (en.length >= 4 && finalStr.includes(en)) {
          finalStr = finalStr.split(en).join(hi);
        }
      }
      const leading = raw.slice(0, raw.indexOf(trimmed));
      const trailing = raw.slice(raw.indexOf(trimmed) + trimmed.length);
      return leading + finalStr + trailing;
    }
  }

  // 3. Multi-phrase / exact substring replacement inside longer sentences
  let out = raw;
  let changed = false;
  for (const [en, hi] of WORD_ENTRIES) {
    if (en.includes(' ')) {
      if (out.includes(en)) {
        out = out.split(en).join(hi);
        changed = true;
      }
    } else if (en.length >= 4) {
      const r = new RegExp(`\\b${escapeRegex(en)}\\b`, 'g');
      if (r.test(out)) {
        out = out.replace(r, hi);
        changed = true;
      }
    }
  }

  return changed ? out : raw;
}

function processNode(node, lang) {
  if (!node) return;

  if (node.nodeType === Node.TEXT_NODE) {
    const parent = node.parentElement;
    if (!parent || SKIP_TAGS.has(parent.tagName)) return;

    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue);
    }

    if (lang === 'hi') {
      const orig = originalTextNodes.get(node);
      const hi = translateString(orig);
      if (node.nodeValue !== hi) node.nodeValue = hi;
    } else {
      const orig = originalTextNodes.get(node);
      if (orig !== undefined && node.nodeValue !== orig) {
        node.nodeValue = orig;
      }
    }
    return;
  }

  if (node.nodeType !== Node.ELEMENT_NODE) return;
  if (SKIP_TAGS.has(node.tagName)) return;

  // Skip the language switcher button itself so users always see "EN / हिंदी"
  if (node.getAttribute('data-no-translate') === 'true') return;

  // Translate placeholder / title / aria-label attributes
  const attrs = ['placeholder', 'title', 'aria-label'];
  for (const attr of attrs) {
    if (node.hasAttribute(attr)) {
      let map = originalAttrs.get(node);
      if (!map) {
        map = {};
        originalAttrs.set(node, map);
      }
      if (!(attr in map)) map[attr] = node.getAttribute(attr);
      const target = lang === 'hi' ? translateString(map[attr]) : map[attr];
      if (node.getAttribute(attr) !== target) node.setAttribute(attr, target);
    }
  }

  for (const child of node.childNodes) {
    processNode(child, lang);
  }
}

export default function HindiDomTranslator() {
  const { lang } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    document.documentElement.classList.toggle('hk-lang-hi', lang === 'hi');

    const root = document.getElementById('root');
    if (!root) return undefined;

    // Initial full-tree pass (+ quick follow-up after animated route transitions settle)
    processNode(root, lang);
    const t1 = setTimeout(() => processNode(root, lang), 120);
    const t2 = setTimeout(() => processNode(root, lang), 520);

    if (lang !== 'hi') {
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    // Observe newly mounted routes, drawers, modals, API-loaded cards, map popups
    let timer = null;
    const observer = new MutationObserver((mutations) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        for (const m of mutations) {
          if (m.type === 'childList') {
            m.addedNodes.forEach((n) => processNode(n, 'hi'));
          }
        }
      }, 40);
    });

    observer.observe(root, { childList: true, subtree: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, [lang, pathname]);

  return null;
}
