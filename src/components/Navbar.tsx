import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useServices } from '@/hooks/useBackendData';

const fallbackMegaMenuServices = [
  { _id: 'web-development', title: 'Web Development' },
  { _id: 'mobile-development', title: 'Mobile Development' },
  { _id: 'cloud-solutions', title: 'Cloud Solutions' },
  { _id: 'data-analytics', title: 'Data Analytics' },
  { _id: 'cybersecurity', title: 'Cybersecurity' },
  { _id: 'digital-transformation', title: 'Digital Transformation' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { data: apiServices } = useServices();

  const isHome = location.pathname === '/';
  const menuServices =
    apiServices && apiServices.length > 0 ? apiServices : fallbackMegaMenuServices;

  useEffect(() => {
    const updateHeader = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    setIsServicesOpen(false);
    setIsMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsServicesOpen(false);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const navigateToSection = (sectionId: string) => {
    setIsServicesOpen(false);
    setIsMobileOpen(false);
    if (isHome) {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(sectionId === 'top' ? '/' : `/#${sectionId}`);
    }
  };

  const handleLetsTalk = () => {
    setIsServicesOpen(false);
    setIsMobileOpen(false);
    if (isHome) {
      navigateToSection('contact');
    } else {
      navigate('/contact');
    }
  };

  const solidHeader = !isHome || isScrolled || isServicesOpen;

  return (
    <>
      <header
        ref={headerRef}
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-state-change ease-state-change border-b ${
          solidHeader
            ? 'bg-primary-dark border-border-dark'
            : 'bg-gradient-to-b from-black/55 to-transparent border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
          {/* LEFT: Brand Wordmark + Custom Symbol */}
          <Link
            to="/"
            onClick={() => {
              if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-gutter-sm group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="2" y="4" width="24" height="3" fill="#FFFFFF" />
              <rect x="8" y="12.5" width="18" height="3" fill="#245BDB" />
              <rect x="14" y="21" width="12" height="3" fill="#13A8C7" />
              <rect x="2" y="12.5" width="3" height="11.5" fill="#FFFFFF" />
            </svg>
            <span className="font-display text-title-lg tracking-tight text-off-white font-bold">
              TRINEXTGEN
            </span>
          </Link>

          {/* CENTER: Primary Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-xl">
            <Link
              to="/"
              aria-current={isHome ? 'page' : undefined}
              onClick={() => {
                if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`nav-link-underline font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                isHome ? 'text-off-white' : 'text-muted-text hover:text-off-white'
              }`}
            >
              Home
            </Link>

            {/* Services Mega Menu Trigger */}
            <div className="relative">
              <button
                id="services-menu-btn"
                type="button"
                aria-expanded={isServicesOpen}
                aria-controls="services-mega-menu"
                aria-current={location.pathname.startsWith('/services') ? 'page' : undefined}
                onClick={() => setIsServicesOpen((prev) => !prev)}
                className={`nav-link-underline inline-flex items-center gap-gutter-xs font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                  location.pathname.startsWith('/services') || isServicesOpen
                    ? 'text-off-white'
                    : 'text-muted-text hover:text-off-white'
                }`}
              >
                <span>Services</span>
                <span
                  className={`material-symbols-outlined text-body-sm transition-transform duration-state-change ease-state-change ${
                    isServicesOpen ? 'rotate-180 text-cyan' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigateToSection('solutions')}
              className="nav-link-underline font-label text-label-lg text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              Solutions
            </button>

            <Link
              to="/projects"
              aria-current={location.pathname === '/projects' ? 'page' : undefined}
              className={`nav-link-underline font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                location.pathname === '/projects'
                  ? 'text-off-white'
                  : 'text-muted-text hover:text-off-white'
              }`}
            >
              Projects
            </Link>

            <Link
              to="/about"
              aria-current={location.pathname === '/about' ? 'page' : undefined}
              className={`nav-link-underline font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                location.pathname === '/about'
                  ? 'text-off-white'
                  : 'text-muted-text hover:text-off-white'
              }`}
            >
              About
            </Link>

            <Link
              to="/careers"
              aria-current={location.pathname === '/careers' ? 'page' : undefined}
              className={`nav-link-underline font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                location.pathname === '/careers'
                  ? 'text-off-white'
                  : 'text-muted-text hover:text-off-white'
              }`}
            >
              Careers
            </Link>
          </nav>

          {/* RIGHT: Let's Talk CTA & Mobile Drawer Toggle */}
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={handleLetsTalk}
              data-component-id="button-with-icon"
              data-component-type="button"
              data-component-variant="with-icon"
              className="hidden sm:inline-flex group items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-electric-blue text-on-electric-blue rounded-xs border border-electric-blue font-headline transition-colors duration-state-change ease-state-change hover:bg-off-white hover:text-primary-dark hover:border-off-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              <span data-design-text-token="label-lg" className="font-headline text-label-lg">
                Let&#39;s Talk
              </span>
              <span
                className="material-symbols-outlined text-body-md transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                north_east
              </span>
            </button>

            <button
              id="mobile-menu-open"
              data-component-id="button-icon"
              data-component-type="button"
              data-component-variant="icon"
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-secondary-dark text-off-white border border-border-dark rounded-xs transition-colors duration-state-change ease-state-change hover:border-cyan hover:text-cyan"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>

        {/* SERVICES MEGA MENU (LIVE FROM BACKEND) */}
        {isServicesOpen && (
          <div
            id="services-mega-menu"
            className="bg-secondary-dark border-t border-b border-border-dark"
          >
            <div className="max-w-[1440px] mx-auto px-page-margin py-gutter-2xl grid grid-cols-12 gap-gutter-xl">
              <div className="col-span-4 border-r border-border-dark pr-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-cyan uppercase">
                    01 // Engineering Capabilities
                  </span>
                  <h3 className="font-headline text-headline-sm text-off-white text-balance">
                    Technology, engineering and intelligence working together.
                  </h3>
                  <p className="font-body text-body-sm text-muted-text text-pretty">
                    Explore our live service catalog across web, mobile, cloud, analytics, cybersecurity, and digital transformation.
                  </p>
                </div>
                <Link
                  to="/services"
                  onClick={() => setIsServicesOpen(false)}
                  className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-off-white hover:text-cyan transition-colors duration-state-change ease-state-change"
                >
                  <span>View All {menuServices.length} Services</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    north_east
                  </span>
                </Link>
              </div>
              <div className="col-span-8 grid grid-cols-2 gap-x-gutter-xl gap-y-gutter-md">
                {menuServices.map((service, idx) => {
                  const num = String(idx + 1).padStart(2, '0');
                  return (
                    <Link
                      key={service._id}
                      to={`/services/${service._id}`}
                      onClick={() => setIsServicesOpen(false)}
                      className="group flex items-baseline justify-between py-gutter-sm border-b border-border-dark hover:border-cyan transition-colors duration-state-change ease-state-change"
                    >
                      <span className="font-headline text-body-md text-off-white group-hover:text-cyan">
                        {num} — {service.title}
                      </span>
                      <span
                        className="material-symbols-outlined text-body-sm text-muted-text group-hover:text-cyan"
                        aria-hidden="true"
                      >
                        north_east
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      {isMobileOpen && (
        <div
          id="mobile-drawer"
          className="fixed inset-0 z-50 bg-primary-dark flex flex-col justify-between p-page-margin-mobile overflow-y-auto"
        >
          <div className="flex items-center justify-between h-20 border-b border-border-dark shrink-0">
            <Link
              to="/"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center gap-gutter-sm"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="2" y="4" width="24" height="3" fill="#FFFFFF" />
                <rect x="8" y="12.5" width="18" height="3" fill="#245BDB" />
                <rect x="14" y="21" width="12" height="3" fill="#13A8C7" />
                <rect x="2" y="12.5" width="3" height="11.5" fill="#FFFFFF" />
              </svg>
              <span className="font-display text-title-lg font-bold text-off-white">
                TRINEXTGEN
              </span>
            </Link>
            <button
              id="mobile-menu-close"
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsMobileOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 bg-secondary-dark text-off-white border border-border-dark rounded-xs hover:border-cyan hover:text-cyan"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-gutter-lg py-gutter-xl">
            <Link
              to="/"
              onClick={() => setIsMobileOpen(false)}
              className={`font-headline text-headline-lg-mobile ${
                isHome ? 'text-cyan' : 'text-off-white hover:text-cyan'
              }`}
            >
              Home
            </Link>
            <Link
              to="/services"
              onClick={() => setIsMobileOpen(false)}
              className={`font-headline text-headline-lg-mobile ${
                location.pathname.startsWith('/services')
                  ? 'text-cyan'
                  : 'text-off-white hover:text-cyan'
              }`}
            >
              Services
            </Link>
            <button
              type="button"
              onClick={() => navigateToSection('solutions')}
              className="text-left font-headline text-headline-lg-mobile text-off-white hover:text-cyan"
            >
              Solutions
            </button>
            <Link
              to="/projects"
              onClick={() => setIsMobileOpen(false)}
              className={`font-headline text-headline-lg-mobile ${
                location.pathname === '/projects' ? 'text-cyan' : 'text-off-white hover:text-cyan'
              }`}
            >
              Projects
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileOpen(false)}
              className={`font-headline text-headline-lg-mobile ${
                location.pathname === '/about' ? 'text-cyan' : 'text-off-white hover:text-cyan'
              }`}
            >
              About
            </Link>
            <Link
              to="/careers"
              onClick={() => setIsMobileOpen(false)}
              className={`font-headline text-headline-lg-mobile ${
                location.pathname === '/careers' ? 'text-cyan' : 'text-off-white hover:text-cyan'
              }`}
            >
              Careers
            </Link>
          </nav>

          <div className="pt-gutter-lg border-t border-border-dark flex flex-col gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={handleLetsTalk}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-electric-blue text-on-electric-blue rounded-xs font-headline text-label-lg hover:bg-off-white hover:text-primary-dark transition-colors duration-state-change ease-state-change"
            >
              <span>Let&#39;s Talk</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                north_east
              </span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
