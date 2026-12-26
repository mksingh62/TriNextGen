import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Hero from '@/components/Hero';
import Contact from '@/components/Contact';
import Chatbot from '@/components/Chatbot';
import { useServices, useProjects, useCareers } from '@/hooks/useBackendData';
import { ExternalLink, MapPin, Briefcase } from 'lucide-react';

const fallbackServices = [
  {
    _id: 'web-development',
    title: 'Web Development',
    description:
      'Custom web applications built with modern frameworks and technologies for optimal performance and scalability.',
    features: ['React/Next.js', 'Node.js Backend', 'Responsive Design', 'API Integration'],
    icon: 'Code',
  },
  {
    _id: 'mobile-development',
    title: 'Mobile Development',
    description:
      'Native and cross-platform mobile apps that deliver exceptional user experiences across all devices.',
    features: ['React Native', 'iOS/Android', 'App Store Deploy', 'Push Notifications'],
    icon: 'Smartphone',
  },
  {
    _id: 'cloud-solutions',
    title: 'Cloud Solutions',
    description:
      'Scalable cloud infrastructure and migration services to optimize your business operations and reduce costs.',
    features: ['AWS/Azure/GCP', 'DevOps Setup', 'Auto Scaling', 'Security First'],
    icon: 'Cloud',
  },
  {
    _id: 'data-analytics',
    title: 'Data Analytics',
    description:
      'Transform your data into actionable insights with advanced analytics and business intelligence solutions.',
    features: ['Data Visualization', 'ML Models', 'Real-time Analytics', 'Custom Dashboards'],
    icon: 'Database',
  },
  {
    _id: 'cybersecurity',
    title: 'Cybersecurity',
    description:
      'Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.',
    features: ['Security Audits', 'Penetration Testing', 'Compliance', '24/7 Monitoring'],
    icon: 'Shield',
  },
  {
    _id: 'digital-transformation',
    title: 'Digital Transformation',
    description:
      'End-to-end digital transformation services to modernize your business processes and technology stack.',
    features: ['Process Automation', 'Legacy Migration', 'Training & Support', 'Change Management'],
    icon: 'Zap',
  },
];

const fallbackImages = ['/images/image_3.png', '/images/image_4.png', '/images/image_5.png'];

const techStack = [
  { name: 'Python', role: 'AI / CORE' },
  { name: 'React', role: 'UI' },
  { name: 'Next.js', role: 'WEB' },
  { name: 'Node.js', role: 'RUNTIME' },
  { name: 'Django', role: 'BACKEND' },
  { name: 'FastAPI', role: 'API' },
  { name: 'TensorFlow', role: 'ML' },
  { name: 'PyTorch', role: 'NEURAL' },
  { name: 'OpenAI', role: 'LLM' },
  { name: 'PostgreSQL', role: 'DATA' },
  { name: 'MySQL', role: 'DATA' },
  { name: 'Docker', role: 'OPS' },
  { name: 'AWS', role: 'CLOUD' },
];

const engineeringPillars = [
  {
    num: '01',
    title: 'Intelligent problem solving',
    description: 'We diagnose root operational bottlenecks before writing a single line of code.',
  },
  {
    num: '02',
    title: 'Scalable architecture',
    description: 'Systems engineered to handle exponential data and user growth without costly rewrites.',
  },
  {
    num: '03',
    title: 'Business-focused engineering',
    description: 'Every technical decision maps directly to measurable operational speed and clarity.',
  },
  {
    num: '04',
    title: 'Modern technology',
    description: 'Production-grade AI, cloud-native services, and clean modular front-end foundations.',
  },
  {
    num: '05',
    title: 'Reliable execution',
    description: 'Transparent sprint milestones, automated QA, and predictable production releases.',
  },
  {
    num: '06',
    title: 'Long-term innovation',
    description: 'Continuous evolution, observability, and architectural stewardship beyond launch day.',
  },
];

