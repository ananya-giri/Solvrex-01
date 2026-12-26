'use client';

import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import GooeyNav from './GooeyNav';
import { useTheme } from './ThemeProvider';
import { navPreviews } from '../lib/site';
import { preloadAboutLanyard } from './AboutLanyard';
import './StaggeredMenu.css';

function SolvrexMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 72 64"
      fill="none"
      aria-hidden="true"
      className="sm-logo-mark"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path
          d="M8 10 L17.3 18.5 L26.6 10 L36 19.5 L45.4 10 L54.7 18.5 L64 10 V32.5 L36 55 L8 32.5 Z"
          strokeWidth="4.6"
        />
        <line x1="36" y1="30" x2="21.5" y2="24" strokeWidth="3.2" />
        <line x1="36" y1="30" x2="50.5" y2="24" strokeWidth="3.2" />
        <line x1="36" y1="30" x2="26.5" y2="43.5" strokeWidth="3.2" />
        <line x1="36" y1="30" x2="45.5" y2="43.5" strokeWidth="3.2" />
      </g>
      <g fill="currentColor">
        <circle cx="8" cy="10" r="4.2" />
        <circle cx="26.6" cy="10" r="4.2" />
        <circle cx="45.4" cy="10" r="4.2" />
        <circle cx="64" cy="10" r="4.2" />
        <circle cx="36" cy="30" r="4.8" />
        <circle cx="21.5" cy="24" r="3.4" />
        <circle cx="50.5" cy="24" r="3.4" />
        <circle cx="26.5" cy="43.5" r="3.4" />
        <circle cx="45.5" cy="43.5" r="3.4" />
      </g>
    </svg>
  );
}

/**
 * @param {{
 *   position?: 'left' | 'right';
 *   colors?: string[];
 *   items?: Array<{ label: string; link: string; ariaLabel?: string; description?: string }>;
 *   socialItems?: Array<{ label: string; link: string }>;
 *   displaySocials?: boolean;
 *   displayItemNumbering?: boolean;
 *   className?: string;
 *   logoUrl?: string;
 *   menuButtonColor?: string;
 *   openMenuButtonColor?: string;
 *   accentColor?: string;
 *   changeMenuColorOnOpen?: boolean;
 *   isFixed?: boolean;
 *   closeOnClickAway?: boolean;
 *   onMenuOpen?: () => void;
 *   onMenuClose?: () => void;
 * }} props
 */
