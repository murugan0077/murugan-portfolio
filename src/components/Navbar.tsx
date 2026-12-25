/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Home, User, Code, Briefcase, Mail, ChevronDown, Award, Compass, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');
  const themeLabel = light ? 'Switch to dark mode' : 'Switch to light mode';

  function toggleTheme() {
    const next = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#03040c' : '#f5f7fc');
    setLight(!light);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch { /* Keep the selection for this page when storage is blocked. */ }
  }

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (href: string) => {
    setDropdownOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Determine active states for main items
  const isHomeActive = activeSection === 'home';
  const isAboutActive = ['disciplines', 'certifications', 'journey'].includes(activeSection);
  const isSkillsActive = activeSection === 'skills';
  const isWorkActive = activeSection === 'projects';
  const isContactActive = activeSection === 'contact';

  return (
    <>
      {/* Top Header Bar */}
      <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-12 py-5 flex justify-between items-center relative w-full">
          {/* Logo on the left (clickable & pointer-events-auto) */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="pointer-events-auto font-logo italic font-bold text-3xl tracking-tighter text-txt-primary hover:opacity-80 transition-opacity select-none"
          >
            MS
          </a>

          {/* Centered Pill Navigation (pointer-events-auto) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 pointer-events-auto">
            <nav
              className={`flex items-center gap-1 p-1 bg-bg-card/60 border rounded-full transition-all duration-300 backdrop-blur-md ${
                scrolled ? 'border-border-hi shadow-lg' : 'border-border-soft'
              }`}
            >
              {/* Home */}
              <a
                aria-label="Home"
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#home');
                }}
                className={`flex items-center gap-1.5 px-2.5 min-[380px]:px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 ${
                  isHomeActive
                    ? 'bg-border-hi text-txt-primary shadow-sm'
                    : 'text-secondary hover:text-txt-primary hover:bg-border-soft'
                }`}
              >
                <Home size={13} className={isHomeActive ? 'text-txt-primary' : 'text-secondary'} />
                <span className="hidden md:inline">Home</span>
              </a>

              {/* About with Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  aria-label="About" aria-expanded={dropdownOpen}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`flex items-center gap-1.5 px-2.5 min-[380px]:px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                    isAboutActive
                      ? 'bg-border-hi text-txt-primary shadow-sm'
                      : 'text-secondary hover:text-txt-primary hover:bg-border-soft'
                  }`}
                >
                  <User size={13} className={isAboutActive ? 'text-txt-primary' : 'text-secondary'} />
                  <span className="hidden md:inline">About</span>
                  <ChevronDown size={11} className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-44 bg-bg-card/95 border border-border-hi rounded-xl p-1.5 shadow-2xl backdrop-blur-lg z-50"
                    >
                      <a
                        href="#journey"
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick('#journey');
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          activeSection === 'journey' ? 'bg-border-hi text-txt-primary' : 'text-secondary hover:text-txt-primary hover:bg-border-soft'
                        }`}
                      >
                        <Compass size={12} />
                        <span>My Journey</span>
                      </a>
                      <a
                        href="#disciplines"
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick('#disciplines');
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          activeSection === 'disciplines' ? 'bg-border-hi text-txt-primary' : 'text-secondary hover:text-txt-primary hover:bg-border-soft'
                        }`}
                      >
                        <Heart size={12} />
                        <span>Disciplines</span>
                      </a>
                      <a
                        href="#certifications"
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick('#certifications');
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          activeSection === 'certifications' ? 'bg-border-hi text-txt-primary' : 'text-secondary hover:text-txt-primary hover:bg-border-soft'
                        }`}
                      >
                        <Award size={12} />
                        <span>Certifications</span>
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Skills */}
              <a
                aria-label="Skills"
                href="#skills"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#skills');
                }}
                className={`flex items-center gap-1.5 px-2.5 min-[380px]:px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 ${
                  isSkillsActive
                    ? 'bg-border-hi text-txt-primary shadow-sm'
                    : 'text-secondary hover:text-txt-primary hover:bg-border-soft'
                }`}
              >
                <Code size={13} className={isSkillsActive ? 'text-txt-primary' : 'text-secondary'} />
                <span className="hidden md:inline">Skills</span>
              </a>

              {/* Work */}
              <a
                aria-label="Work"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#projects');
                }}
                className={`flex items-center gap-1.5 px-2.5 min-[380px]:px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 ${
                  isWorkActive
                    ? 'bg-border-hi text-txt-primary shadow-sm'
                    : 'text-secondary hover:text-txt-primary hover:bg-border-soft'
                }`}
              >
                <Briefcase size={13} className={isWorkActive ? 'text-txt-primary' : 'text-secondary'} />
                <span className="hidden md:inline">Work</span>
              </a>

              {/* Contact */}
              <a
                aria-label="Contact"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#contact');
                }}
                className={`flex items-center gap-1.5 px-2.5 min-[380px]:px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 ${
                  isContactActive
                    ? 'bg-border-hi text-txt-primary shadow-sm'
                    : 'text-secondary hover:text-txt-primary hover:bg-border-soft'
                }`}
              >
                <Mail size={13} className={isContactActive ? 'text-txt-primary' : 'text-secondary'} />
                <span className="hidden md:inline">Contact</span>
              </a>
            </nav>
          </div>

          <button type="button" onClick={toggleTheme} title={themeLabel} aria-label={themeLabel}
            className="pointer-events-auto grid place-items-center size-9 sm:size-10 rounded-full bg-bg-card/90 border border-border-hi text-txt-primary hover:text-amber-accent cursor-pointer backdrop-blur-md shadow-sm">
            {light ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </header>
    </>
  );
}