const founders = [
  {
    name: 'Mohit Kumar Singh',
    role: 'Founder & CEO',
    bio: 'Visionary leader with 8+ years in software development and business strategy driving digital transformation.',
    image: '/founder_pic.jpg',
  },
  {
    name: 'Nikhil Kashyap',
    role: 'Co-Founder & CTO',
    bio: 'Technical architect specializing in scalable distributed systems, cloud infrastructure, and DevOps.',
    image: '/Nikhil_Kshyap.jpeg',
  },
  {
    name: 'Ajay Sonkar',
    role: 'Co-Founder & CTO',
    bio: 'Systems engineer specializing in scalable architectures, cloud automation, and modern product delivery.',
    image: '/Co-Founder.jpg',
  },
];

const processPhases = [
  {
    num: '01',
    title: 'Discover',
    description: 'Aligning business goals, constraints, and technical landscape.',
  },
  {
    num: '02',
    title: 'Strategize',
    description: 'Selecting the optimal system architecture and AI/cloud stack.',
  },
  {
    num: '03',
    title: 'Design',
    description: 'Crafting intuitive product interfaces and design systems.',
  },
  {
    num: '04',
    title: 'Engineer',
    description: 'Building resilient, tested, production-ready software.',
  },
  {
    num: '05',
    title: 'Evolve',
    description: 'Observability, optimization, and long-term capability expansion.',
  },
];

const cleanTags = (tags?: string[]) =>
  (tags ?? []).map((t) => t.trim()).filter(Boolean);

