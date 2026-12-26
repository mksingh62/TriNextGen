import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowUpRight } from 'lucide-react';
import { useServices, useProjects, useCareers } from '@/hooks/useBackendData';

interface SearchResult {
  id: string;
  label: string;
  category: 'Service' | 'Project' | 'Career' | 'Section';
  meta?: string;
  action: () => void;
}

const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const [videoFailed, setVideoFailed] = useState(false);
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const { data: services = [] } = useServices();
  const { data: projects = [] } = useProjects();
  const { data: careers = [] } = useCareers();

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay fallback handled via poster
      });
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matched: SearchResult[] = [];

    services.forEach((s) => {
      const hay = `${s.title} ${s.description} ${(s.features ?? []).join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        matched.push({
          id: `service-${s._id}`,
          label: s.title,
          category: 'Service',
          meta: s.features?.slice(0, 2).join(' • '),
          action: () => navigate(`/services/${s._id}`),
        });
      }
    });

    projects.forEach((p) => {
      const hay = `${p.title} ${p.description} ${p.category} ${(p.techStack ?? []).join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        matched.push({
          id: `project-${p._id}`,
          label: p.title,
          category: 'Project',
          meta: p.category,
          action: () => {
            if (p.liveUrl) {
              window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
            } else {
              navigate('/projects');
            }
          },
        });
      }
    });

    careers.forEach((c) => {
      const hay = `${c.title} ${c.location} ${c.type} ${(c.tags ?? []).join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        matched.push({
          id: `career-${c._id}`,
          label: c.title,
          category: 'Career',
          meta: `${c.location} • ${c.type}`,
          action: () => navigate('/careers'),
        });
      }
    });

    const sections: Array<{ label: string; keywords: string; targetId?: string; route?: string }> = [
      { label: 'Core Capabilities & Services', keywords: 'services capabilities ai software', targetId: 'capabilities' },
      { label: 'Featured Projects & Portfolio', keywords: 'work portfolio projects case studies', targetId: 'work' },
      { label: 'Technology Ecosystem & Stack', keywords: 'solutions tech stack python react node aws docker', targetId: 'solutions' },
      { label: 'About TRINEXTGEN & Leadership', keywords: 'about team founders mohit nikhil ajay process', targetId: 'about' },
      { label: 'Start a Project / Contact Us', keywords: 'contact talk project quote email phone', targetId: 'contact' },
    ];

    sections.forEach((sec) => {
      if (sec.keywords.includes(q) || sec.label.toLowerCase().includes(q)) {
        matched.push({
          id: `section-${sec.label}`,
          label: sec.label,
          category: 'Section',
          action: () => {
            if (sec.targetId) {
              document.getElementById(sec.targetId)?.scrollIntoView({ behavior: 'smooth' });
            } else if (sec.route) {
              navigate(sec.route);
            }
          },
        });
      }
    });

    return matched.slice(0, 6);
  }, [query, services, projects, careers, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFocused(false);

    if (!query.trim()) {
      document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (results.length > 0) {
      results[0].action();
      return;
    }

    document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary-dark px-page-margin-mobile md:px-gutter-xl lg:px-page-margin"
    >
      {/* Full-bleed High-Quality Background Video (Clearly Visible) */}
      <div className="absolute inset-0 z-0">
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="hero-video-surface w-full h-full object-cover object-center opacity-100"
            src="/hero_video.mp4"
            poster="/images/image_1.png"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <img
            src="/images/image_1.png"
            alt="TRINEXTGEN background visual"
            className="w-full h-full object-cover object-center opacity-100"
          />
        )}
        {/* Minimal protective tint so background video stays crystal clear while white text remains legible */}
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      </div>

      {/* Centered Minimal Hero: One Heading + One Search Bar */}
      <div className="relative z-10 w-full max-w-[760px] mx-auto flex flex-col items-center text-center pt-12">
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-semibold tracking-tight text-off-white leading-[1.08] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
          Engineering What Comes Next
        </h1>

        <div ref={searchBoxRef} className="relative w-full max-w-[660px] mt-7 sm:mt-8">
          <form
            onSubmit={handleSubmit}
            className="flex items-center w-full bg-white/15 backdrop-blur-md border border-white/35 p-1.5 rounded-none shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-colors duration-state-change ease-state-change focus-within:border-white/75 focus-within:bg-white/20"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-white/90 ml-3 mr-2 shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onFocus={() => setIsFocused(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsFocused(true);
              }}
              placeholder="Search services, projects, solutions, or careers..."
              aria-label="Search TRINEXTGEN services, projects, solutions, or careers"
              className="flex-1 min-w-0 bg-transparent border-0 text-off-white placeholder:text-white/85 font-body text-sm sm:text-base px-2 py-2.5 focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              className="px-5 sm:px-8 py-3 bg-[#090B10] hover:bg-electric-blue text-off-white font-label text-xs sm:text-label-md tracking-[0.14em] uppercase transition-colors duration-state-change ease-state-change shrink-0"
            >
              EXPLORE
            </button>
          </form>

          {/* Live Search Suggestions (Only visible when typing & focused) */}
          {isFocused && query.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 bg-primary-dark/95 backdrop-blur-md border border-border-dark shadow-strong text-left z-30">
              {results.length > 0 ? (
                <ul className="divide-y divide-border-dark">
                  {results.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsFocused(false);
                          item.action();
                        }}
                        className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-secondary-dark transition-colors text-left"
                      >
                        <div className="min-w-0">
                          <span className="font-headline text-body-sm text-off-white block truncate">
                            {item.label}
                          </span>
                          {item.meta && (
                            <span className="font-label text-[11px] text-muted-text uppercase block truncate">
                              {item.meta}
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1.5 shrink-0 font-label text-[11px] text-cyan uppercase">
                          {item.category}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="font-body text-body-sm text-muted-text">
                    No direct matches — press Explore to browse all capabilities
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
