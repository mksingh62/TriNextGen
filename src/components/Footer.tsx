import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useServices } from '@/hooks/useBackendData';

const fallbackFooterServices = [
  { _id: 'web-development', title: 'Web Development' },
  { _id: 'mobile-development', title: 'Mobile Development' },
  { _id: 'cloud-solutions', title: 'Cloud Solutions' },
  { _id: 'data-analytics', title: 'Data Analytics' },
  { _id: 'cybersecurity', title: 'Cybersecurity' },
  { _id: 'digital-transformation', title: 'Digital Transformation' },
];

const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const { data: apiServices } = useServices();

  const footerServices =
    apiServices && apiServices.length > 0 ? apiServices : fallbackFooterServices;

  const handleSectionLink = (sectionId: string) => {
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

  return (
    <footer className="bg-primary-dark text-off-white pt-section-sm lg:pt-section-lg border-t border-border-dark overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-gutter-2xl border-b border-border-dark">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <svg
                width="26"
                height="26"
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
              <span className="font-display text-headline-sm font-bold text-off-white">
                TRINEXTGEN
              </span>
            </div>
            <p className="font-body text-body-md text-muted-text max-w-xs">
              Engineering the Future. Intelligent software, AI architectures, and scalable digital platforms.
            </p>
            <div className="flex flex-col gap-gutter-xs pt-gutter-sm">
              <a
                href="mailto:trinextgen@gmail.com"
                className="font-body text-body-sm text-off-white hover:text-cyan transition-colors duration-state-change ease-state-change"
              >
                trinextgen@gmail.com
              </a>
              <a
                href="tel:+916263716688"
                className="font-label text-label-sm text-muted-text hover:text-cyan tabular-nums transition-colors duration-state-change ease-state-change"
              >
                +91 62637 16688
              </a>
              <span className="font-label text-label-sm text-muted-text">
                Raipur, Chhattisgarh, IN
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-cyan uppercase mb-gutter-xs">
              Navigation
            </span>
            <button
              type="button"
              onClick={() => handleSectionLink('top')}
              className="text-left font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              Home
            </button>
            <Link
              to="/services"
              className="font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              Services
            </Link>
            <button
              type="button"
              onClick={() => handleSectionLink('solutions')}
              className="text-left font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              Solutions
            </button>
            <Link
              to="/projects"
              className="font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              Projects
            </Link>
            <Link
              to="/about"
              className="font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              About
            </Link>
            <Link
              to="/careers"
              className="font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              Careers
            </Link>
            <Link
              to="/contact"
              className="font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              Contact
            </Link>
          </div>

          {/* Live Backend Capabilities Links */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-cyan uppercase mb-gutter-xs">
              Services
            </span>
            {footerServices.map((service) => (
              <Link
                key={service._id}
                to={`/services/${service._id}`}
                className="font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
              >
                {service.title}
              </Link>
            ))}
          </div>

          {/* Connect */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-cyan uppercase mb-gutter-xs">
              Connect
            </span>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              GitHub ↗
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              X / Twitter ↗
            </a>
          </div>
        </div>

        {/* Legal Row */}
        <div className="py-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <span className="font-label text-label-sm text-muted-text">
            Copyright © {new Date().getFullYear()} TRINEXTGEN. All rights reserved.
          </span>
          <div className="flex items-center gap-gutter-lg">
            <Link
              to="/contact"
              className="font-label text-label-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="font-label text-label-sm text-muted-text hover:text-off-white transition-colors duration-state-change ease-state-change"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

        {/* Oversized Brand Wordmark */}
        <div className="pt-gutter-md pb-gutter-sm select-none" aria-hidden="true">
          <div className="font-display font-bold text-display-xl-mobile md:text-display-xl text-secondary-dark tracking-tight text-center uppercase">
            TRINEXTGEN
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
