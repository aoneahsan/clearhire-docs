/**
 * More from Zaions — the band above the footer on every docs page (AMENDMENT 54; the app's `EcosystemBand` and the
 * dummy's `ecosystem.js` are its behaviour spec).
 *
 * 🔴 IT MOVES ONLY WHILE NOBODY IS READING IT. A slide every 10 s; the pointer over the band, focus inside it, or the
 *    pause button holds it; reduced motion and a hidden tab never start it. The track's live region speaks only while
 *    held, so a screen reader is not read a product every ten seconds. The timer is motion, not a data poll.
 * 🔴 THE TRACK IS ITS OWN CONTAINING BLOCK (`position: relative`). The visually hidden "(opens in a new tab)" on each
 *    Visit link is absolutely positioned; in the app it escaped an unpositioned track and made the page 8,587 px wide
 *    (2026-12-02). Prerendered: every slide and link is in the HTML a crawler reads.
 * The `data-band-*` hooks are the dummy's (`ecosystem.js`), so the same probe checks the band on every surface.
 * 🔴 OUR PRODUCTS ARE DO-FOLLOW: a plain anchor with `rel="noopener"`, never Docusaurus's `noreferrer` default.
 */
import Link from '@docusaurus/Link';
import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';

import { BAND, productCount, t } from './data';
import styles from './ecosystem.module.css';

const SLIDE_MS = 10_000;

function Arrow({ direction }: { readonly direction: 'prev' | 'next' }): ReactNode {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.flip}>
      <path d={direction === 'prev' ? 'm12.5 4.5-5.5 5.5 5.5 5.5' : 'm7.5 4.5 5.5 5.5-5.5 5.5'} />
    </svg>
  );
}

/** Follows `prefers-reduced-motion` live; false until mounted, so the server renders a still band either way. */
function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = (): void => setReduced(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);
  return reduced;
}

export default function EcosystemBand(): ReactNode {
  const reduced = useReducedMotion();
  const band = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const total = BAND.length;
  const paused = held || hovered || focused || reduced || hidden;

  useEffect(() => {
    const el = band.current;
    if (el === null) return undefined;
    const enter = (): void => setHovered(true);
    const leave = (): void => setHovered(false);
    const focusIn = (): void => setFocused(true);
    const focusOut = (event: FocusEvent): void => {
      if (!(event.relatedTarget instanceof Node) || !el.contains(event.relatedTarget)) setFocused(false);
    };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('focusin', focusIn);
    el.addEventListener('focusout', focusOut);
    return () => {
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('focusin', focusIn);
      el.removeEventListener('focusout', focusOut);
    };
  }, []);

  const step = useCallback((): number => {
    const slides = track.current?.children;
    if (slides === undefined || slides.length < 2) return track.current?.clientWidth ?? 1;
    const first = slides.item(0);
    const second = slides.item(1);
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return track.current?.clientWidth ?? 1;
    return Math.abs(second.offsetLeft - first.offsetLeft) || 1;
  }, []);

  const show = useCallback(
    (next: number): void => {
      const el = track.current;
      if (el === null) return;
      const target = (next + total) % total;
      const rtl = getComputedStyle(el).direction === 'rtl';
      el.scrollTo({ left: (rtl ? -1 : 1) * target * step() });
      setIndex(target);
    },
    [step, total],
  );

  /* The position follows the track however it moved: arrow, timer or a swipe. */
  useEffect(() => {
    const el = track.current;
    if (el === null) return undefined;
    let settle: number | undefined;
    const onScroll = (): void => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => setIndex(Math.min(Math.round(Math.abs(el.scrollLeft) / step()), total - 1)), 120);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(settle);
      el.removeEventListener('scroll', onScroll);
    };
  }, [step, total]);

  useEffect(() => {
    const onVisibility = (): void => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setTimeout(() => show(index + 1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, show]);

  return (
    <section
      ref={band}
      className={styles.band}
      aria-roledescription="carousel"
      aria-labelledby="zaions-h"
      data-zaions-band=""
    >
      <div className="container">
        <div className={styles.head}>
          <div>
            <span className={styles.clause}>{t('common:ecosystem.band.eyebrow')}</span>
            <h2 id="zaions-h" className={styles.title}>{t('common:ecosystem.band.title')}</h2>
            <p className={styles.lead}>{t('common:ecosystem.band.lead', { count: productCount(BAND) })}</p>
          </div>
          <div className={styles.controls}>
            <button type="button" className={styles.icon} aria-label={t('common:ecosystem.band.previous')} onClick={() => show(index - 1)}>
              <Arrow direction="prev" />
            </button>
            <button
              type="button"
              className={styles.icon}
              aria-pressed={held}
              data-band-toggle=""
              aria-label={held ? t('common:ecosystem.band.play') : t('common:ecosystem.band.pause')}
              onClick={() => setHeld((value) => !value)}
            >
              {held ? (
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6.5 4.2v11.6L16 10z" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M7 4.5v11M13 4.5v11" /></svg>
              )}
            </button>
            <button type="button" className={styles.icon} aria-label={t('common:ecosystem.band.next')} onClick={() => show(index + 1)}>
              <Arrow direction="next" />
            </button>
          </div>
        </div>
        <ul ref={track} className={styles.track} aria-live={paused ? 'polite' : 'off'} data-band-track="">
          {BAND.map((product, i) => (
            <li key={product.id} className={styles.slide} aria-roledescription="slide" aria-label={t('common:ecosystem.band.position', { current: i + 1, total })}>
              <article className={styles.card}>
                <div className={styles.cardHead}>
                  <img src={product.logo} width={40} height={40} alt="" loading={i === 0 ? 'eager' : 'lazy'} className={styles.mark} />
                  <div className={styles.minw0}>
                    <p className={styles.name}>{product.name}</p>
                    <p className={styles.category}>{t(`common:ecosystem.products.${product.id}.category`)}</p>
                  </div>
                </div>
                <p className={styles.line}>{t(`common:ecosystem.products.${product.id}.card`)}</p>
                <div className={styles.actions}>
                  <a href={product.liveUrl} target="_blank" rel="noopener" className={styles.visit}>
                    {t('common:ecosystem.visit', { name: product.visitName })}
                    <span className={styles.srOnly}> {t('common:link.newTab')}</span>
                  </a>
                  <Link to={`/ecosystem/${product.id}/`} className={styles.details}>
                    {t('common:ecosystem.details')}
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <div className={styles.foot}>
          <p className={styles.position} data-band-pos="">{t('common:ecosystem.band.position', { current: index + 1, total })}</p>
          <Link to="/ecosystem/" className={styles.seeAll}>
            {t('common:ecosystem.band.seeAll')}
          </Link>
        </div>
      </div>
    </section>
  );
}