const Index: React.FC = () => {
  const location = useLocation();
  const { data: apiServices, isLoading: servicesLoading } = useServices();
  const { data: apiProjects, isLoading: projectsLoading, isError: projectsError } = useProjects();
  const { data: apiCareers } = useCareers();

  const displayedServices =
    apiServices && apiServices.length > 0 ? apiServices : fallbackServices;
  const displayedProjects = apiProjects ?? [];
  const leadProject = displayedProjects[0];
  const secondaryProjects = displayedProjects.slice(1);
  const displayedCareers = apiCareers ?? [];

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <div id="top" className="bg-light-surface text-light-on-surface">
      {/* 1. CINEMATIC HERO SECTION (WITH HIGH-QUALITY VIDEO) */}
      <Hero />

      {/* 2. INTRODUCTION — LIGHT EDITORIAL SPLIT-SCREEN SECTION */}
      <section
        id="introduction"
        className="bg-light-surface text-light-on-surface py-section-sm lg:py-section-xl border-t border-light-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md text-light-primary uppercase">
                01 // Brand Positioning
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Technology Is Only Powerful When It Moves You Forward.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-muted max-w-prose text-pretty">
                We craft innovative web, mobile, AI, and cloud solutions that empower businesses to grow faster, smarter, and stronger—turning bold ideas into production-ready platforms.
              </p>
              <div className="pt-gutter-sm border-t border-light-border flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-sm text-light-on-surface-muted uppercase">
                  ENGINEERING THE FUTURE
                </span>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  BUILDING WHAT COMES NEXT
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="border border-light-border bg-light-surface-alt overflow-hidden rounded-sm shadow-sm">
                <img
                  src="/images/image_2.png"
                  alt="Minimalist software engineering studio and systems architecture workspace"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="px-gutter-md py-gutter-sm border-t border-light-border flex items-center justify-between bg-light-surface-alt">
                  <span className="font-label text-label-sm text-light-on-surface-muted uppercase">
                    SYS.ARCH // GLOBAL STUDIO
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface uppercase tabular-nums">
                    FIG. 01
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CAPABILITIES — LIVE BACKEND SERVICES */}
      <section
        id="capabilities"
        className="bg-light-surface-alt text-light-on-surface py-section-sm lg:py-section-xl border-t border-light-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start flex flex-col justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-md text-light-primary uppercase">
                  02 // Core Capabilities
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                  Intelligence Meets Engineering.
                </h2>
                <p className="font-body text-body-md text-light-on-surface-muted max-w-prose text-pretty">
                  {displayedServices.length} integrated engineering disciplines delivered by TRINEXTGEN to take products from foundational architecture to enterprise scale.
                </p>
              </div>
              <div className="p-gutter-lg bg-light-surface border border-light-border rounded-sm shadow-sm flex flex-col gap-gutter-md">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  Architecture Standard
                </span>
                <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                  Every engagement is built on modular codebases, automated testing, and cloud-native observability.
                </p>
                <div className="flex flex-wrap items-center gap-gutter-lg">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span>All Services</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      north_east
                    </span>
                  </Link>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-light-primary hover:underline"
                  >
                    <span>Discuss Architecture</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col border-t border-light-border">
              {servicesLoading && !apiServices ? (
                <div className="py-gutter-2xl space-y-gutter-md">
                  {[1, 2, 3, 4].map((skeleton) => (
                    <div
                      key={skeleton}
                      className="h-24 bg-light-surface border border-light-border animate-pulse rounded-xs"
                    />
                  ))}
                </div>
              ) : (
                displayedServices.map((service, index) => {
                  const num = String(index + 1).padStart(2, '0');
                  return (
                    <Link
                      key={service._id}
                      to={`/services/${service._id}`}
                      className="group py-gutter-xl border-b border-light-border grid grid-cols-12 gap-gutter-md items-baseline hover:bg-light-surface px-gutter-md transition-colors duration-state-change ease-state-change"
                    >
                      <span className="col-span-2 font-label text-label-md text-light-primary tabular-nums">
                        {num}
                      </span>
                      <div className="col-span-9 flex flex-col gap-gutter-xs">
                        <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change ease-state-change">
                          {service.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                          {service.description}
                        </p>
                        {service.features && service.features.length > 0 && (
                          <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                            {cleanTags(service.features).map((feat) => (
                              <span
                                key={feat}
                                className="px-gutter-sm py-0.5 border border-light-border bg-light-surface font-label text-[11px] text-light-on-surface-muted uppercase"
                              >
                                {feat}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <span
                        className="col-span-1 text-right material-symbols-outlined text-light-on-surface-muted group-hover:text-light-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        north_east
                      </span>
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED WORK — LIVE BACKEND PROJECTS */}
      <section
        id="work"
        className="bg-primary-dark text-off-white py-section-sm lg:py-section-xl border-t border-border-dark"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-2xl border-b border-border-dark">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-cyan uppercase">
                03 // Featured Work
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-off-white text-balance">
                Selected Work. Meaningful Impact.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-off-white hover:text-cyan transition-colors duration-state-change ease-state-change"
            >
              <span>Explore Full Portfolio ({displayedProjects.length})</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                north_east
              </span>
            </Link>
          </div>

          {projectsLoading ? (
            <div className="py-section-sm flex flex-col items-center justify-center gap-gutter-md">
              <div className="w-10 h-10 border-2 border-cyan border-t-transparent rounded-full animate-spin" />
              <span className="font-label text-label-sm text-muted-text uppercase">
                Loading Portfolio Projects...
              </span>
            </div>
          ) : projectsError || !leadProject ? (
            <div className="py-gutter-2xl text-center">
              <p className="font-body text-body-md text-muted-text mb-gutter-md">
                View our live portfolio of web, mobile, and cloud engineering deliveries.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-electric-blue text-on-electric-blue rounded-xs font-headline text-label-lg"
              >
                <span>Open Projects Page</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  north_east
                </span>
              </Link>
            </div>
          ) : (
            <>
              {/* Lead Project Showcase */}
              <article className="py-gutter-2xl border-b border-border-dark grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                <div className="lg:col-span-7 overflow-hidden border border-border-dark rounded-sm bg-secondary-dark">
                  <img
                    src={leadProject.icon || fallbackImages[0]}
                    alt={leadProject.title}
                    className="w-full aspect-[16/9] object-cover object-top hover:scale-[1.02] transition-transform duration-reveal ease-reveal"
                  />
                </div>
                <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                  <span className="font-label text-label-sm text-cyan uppercase tabular-nums">
                    CASE 01 // {leadProject.category}
                  </span>
                  <h3 className="font-headline text-headline-md text-off-white">
                    {leadProject.title}
                  </h3>
                  <p className="font-body text-body-md text-muted-text text-pretty">
                    {leadProject.description}
                  </p>
                  <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                    {cleanTags(leadProject.techStack).map((tag) => (
                      <span
                        key={tag}
                        className="px-gutter-sm py-gutter-xs border border-border-dark bg-secondary-dark font-label text-label-sm text-off-white uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="pt-gutter-md flex flex-wrap items-center gap-gutter-lg">
                    {leadProject.liveUrl ? (
                      <a
                        href={leadProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-cyan hover:text-off-white transition-colors duration-state-change ease-state-change"
                      >
                        <span>Visit Live Project</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : null}
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-off-white hover:text-cyan transition-colors duration-state-change ease-state-change"
                    >
                      <span>View All Projects</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        north_east
                      </span>
                    </Link>
                  </div>
                </div>
              </article>

              {/* Remaining Live Projects Grid */}
              {secondaryProjects.length > 0 && (
                <div className="pt-gutter-2xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
                  {secondaryProjects.map((project, idx) => {
                    const caseNum = String(idx + 2).padStart(2, '0');
                    const tags = cleanTags(project.techStack);
                    return (
                      <article
                        key={project._id}
                        className="bg-secondary-dark border border-border-dark rounded-sm overflow-hidden flex flex-col justify-between hover:border-cyan transition-colors duration-state-change ease-state-change"
                      >
                        <div>
                          <div className="overflow-hidden border-b border-border-dark bg-primary-dark">
                            <img
                              src={project.icon || fallbackImages[(idx + 1) % fallbackImages.length]}
                              alt={project.title}
                              className="w-full aspect-[16/10] object-cover object-top hover:scale-[1.02] transition-transform duration-reveal ease-reveal"
                            />
                          </div>
                          <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                            <span className="font-label text-label-sm text-cyan uppercase tabular-nums">
                              CASE {caseNum} // {project.category}
                            </span>
                            <h3 className="font-headline text-headline-sm text-off-white">
                              {project.title}
                            </h3>
                            <p className="font-body text-body-sm text-muted-text text-pretty line-clamp-3">
                              {project.description}
                            </p>
                            {tags.length > 0 && (
                              <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                                {tags.map((tech) => (
                                  <span
                                    key={tech}
                                    className="px-gutter-sm py-gutter-xs border border-border-dark bg-primary-dark font-label text-[11px] text-off-white uppercase"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="px-gutter-lg py-gutter-md border-t border-border-dark flex items-center justify-between">
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-cyan hover:text-off-white transition-colors"
                            >
                              <span>Visit Live</span>
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          ) : (
                            <Link
                              to="/projects"
                              className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-cyan hover:text-off-white transition-colors"
                            >
                              <span>View Details</span>
                              <span
                                className="material-symbols-outlined text-body-md"
                                aria-hidden="true"
                              >
                                north_east
                              </span>
                            </Link>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 5. TECHNOLOGY ECOSYSTEM — LIGHT ARCHITECTURAL GRID */}
      <section
        id="solutions"
        className="bg-light-surface text-light-on-surface py-section-sm lg:py-section-lg border-t border-light-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl mb-gutter-2xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-primary uppercase">
                04 // Technology Ecosystem
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Production-Proven Stack.
              </h2>
            </div>
            <p className="lg:col-span-5 font-body text-body-sm text-light-on-surface-muted text-pretty">
              We select battle-tested frameworks, AI runtimes, and cloud primitives engineered for maintainability and speed.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 border-t border-l border-light-border bg-light-surface-alt shadow-sm">
            {techStack.map((item) => (
              <div
                key={item.name}
                className="p-gutter-lg border-r border-b border-light-border flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs hover:bg-light-surface transition-colors duration-state-change ease-state-change"
              >
                <span className="font-headline text-title-lg text-light-on-surface">
                  {item.name}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-muted">
                  {item.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY TRINEXTGEN, LEADERSHIP & PROCESS */}
      <section
        id="about"
        className="bg-light-surface-alt text-light-on-surface py-section-sm lg:py-section-xl border-t border-light-border"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-2xl">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-primary uppercase">
                05 // Why TRINEXTGEN
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Built With Purpose. Engineered For Scale.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change shrink-0"
            >
              <span>Full Company Story</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                north_east
              </span>
            </Link>
          </div>

          {/* 6 Engineering Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg mb-section-sm lg:mb-section-lg">
            {engineeringPillars.map((pillar) => (
              <div
                key={pillar.num}
                className="p-gutter-lg bg-light-surface-alt border border-light-border rounded-sm shadow-sm flex flex-col gap-gutter-sm"
              >
                <span className="font-label text-label-sm text-light-primary tabular-nums">
                  {pillar.num}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Leadership Team Strip (Existing Founders Data) */}
          <div className="border-t border-light-border pt-gutter-2xl mb-section-sm lg:mb-section-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md mb-gutter-xl">
              <span className="font-label text-label-md text-light-primary uppercase">
                Leadership // Founders
              </span>
              <Link
                to="/about"
                className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-light-on-surface hover:text-light-primary transition-colors"
              >
                <span>Meet Full Team</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  north_east
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {founders.map((founder) => (
                <div
                  key={founder.name}
                  className="bg-light-surface border border-light-border rounded-sm overflow-hidden flex items-center gap-gutter-md p-gutter-md"
                >
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-20 h-20 rounded-xs object-cover object-top border border-light-border shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="font-label text-[11px] text-light-primary uppercase block">
                      {founder.role}
                    </span>
                    <h4 className="font-headline text-title-lg text-light-on-surface truncate">
                      {founder.name}
                    </h4>
                    <p className="font-body text-body-sm text-light-on-surface-muted line-clamp-2">
                      {founder.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PROCESS */}
          <div className="border-t border-light-border pt-gutter-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md mb-gutter-xl">
              <span className="font-label text-label-md text-light-primary uppercase">
                06 // Engineering Process
              </span>
              <span className="font-body text-body-sm text-light-on-surface-muted">
                Five disciplined phases from discovery to continuous evolution.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-light-border bg-light-surface">
              {processPhases.map((phase) => (
                <div
                  key={phase.num}
                  className="p-gutter-lg border-r border-b border-light-border flex flex-col gap-gutter-sm"
                >
                  <span className="font-label text-label-sm text-light-primary tabular-nums">
                    {phase.num}
                  </span>
                  <h4 className="font-headline text-title-lg text-light-on-surface">
                    {phase.title}
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Open Roles Preview from Live Backend Careers */}
          {displayedCareers.length > 0 && (
            <div className="border-t border-light-border pt-gutter-2xl mt-gutter-2xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md mb-gutter-xl">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-primary uppercase">
                    Careers // Open Roles
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    Join Our Engineering Studio
                  </h3>
                </div>
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-light-on-surface hover:text-light-primary transition-colors"
                >
                  <span>View All {displayedCareers.length} Open Roles</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    north_east
                  </span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
                {displayedCareers.slice(0, 3).map((job) => (
                  <Link
                    key={job._id}
                    to="/careers"
                    className="group p-gutter-lg bg-light-surface border border-light-border rounded-sm hover:border-electric-blue transition-colors flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-[11px] text-light-primary uppercase">
                        {job.type} • {job.level}
                      </span>
                      <h4 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                        {job.title}
                      </h4>
                      <div className="flex items-center gap-gutter-md font-body text-body-sm text-light-on-surface-muted pt-1">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {job.location}
                        </span>
                        {job.salary && (
                          <span className="inline-flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5" />
                            {job.salary}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 font-headline text-label-sm text-light-primary">
                      Apply Now
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        north_east
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. EMBEDDED BACKEND-CONNECTED CONTACT SECTION */}
      <Contact embedded />

      <Chatbot />
    </div>
  );
};

export default Index;
