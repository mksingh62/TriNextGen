import React, { useMemo, useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  CheckCircle,
  Code,
  Cloud,
  Smartphone,
  Database,
  Shield,
  Zap,
  LucideIcon,
  Lightbulb,
  PenTool,
  Rocket,
} from 'lucide-react';
import { useServices, usePageMeta } from '@/hooks/useBackendData';
import type { ServiceItem } from '@/lib/api';

const iconMap: Record<string, LucideIcon> = {
  Code,
  Smartphone,
  Cloud,
  Database,
  Shield,
  Zap,
  Lightbulb,
  PenTool,
  Rocket,
};

const processSteps = [
  {
    num: '01',
    title: 'Discover',
    description:
      'Understanding your operational goals, technical constraints, and architecture requirements.',
  },
  {
    num: '02',
    title: 'Strategize',
    description:
      'Selecting the optimal cloud stack, data pipeline, and AI capabilities for scale.',
  },
  {
    num: '03',
    title: 'Design',
    description:
      'Crafting intuitive interfaces, interactive prototypes, and disciplined design systems.',
  },
  {
    num: '04',
    title: 'Engineer',
    description:
      'Delivering production-tested services with automated CI/CD and zero-downtime deployment.',
  },
];

const Services: React.FC = () => {
  const { serviceId } = useParams<{ serviceId?: string }>();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const { data: services = [], isLoading: loading, isError, refetch } = useServices();
  const { data: pageMeta } = usePageMeta('services');

  const contactPhone = useMemo(() => '+916263716688', []);
  const contactEmail = useMemo(() => 'trinextgen@gmail.com', []);

  // Scroll to highlighted service when visiting /services/:serviceId
  useEffect(() => {
    if (!serviceId || services.length === 0) return;
    const matched = services.find(
      (s) =>
        s._id === serviceId ||
        s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === serviceId.toLowerCase(),
    );
    if (matched) {
      const el = document.getElementById(`service-${matched._id}`);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      }
    }
  }, [serviceId, services]);

  const openContactFor = (service: ServiceItem) => {
    setSelectedService(service);
    setIsContactOpen(true);
  };

  const onCall = () => {
    window.location.href = `tel:${contactPhone}`;
  };

  const onWhatsApp = () => {
    const text = encodeURIComponent(`Hi TRINEXTGEN, I'm interested in ${selectedService?.title}.`);
    const phoneDigits = contactPhone.replace(/[^\d]/g, '');
    window.open(`https://wa.me/${phoneDigits}?text=${text}`, '_blank');
  };

  const onEmail = () => {
    const subject = encodeURIComponent(`Interested in ${selectedService?.title}`);
    const body = encodeURIComponent('Hi TRINEXTGEN,%0D%0A%0D%0AI am interested in your services.');
    window.open(`mailto:${contactEmail}?subject=${subject}&body=${body}`, '_blank');
  };

  const isHighlighted = (service: ServiceItem) => {
    if (!serviceId) return false;
    return (
      service._id === serviceId ||
      service.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === serviceId.toLowerCase()
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />
      <main className="flex-grow">
        {/* Dark Editorial Hero (reads /api/pages/services metadata when available) */}
        <section className="bg-primary-dark text-off-white pt-32 pb-section-sm border-b border-border-dark">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
            <div className="max-w-3xl flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="w-8 h-px bg-cyan inline-block" aria-hidden="true" />
                <span className="font-label text-label-md text-cyan uppercase">
                  02 // {pageMeta?.badge || 'Our Services'}
                </span>
              </div>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-off-white text-balance">
                {pageMeta?.title || 'Comprehensive Software Solutions'}
              </h1>
              <p className="font-body text-body-lg text-muted-text max-w-prose text-pretty">
                {pageMeta?.description ||
                  'From concept to deployment, we offer end-to-end software development services that drive innovation and deliver measurable results for your business.'}
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-section-sm lg:py-section-lg bg-light-surface">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
            {loading ? (
              <div className="py-section-lg flex flex-col items-center justify-center gap-gutter-md">
                <div className="w-12 h-12 border-2 border-electric-blue border-t-transparent rounded-full animate-spin" />
                <p className="font-label text-label-md text-light-on-surface-muted uppercase">
                  Loading Services...
                </p>
              </div>
            ) : isError ? (
              <div className="max-w-lg mx-auto p-gutter-xl bg-light-surface-alt border border-light-border rounded-sm text-center flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-sm text-error">
                  Error Loading Services
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  Failed to load services from the server. Please try again.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => refetch()}
                    className="px-gutter-lg py-gutter-sm bg-electric-blue text-on-electric-blue rounded-xs font-headline text-label-lg"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
                {services.map((service, index) => {
                  const IconComponent = iconMap[service.icon] || Code;
                  const num = String(index + 1).padStart(2, '0');
                  const highlighted = isHighlighted(service);

                  return (
                    <article
                      id={`service-${service._id}`}
                      key={service._id}
                      className={`p-gutter-xl bg-light-surface-alt border rounded-sm shadow-sm flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change ease-state-change ${
                        highlighted
                          ? 'border-electric-blue ring-2 ring-electric-blue/20'
                          : 'border-light-border hover:border-electric-blue'
                      }`}
                    >
                      <div className="flex flex-col gap-gutter-md">
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-md text-light-primary tabular-nums">
                            {num}
                          </span>
                          <div className="w-10 h-10 bg-primary-dark text-cyan rounded-xs flex items-center justify-center">
                            <IconComponent className="w-5 h-5" />
                          </div>
                        </div>

                        <h2 className="font-headline text-headline-sm text-light-on-surface">
                          {service.title}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                          {service.description}
                        </p>

                        <div className="space-y-gutter-xs pt-gutter-sm border-t border-light-border">
                          {(service.features ?? []).filter(Boolean).map((feature, featureIndex) => (
                            <div
                              key={featureIndex}
                              className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface"
                            >
                              <CheckCircle className="w-4 h-4 text-light-primary shrink-0" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => openContactFor(service)}
                        className="group inline-flex items-center justify-between w-full px-gutter-md py-gutter-sm border border-light-border rounded-xs font-headline text-label-lg text-light-on-surface hover:bg-primary-dark hover:text-off-white hover:border-primary-dark transition-colors duration-state-change ease-state-change"
                      >
                        <span>Learn More</span>
                        <span
                          className="material-symbols-outlined text-body-md transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        >
                          north_east
                        </span>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Engineering Process */}
        <section className="py-section-sm lg:py-section-lg bg-light-surface-alt border-t border-light-border">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-primary uppercase">
                  06 // How We Work
                </span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  Disciplined Delivery Pipeline.
                </h2>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-muted max-w-md">
                Designed for transparency, architectural rigor, and predictable production launches.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-light-border bg-light-surface">
              {processSteps.map((step) => (
                <div
                  key={step.num}
                  className="p-gutter-lg border-r border-b border-light-border flex flex-col gap-gutter-sm"
                >
                  <span className="font-label text-label-sm text-light-primary tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className="bg-light-surface py-section-sm border-t border-light-border">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
            <div className="bg-primary-dark text-off-white p-gutter-xl lg:p-gutter-2xl rounded-sm border border-border-dark flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-md text-cyan uppercase">
                  07 // Start a Conversation
                </span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-off-white">
                  {pageMeta?.cta?.title || 'Ready to Transform Your Business?'}
                </h2>
                <p className="font-body text-body-md text-muted-text">
                  {pageMeta?.cta?.description ||
                    "Let's discuss your project requirements and create a custom solution that drives your business forward."}
                </p>
              </div>
              <div className="flex flex-wrap gap-gutter-md">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-electric-blue text-on-electric-blue rounded-xs border border-electric-blue font-headline text-label-lg transition-colors duration-state-change ease-state-change hover:bg-off-white hover:text-primary-dark hover:border-off-white"
                >
                  <span>{pageMeta?.cta?.button1_text || 'Start Your Project'}</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    north_east
                  </span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-transparent text-off-white rounded-xs border border-border-dark font-headline text-label-lg transition-colors duration-state-change ease-state-change hover:border-cyan hover:text-cyan"
                >
                  <span>{pageMeta?.cta?.button2_text || 'Schedule Consultation'}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Dialog */}
        <Dialog open={isContactOpen} onOpenChange={setIsContactOpen}>
          <DialogContent className="w-full max-w-md sm:max-w-lg bg-light-surface-alt border-light-border rounded-sm">
            <DialogHeader>
              <DialogTitle className="font-headline text-headline-sm text-light-on-surface">
                {selectedService?.title ?? 'Interested?'}
              </DialogTitle>
              <DialogDescription className="font-body text-body-sm text-light-on-surface-muted">
                {selectedService?.description ??
                  'Tell us what you are looking for and our team will reach out.'}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={onCall}
                className="px-gutter-md py-gutter-sm bg-electric-blue text-on-electric-blue rounded-xs font-headline text-label-lg hover:bg-primary-dark transition-colors"
              >
                Call
              </button>
              <button
                type="button"
                onClick={onWhatsApp}
                className="px-gutter-md py-gutter-sm bg-primary-dark text-off-white rounded-xs font-headline text-label-lg hover:bg-secondary-dark transition-colors"
              >
                WhatsApp
              </button>
              <button
                type="button"
                onClick={onEmail}
                className="px-gutter-md py-gutter-sm border border-light-border text-light-on-surface rounded-xs font-headline text-label-lg hover:border-electric-blue hover:text-electric-blue transition-colors"
              >
                Email
              </button>
            </div>
            <div className="mt-3 font-label text-label-sm text-light-on-surface-muted">
              Direct email: {contactEmail}
            </div>
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Services;
