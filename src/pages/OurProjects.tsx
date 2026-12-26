import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';
import { ExternalLink, Code, Globe, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProjects } from '@/hooks/useBackendData';

const categoryIconMap = {
  Web: Globe,
  Mobile: Smartphone,
  Cloud: Code,
};

const fallbackImages = [
  '/images/image_3.png',
  '/images/image_4.png',
  '/images/image_5.png',
];

const categories = ['All', 'Web', 'Mobile', 'Cloud'] as const;

const cleanTags = (tags?: string[]) =>
  (tags ?? []).map((t) => t.trim()).filter(Boolean);

const OurProjects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>('All');
  const { data: projects = [], isLoading: loading, isError, refetch } = useProjects();

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-primary-dark text-off-white">
      <Navbar />

      <main className="flex-grow">
        {/* Dark Editorial Hero */}
        <section className="bg-primary-dark text-off-white pt-32 pb-section-sm border-b border-border-dark">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
              <div className="max-w-3xl flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span className="w-8 h-px bg-cyan inline-block" aria-hidden="true" />
                  <span className="font-label text-label-md text-cyan uppercase">
                    03 // Our Work
                  </span>
                </div>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-off-white text-balance">
                  Our Projects. Meaningful Impact.
                </h1>
                <p className="font-body text-body-lg text-muted-text max-w-prose text-pretty">
                  A showcase of real-world solutions we&#39;ve built to help businesses scale, innovate, and succeed.
                </p>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-gutter-xs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-gutter-md py-gutter-xs border rounded-xs font-label text-label-sm uppercase transition-colors ${
                      selectedCategory === cat
                        ? 'bg-electric-blue border-electric-blue text-on-electric-blue'
                        : 'bg-secondary-dark border-border-dark text-muted-text hover:border-cyan hover:text-off-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-section-sm lg:py-section-lg bg-primary-dark">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
            {loading ? (
              <div className="py-section-lg flex flex-col items-center justify-center gap-gutter-md">
                <div className="w-12 h-12 border-2 border-cyan border-t-transparent rounded-full animate-spin" />
                <p className="font-label text-label-md text-muted-text uppercase">
                  Loading Projects...
                </p>
              </div>
            ) : isError ? (
              <div className="max-w-lg mx-auto p-gutter-xl bg-secondary-dark border border-border-dark rounded-sm text-center flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-sm text-off-white">
                  Unable to Load Projects
                </h2>
                <p className="font-body text-body-sm text-muted-text">
                  Failed to load projects. Please try again later.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => refetch()}
                    className="px-gutter-lg py-gutter-sm bg-electric-blue text-on-electric-blue rounded-xs font-headline text-label-lg"
                  >
                    Retry
                  </button>
                </div>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="p-gutter-2xl bg-secondary-dark border border-border-dark rounded-sm text-center">
                <p className="font-body text-body-md text-muted-text">
                  No projects found in the {selectedCategory} category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
                {filteredProjects.map((project, index) => {
                  const Icon = categoryIconMap[project.category] || Code;
                  const imageSrc =
                    project.icon || fallbackImages[index % fallbackImages.length];
                  const caseNum = String(index + 1).padStart(2, '0');
                  const tags = cleanTags(project.techStack);

                  return (
                    <article
                      key={project._id}
                      className="bg-secondary-dark border border-border-dark rounded-sm overflow-hidden flex flex-col justify-between hover:border-cyan transition-colors duration-state-change ease-state-change"
                    >
                      <div>
                        <div className="aspect-[16/10] overflow-hidden border-b border-border-dark bg-primary-dark">
                          <img
                            src={imageSrc}
                            alt={project.title}
                            className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-reveal ease-reveal"
                          />
                        </div>
                        <div className="p-gutter-xl flex flex-col gap-gutter-md">
                          <div className="flex items-center justify-between">
                            <span className="font-label text-label-sm text-cyan uppercase tabular-nums">
                              CASE {caseNum} // {project.category}
                            </span>
                            <Icon className="w-4 h-4 text-muted-text" />
                          </div>

                          <h2 className="font-headline text-headline-sm text-off-white">
                            {project.title}
                          </h2>
                          <p className="font-body text-body-sm text-muted-text text-pretty">
                            {project.description}
                          </p>

                          {tags.length > 0 && (
                            <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                              {tags.map((tech, i) => (
                                <span
                                  key={i}
                                  className="px-gutter-sm py-gutter-xs border border-border-dark bg-primary-dark font-label text-label-sm text-off-white uppercase"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-gutter-xl py-gutter-md border-t border-border-dark flex items-center justify-between gap-gutter-md">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-cyan hover:text-off-white transition-colors"
                          >
                            <span>Visit Live Deployment</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        ) : (
                          <Link
                            to="/contact"
                            className="inline-flex items-center gap-gutter-xs font-headline text-label-lg text-cyan hover:text-off-white transition-colors"
                          >
                            <span>Request Case Study</span>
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
          </div>
        </section>

        {/* Light Ground with Navy CTA */}
        <section className="bg-light-surface py-section-sm border-t border-light-border">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
            <div className="bg-primary-dark text-off-white p-gutter-xl lg:p-gutter-2xl rounded-sm border border-border-dark flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-md text-cyan uppercase">
                  07 // Start a Conversation
                </span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-off-white">
                  Have a Project in Mind?
                </h2>
                <p className="font-body text-body-md text-muted-text">
                  Let&#39;s collaborate and turn your idea into a high-impact digital product.
                </p>
              </div>
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-electric-blue text-on-electric-blue rounded-xs border border-electric-blue font-headline text-label-lg transition-colors duration-state-change ease-state-change hover:bg-off-white hover:text-primary-dark hover:border-off-white"
              >
                <span>Start a Project</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  north_east
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default OurProjects;
