import React from 'react';
import { Link } from 'react-router-dom';
import Chatbot from '@/components/Chatbot';
import { Linkedin, Github, Mail } from 'lucide-react';

const pillars = [
  {
    num: '01',
    title: 'Our Mission',
    description:
      'Empower teams to ship faster with robust cloud foundations, precise user interfaces, and pragmatic systems engineering.',
  },
  {
    num: '02',
    title: 'Our Values',
    description:
      'Craftsmanship, technical clarity, and reliability. We obsess over developer experience, user experience, and long-term maintainability.',
  },
  {
    num: '03',
    title: 'Our Impact',
    description:
      'From high-growth startups to established enterprises, we architect mission-critical software with measurable operational outcomes.',
  },
];

const founders = [
  {
    name: 'Mohit Kumar Singh',
    role: 'Founder & CEO',
    bio: 'Visionary leader with 8+ years in software development and business strategy. Focused on building intelligent solutions that accelerate digital transformation.',
    skills: ['Strategic Planning', 'Product Vision', 'Team Leadership', 'Business Development'],
    image: '/founder_pic.jpg',
  },
  {
    name: 'Nikhil Kashyap',
    role: 'Co-Founder & CTO',
    bio: 'Technical architect specializing in scalable distributed systems and emerging AI technologies. Committed to building resilient, future-ready platforms.',
    skills: ['System Architecture', 'Cloud Computing', 'DevOps', 'Technical Innovation'],
    image: '/Nikhil_Kshyap.jpeg',
  },
  {
    name: 'Ajay Sonkar',
    role: 'Co-Founder & CTO',
    bio: 'Systems engineer specializing in high-throughput backends, cloud automation, and scalable product engineering for modern digital enterprises.',
    skills: ['System Architecture', 'Cloud Computing', 'DevOps', 'Full-Stack Engineering'],
    image: '/Co-Founder.jpg',
  },
];

const About: React.FC = () => {
  return (
    <div className="bg-light-surface text-light-on-surface">
      {/* Dark Editorial Header */}
      <section className="bg-primary-dark text-off-white pt-32 pb-section-sm border-b border-border-dark">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="w-8 h-px bg-cyan inline-block" aria-hidden="true" />
              <span className="font-label text-label-md text-cyan uppercase">
                05 // About TRINEXTGEN
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-off-white text-balance">
              We Build Delightful, Resilient Digital Platforms.
            </h1>
            <p className="font-body text-body-lg text-muted-text max-w-prose text-pretty">
              TRINEXTGEN is an engineering-first technology studio focused on crafting intelligent, performant, and scalable systems across AI, web, and cloud platforms.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Values, Impact & Practice */}
      <section className="py-section-sm lg:py-section-lg bg-light-surface border-b border-light-border">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin space-y-gutter-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {pillars.map((item) => (
              <div
                key={item.num}
                className="p-gutter-xl bg-light-surface-alt border border-light-border rounded-sm shadow-sm flex flex-col gap-gutter-sm"
              >
                <span className="font-label text-label-sm text-light-primary tabular-nums">
                  {item.num}
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  {item.title}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="p-gutter-xl bg-light-surface-alt border border-light-border rounded-sm shadow-sm flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-light-primary uppercase">
                Practice // Engineering Scope
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">What We Do</h3>
              <ul className="space-y-gutter-sm font-body text-body-sm text-light-on-surface-muted">
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-label text-light-primary">01</span>
                  <span>Design systems, front-end platforms, and component libraries</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-label text-light-primary">02</span>
                  <span>Cloud-native architectures, DevOps pipelines, and observability</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-label text-light-primary">03</span>
                  <span>AI-assisted workflows, LLM orchestration, and RAG intelligence</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-label text-light-primary">04</span>
                  <span>Automated quality gates, CI/CD, and strict performance budgets</span>
                </li>
              </ul>
            </div>

            <div className="p-gutter-xl bg-light-surface-alt border border-light-border rounded-sm shadow-sm flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-light-primary uppercase">
                Practice // Delivery Model
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">How We Work</h3>
              <ul className="space-y-gutter-sm font-body text-body-sm text-light-on-surface-muted">
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-label text-light-primary">01</span>
                  <span>Small, senior engineering pods with direct technical ownership</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-label text-light-primary">02</span>
                  <span>Transparent sprint roadmaps and async-first collaboration</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-label text-light-primary">03</span>
                  <span>Automated testing, code review rigor, and zero-downtime releases</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="font-label text-light-primary">04</span>
                  <span>Continuous architecture evolution aligned with business growth</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="team" className="py-section-sm lg:py-section-xl bg-light-surface-alt">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-2xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-md text-light-primary uppercase">
                Leadership // Founders
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Meet The Team Behind TRINEXTGEN.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span>Work With Us</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                north_east
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
            {founders.map((founder) => (
              <article
                key={founder.name}
                className="bg-light-surface border border-light-border rounded-sm shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden border-b border-light-border bg-secondary-dark">
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-gutter-xl flex flex-col gap-gutter-md">
                    <div>
                      <span className="font-label text-label-sm text-light-primary uppercase">
                        {founder.role}
                      </span>
                      <h3 className="font-headline text-headline-sm text-light-on-surface mt-gutter-xs">
                        {founder.name}
                      </h3>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                      {founder.bio}
                    </p>
                    <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                      {founder.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-gutter-sm py-gutter-xs border border-light-border bg-light-surface-alt font-label text-label-sm text-light-on-surface-muted"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-gutter-xl py-gutter-md border-t border-light-border bg-light-surface-alt flex items-center gap-gutter-md">
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} LinkedIn`}
                    className="p-2 border border-light-border rounded-xs text-light-on-surface-muted hover:border-light-primary hover:text-light-primary transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} GitHub`}
                    className="p-2 border border-light-border rounded-xs text-light-on-surface-muted hover:border-light-primary hover:text-light-primary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="mailto:trinextgen@gmail.com"
                    aria-label={`Email ${founder.name}`}
                    className="p-2 border border-light-border rounded-xs text-light-on-surface-muted hover:border-light-primary hover:text-light-primary transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Chatbot />
    </div>
  );
};

export default About;