export const StaggeredMenu = ({
  position = 'right',
  colors = ['#B497CF', '#5227FF'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className = undefined,
  menuButtonColor = '#fff',
  openMenuButtonColor = '#111113',
  accentColor = '#2563eb',
  changeMenuColorOnOpen = true,
  isFixed = false,
  closeOnClickAway = true,
  onMenuOpen = undefined,
  onMenuClose = undefined
}) => {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [optimistic, setOptimistic] = useState(null);
  const [hoveredPreview, setHoveredPreview] = useState(null);
  const hoverCloseTimerRef = useRef(null);
  const openRef = useRef(false);

  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const clearHoverTimer = useCallback(() => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const schedulePreviewClose = useCallback(() => {
    clearHoverTimer();
    hoverCloseTimerRef.current = setTimeout(() => {
      setHoveredPreview(null);
    }, 150);
  }, [clearHoverTimer]);

  const closePreviewNow = useCallback(() => {
    clearHoverTimer();
    setHoveredPreview(null);
  }, [clearHoverTimer]);

  React.useEffect(() => () => clearHoverTimer(), [clearHoverTimer]);
  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const preLayerElsRef = useRef([]);
  const plusHRef = useRef(null);
  const plusVRef = useRef(null);
  const iconRef = useRef(null);
  const textInnerRef = useRef(null);
  const textWrapRef = useRef(null);
  const [textLines, setTextLines] = useState(['Menu', 'Close']);

  const openTlRef = useRef(null);
  const closeTweenRef = useRef(null);
  const spinTweenRef = useRef(null);
  const textCycleAnimRef = useRef(null);
  const colorTweenRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const busyRef = useRef(false);
  const itemEntranceTweenRef = useRef(null);

  const closedButtonColor = isLight ? '#111113' : overDark ? menuButtonColor : '#111113';

  React.useEffect(() => {
    let ticking = false;
    const updateScrollState = () => {
      const hero = document.getElementById('hero');
      const headerHeight = 56;
      const nextScrolled = hero
        ? hero.getBoundingClientRect().bottom <= headerHeight
        : window.scrollY > 480;

      const darkSections = document.querySelectorAll('#hero, [data-header-dark]');
      let nextOverDark = false;
      darkSections.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top <= headerHeight && r.bottom >= headerHeight) {
          nextOverDark = true;
        }
      });

      setScrolled(prev => (prev === nextScrolled ? prev : nextScrolled));
      setOverDark(prev => (prev === nextOverDark ? prev : nextOverDark));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchmove', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const observed = document.querySelectorAll('#hero, [data-header-dark]');
    let observer = null;
    if (observed.length && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(updateScrollState, {
        rootMargin: '-56px 0px 0px 0px',
        threshold: [0, 0.01, 1]
      });
      observed.forEach(el => observer.observe(el));
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchmove', onScroll);
      window.removeEventListener('resize', onScroll);
      observer?.disconnect();
    };
  }, [pathname]);

  const topBarItems = items
    .filter(it => it.link !== '/contact' && it.link !== '#contact')
    .map(it => ({
      label: it.label,
      href: it.link
    }));

  const matchedTopIndex = topBarItems.findIndex(it => {
    if (it.href === '/') return pathname === '/';
    if (pathname === it.href || pathname.startsWith(`${it.href}/`)) return true;
    if (it.href === '/resources' && (pathname === '/blogs' || pathname.startsWith('/blogs/'))) return true;
    return false;
  });
  const activeTopIndex =
    optimistic && optimistic.from === pathname
      ? optimistic.index
      : matchedTopIndex >= 0
        ? matchedTopIndex
        : 0;

  const activePreviewKey = !scrolled && !open ? hoveredPreview : null;
  const activePreview = activePreviewKey ? navPreviews[activePreviewKey] : null;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const plusH = plusHRef.current;
      const plusV = plusVRef.current;
      const icon = iconRef.current;
      const textInner = textInnerRef.current;
      if (!panel || !plusH || !plusV || !icon || !textInner) return;

      let preLayers = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll('.sm-prelayer'));
      }
      preLayerElsRef.current = preLayers;

      const offscreen = position === 'left' ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen, opacity: 1 });
      if (preContainer) {
        gsap.set(preContainer, { xPercent: 0, opacity: 1 });
      }
      gsap.set(plusH, { transformOrigin: '50% 50%', rotate: 0 });
      gsap.set(plusV, { transformOrigin: '50% 50%', rotate: 90 });
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      gsap.set(textInner, { yPercent: 0 });
      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    });
    return () => ctx.revert();
  }, [menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }
    itemEntranceTweenRef.current?.kill();

    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
    const numberEls = Array.from(panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item'));
    const socialTitle = panel.querySelector('.sm-socials-title');
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));

    const offscreen = position === 'left' ? -100 : 100;
    const layerStates = layers.map(el => ({ el, start: offscreen }));
    const panelStart = offscreen;

    if (itemEls.length) {
      gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    }
    if (numberEls.length) {
      gsap.set(numberEls, { '--sm-num-opacity': 0 });
    }
    if (socialTitle) {
      gsap.set(socialTitle, { opacity: 0 });
    }
    if (socialLinks.length) {
      gsap.set(socialLinks, { y: 25, opacity: 0 });
    }

    const preContainer = preLayersRef.current;
    if (preContainer) gsap.set(preContainer, { opacity: 1 });
    gsap.set([panel, ...layers], { opacity: 1 });

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(ls.el, { xPercent: ls.start }, { xPercent: 0, duration: 0.36, ease: 'power3.out' }, i * 0.045);
    });
    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.045 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.05 : 0);
    const panelDuration = 0.44;
    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: 'power3.out' },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStartRatio = 0.12;
      const itemsStart = panelInsertTime + panelDuration * itemsStartRatio;
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.55,
          ease: 'power3.out',
          stagger: { each: 0.05, from: 'start' }
        },
        itemsStart
      );
      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            duration: 0.4,
            ease: 'power2.out',
            '--sm-num-opacity': 1,
            stagger: { each: 0.045, from: 'start' }
          },
          itemsStart + 0.06
        );
      }
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.4;
      if (socialTitle) {
        tl.to(
          socialTitle,
          {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out'
          },
          socialsStart
        );
      }
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: { each: 0.08, from: 'start' },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: 'opacity' });
            }
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, [position]);

  const playOpen = useCallback(() => {
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback('onComplete', () => {
        busyRef.current = false;
      });
      tl.eventCallback('onInterrupt', () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    itemEntranceTweenRef.current?.kill();

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const all = [...layers, panel];
    closeTweenRef.current?.kill();
    const offscreen = position === 'left' ? -100 : 100;
    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.24,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: () => {
        const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
        if (itemEls.length) {
          gsap.set(itemEls, { yPercent: 140, rotate: 10 });
        }
        const numberEls = Array.from(panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item'));
        if (numberEls.length) {
          gsap.set(numberEls, { '--sm-num-opacity': 0 });
        }
        const socialTitle = panel.querySelector('.sm-socials-title');
        const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });
        busyRef.current = false;
      }
    });
  }, [position]);

  const animateIcon = useCallback(opening => {
    const icon = iconRef.current;
    if (!icon) return;
    spinTweenRef.current?.kill();
    if (opening) {
      spinTweenRef.current = gsap.to(icon, { rotate: 225, duration: 0.8, ease: 'power4.out', overwrite: 'auto' });
    } else {
      spinTweenRef.current = gsap.to(icon, { rotate: 0, duration: 0.35, ease: 'power3.inOut', overwrite: 'auto' });
    }
  }, []);

  const animateColor = useCallback(
    opening => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        const targetColor = opening ? openMenuButtonColor : closedButtonColor;
        colorTweenRef.current = gsap.to(btn, {
          color: targetColor,
          delay: opening ? 0.18 : 0,
          duration: 0.25,
          ease: 'power2.out'
        });
      } else {
        gsap.set(btn, { color: closedButtonColor });
      }
    },
    [openMenuButtonColor, closedButtonColor, changeMenuColorOnOpen]
  );

  React.useEffect(() => {
    if (toggleBtnRef.current) {
      colorTweenRef.current?.kill();
      const targetColor = openRef.current && changeMenuColorOnOpen ? openMenuButtonColor : closedButtonColor;
      gsap.to(toggleBtnRef.current, {
        color: targetColor,
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  }, [changeMenuColorOnOpen, closedButtonColor, openMenuButtonColor]);

  const animateText = useCallback(opening => {
    const inner = textInnerRef.current;
    if (!inner) return;
    textCycleAnimRef.current?.kill();

    const currentLabel = opening ? 'Menu' : 'Close';
    const targetLabel = opening ? 'Close' : 'Menu';
    const cycles = 3;
    const seq = [currentLabel];
    let last = currentLabel;
    for (let i = 0; i < cycles; i++) {
      last = last === 'Menu' ? 'Close' : 'Menu';
      seq.push(last);
    }
    if (last !== targetLabel) seq.push(targetLabel);
    seq.push(targetLabel);
    setTextLines(seq);

    gsap.set(inner, { yPercent: 0 });
    const lineCount = seq.length;
    const finalShift = ((lineCount - 1) / lineCount) * 100;
    textCycleAnimRef.current = gsap.to(inner, {
      yPercent: -finalShift,
      duration: 0.5 + lineCount * 0.07,
      ease: 'power4.out'
    });
  }, []);

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);
    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }
    animateIcon(target);
    animateColor(target);
    animateText(target);
  }, [playOpen, playClose, animateIcon, animateColor, animateText, onMenuOpen, onMenuClose]);

  const closeMenu = useCallback(() => {
    if (openRef.current) {
      openRef.current = false;
      setOpen(false);
      onMenuClose?.();
      playClose();
      animateIcon(false);
      animateColor(false);
      animateText(false);
    }
  }, [playClose, animateIcon, animateColor, animateText, onMenuClose]);

  React.useEffect(() => {
    if (open) {
      document.documentElement.dataset.menuOpen = 'true';
    } else {
      delete document.documentElement.dataset.menuOpen;
    }
    window.dispatchEvent(new Event('solvrex:menu-toggle'));
    return () => {
      delete document.documentElement.dataset.menuOpen;
      window.dispatchEvent(new Event('solvrex:menu-toggle'));
    };
  }, [open]);

  React.useEffect(() => {
    if (!closeOnClickAway || !open) return;

    const handleClickOutside = event => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, [closeOnClickAway, open, closeMenu]);

  return (
    <div
      className={(className ? className + ' ' : '') + 'staggered-menu-wrapper' + (isFixed ? ' fixed-wrapper' : '')}
      style={accentColor ? { ['--sm-accent']: accentColor } : undefined}
      data-position={position}
      data-open={open || undefined}
      data-scrolled={scrolled || undefined}
      data-over-dark={overDark || undefined}
      data-theme={theme}
    >
      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {(() => {
          const raw = colors && colors.length ? colors.slice(0, 4) : ['#1e1e22', '#35353c'];
          let arr = [...raw];
          if (arr.length >= 3) {
            const mid = Math.floor(arr.length / 2);
            arr.splice(mid, 1);
          }
          return arr.map((c, i) => <div key={i} className="sm-prelayer" style={{ background: c }} />);
        })()}
      </div>
      <header className="staggered-menu-header" aria-label="Main navigation header">
        <Link href="/" className="sm-logo" aria-label="Solvrex Home" onClick={closeMenu}>
          <SolvrexMark />
          <span className="sm-logo-text">Solvrex</span>
        </Link>

        {!isMobile && (
          <div className="sm-inline-nav" aria-label="Primary navigation">
            <GooeyNav
              items={topBarItems}
              activeIndex={activeTopIndex}
              onChange={index => {
                setOptimistic({ from: pathname, index });
                closePreviewNow();
              }}
              onItemHover={(_, item) => {
                clearHoverTimer();
                if (item?.href && navPreviews[item.href]) {
                  setHoveredPreview(item.href);
                } else {
                  setHoveredPreview(null);
                }
              }}
              onMenuLeave={schedulePreviewClose}
              theme={theme}
              size="sm"
              frame={true}
              color={isLight ? '#0b0f19' : '#f4f4f5'}
              activeTextColor={isLight ? '#ffffff' : '#0b0f19'}
              colors={isLight ? ['#0b0f19', '#27272a', '#52525b'] : ['#ffffff', '#e4e4e7', '#a1a1aa']}
              particleCount={8}
              spread={36}
              animationTime={360}
              timeVariance={120}
              gooeyness={0.42}
              wobble={0.35}
              hoverEffect={true}
            />
          </div>
        )}

        <div className="sm-header-right">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            className="sm-theme-toggle"
          >
            {isLight ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4">
                <circle cx="12" cy="12" r="4" />
                <path
                  strokeLinecap="round"
                  d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                />
              </svg>
            )}
          </button>
          <div className="sm-swap-slot">
            <button
              ref={toggleBtnRef}
              className="sm-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              onClick={toggleMenu}
              type="button"
            >
              <span ref={textWrapRef} className="sm-toggle-textWrap" aria-hidden="true">
                <span ref={textInnerRef} className="sm-toggle-textInner">
                  {textLines.map((l, i) => (
                    <span className="sm-toggle-line" key={i}>
                      {l}
                    </span>
                  ))}
                </span>
              </span>
              <span ref={iconRef} className="sm-icon" aria-hidden="true">
                <span ref={plusHRef} className="sm-icon-line" />
                <span ref={plusVRef} className="sm-icon-line sm-icon-line-v" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {!isMobile && (
        <div
          className={`sm-mega-panel${activePreview ? ' is-open' : ''}`}
          onMouseEnter={clearHoverTimer}
          onMouseLeave={schedulePreviewClose}
          aria-hidden={!activePreview}
        >
          {activePreview && (
            <div className="sm-mega-inner">
              <div className="sm-mega-grid">
                {activePreview.items.map(item => (
                  <Link
                    key={item.title}
                    href={item.href}
                    prefetch={true}
                    className="sm-mega-card"
                    onClick={closePreviewNow}
                  >
                    <div className="sm-mega-card-top">
                      <span className="sm-mega-title">{item.title}</span>
                      {item.meta && <span className="sm-mega-meta">{item.meta}</span>}
                    </div>
                    <p className="sm-mega-desc">{item.description}</p>
                  </Link>
                ))}
              </div>

              <div className="sm-mega-footer">
                <div className="sm-mega-footer-left">
                  <span className="sm-mega-kicker">{activePreview.heading}</span>
                  <p className="sm-mega-subtext">{activePreview.subtext}</p>
                </div>
                <div className="sm-mega-footer-mid">
                  <span className="sm-mega-kicker">{activePreview.highlightLabel}</span>
                  <p className="sm-mega-highlight">→ {activePreview.highlightTitle}</p>
                </div>
                <Link
                  href={activePreview.ctaHref}
                  prefetch={true}
                  className="sm-mega-cta"
                  onClick={closePreviewNow}
                >
                  {activePreview.ctaLabel} →
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      <aside id="staggered-menu-panel" ref={panelRef} className="staggered-menu-panel" aria-hidden={!open}>
        <div className="sm-panel-inner">
          <ul className="sm-panel-list" role="list" data-numbering={displayItemNumbering || undefined}>
            {items && items.length ? (
              items.map((it, idx) => (
                <li className="sm-panel-itemWrap" key={it.label + idx}>
                  {it.link.startsWith('/') ? (
                    <Link
                      className="sm-panel-item"
                      href={it.link}
                      prefetch={true}
                      aria-label={it.ariaLabel}
                      data-index={idx + 1}
                      onMouseEnter={it.link === '/about' ? preloadAboutLanyard : undefined}
                      onFocus={it.link === '/about' ? preloadAboutLanyard : undefined}
                      onTouchStart={it.link === '/about' ? preloadAboutLanyard : undefined}
                      onClick={closeMenu}
                    >
                      <span className="sm-panel-itemLabel">{it.label}</span>
                    </Link>
                  ) : (
                    <a
                      className="sm-panel-item"
                      href={it.link}
                      aria-label={it.ariaLabel}
                      data-index={idx + 1}
                      onClick={closeMenu}
                    >
                      <span className="sm-panel-itemLabel">{it.label}</span>
                    </a>
                  )}
                </li>
              ))
            ) : (
              <li className="sm-panel-itemWrap" aria-hidden="true">
                <span className="sm-panel-item">
                  <span className="sm-panel-itemLabel">No items</span>
                </span>
              </li>
            )}
          </ul>
          {displaySocials && socialItems && socialItems.length > 0 && (
            <div className="sm-socials" aria-label="Contact links">
              <h3 className="sm-socials-title">Get in touch</h3>
              <ul className="sm-socials-list" role="list">
                {socialItems.map((s, i) => (
                  <li key={s.label + i} className="sm-socials-item">
                    <a href={s.link} target="_blank" rel="noopener noreferrer" className="sm-socials-link">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default StaggeredMenu;
