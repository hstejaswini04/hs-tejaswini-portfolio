
import { useEffect, useState, useRef } from 'react';

import {
  Menu,
  X,
  ArrowUpRight
} from 'lucide-react';

import '../styles/navbar.css';

const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const [activeSection, setActiveSection] =
    useState('home');

  const navbarRef = useRef(null);

  useEffect(() => {
    function updateActiveSection() {
      const offset = 180;
      let currentSection = 'home';

      navigation.forEach(({ id }) => {
        const section =
          document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= offset
        ) {
          currentSection = id;
        }
      });

      const reachedBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 30;

      if (reachedBottom) {
        currentSection = 'contact';
      }

      setActiveSection(currentSection);
    }

    updateActiveSection();

    window.addEventListener(
      'scroll',
      updateActiveSection,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      updateActiveSection
    );

    return () => {
      window.removeEventListener(
        'scroll',
        updateActiveSection
      );

      window.removeEventListener(
        'resize',
        updateActiveSection
      );
    };
  }, []);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener(
      'keydown',
      handleEscape
    );

    return () => {
      window.removeEventListener(
        'keydown',
        handleEscape
      );
    };
  }, []);

  function handleNavigation(event, id) {
    event.preventDefault();

    const section = document.getElementById(id);

    if (!section) {
      console.warn(`Section not found: ${id}`);
      return;
    }

    setMenuOpen(false);
    setActiveSection(id);

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const navbarBottom =
          navbarRef.current
            ?.getBoundingClientRect().bottom || 90;

        const heading =
          section.querySelector('.section-heading');

        const target = heading || section;

        const targetPosition =
          target.getBoundingClientRect().top +
          window.scrollY -
          navbarBottom -
          24;

        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: reducedMotion
            ? 'instant'
            : 'smooth'
        });

        window.history.replaceState(
          window.history.state,
          '',
          `#${id}`
        );
      });
    });
  }

  return (
    <header
      className="final-navbar-wrapper"
      ref={navbarRef}
    >

      <nav
        className="final-navbar"
        aria-label="Main navigation"
      >

        <a
          href="#home"
          className="final-brand"
          onClick={(event) =>
            handleNavigation(event, 'home')
          }
        >
          HS Tejaswini<span>.</span>
        </a>

        <div
          id="portfolio-navigation"
          className={
            menuOpen
              ? 'final-nav-links menu-open'
              : 'final-nav-links'
          }
        >

          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={
                activeSection === item.id
                  ? 'final-nav-link active'
                  : 'final-nav-link'
              }
              aria-current={
                activeSection === item.id
                  ? 'location'
                  : undefined
              }
              onClick={(event) =>
                handleNavigation(event, item.id)
              }
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="final-mobile-contact"
            onClick={(event) =>
              handleNavigation(event, 'contact')
            }
          >
            Let's Connect
            <ArrowUpRight size={16} />
          </a>

        </div>

        <a
          href="#contact"
          className="final-nav-contact"
          onClick={(event) =>
            handleNavigation(event, 'contact')
          }
        >
          Let's Connect
          <ArrowUpRight size={15} />
        </a>

        <button
          type="button"
          className="final-menu-toggle"
          aria-label={
            menuOpen
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
        >

          {menuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}

        </button>

      </nav>

    </header>
  );
}
