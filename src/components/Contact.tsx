import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { z } from 'zod';
import { contactApi } from '@/lib/api';

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .max(255, 'Email must be less than 255 characters'),
  company: z
    .string()
    .trim()
    .max(100, 'Company name must be less than 100 characters')
    .optional(),
  subject: z
    .string()
    .trim()
    .min(5, 'Subject must be at least 5 characters')
    .max(200, 'Subject must be less than 200 characters'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message must be less than 2000 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    icon: Mail,
    code: '01 // EMAIL',
    label: 'Direct Email',
    value: 'trinextgen@gmail.com',
    href: 'mailto:trinextgen@gmail.com',
    description: 'Architecture inquiries & partnerships',
  },
  {
    icon: Phone,
    code: '02 // PHONE',
    label: 'Voice Line',
    value: '+91 62637 16688',
    href: 'tel:+916263716688',
    description: 'Mon–Sun 24/7 support line',
  },
  {
    icon: MapPin,
    code: '03 // STUDIO',
    label: 'Office',
    value: 'Raipur, CG',
    description: 'Global delivery & remote-first operations',
  },
];

interface ContactProps {
  embedded?: boolean;
}

const Contact: React.FC<ContactProps> = ({ embedded = false }) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    try {
      contactSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof ContactForm, string>> = {};
        error.issues.forEach((issue) => {
          if (issue.path[0]) {
            newErrors[issue.path[0] as keyof ContactForm] = issue.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: 'Validation Error',
        description: 'Please fix the errors in the form before submitting.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await contactApi.submitContact(formData);

      toast({
        title: 'Message Sent Successfully',
        description: "Thank you for reaching out. We'll get back to you within 24 hours.",
      });

      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: '',
      });
    } catch {
      toast({
        title: 'Submission Failed',
        description:
          'Unable to send your message right now. Please try again or email trinextgen@gmail.com.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formContent = (
    <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
      {embedded && (
        <div className="bg-primary-dark text-off-white p-gutter-xl lg:p-gutter-2xl rounded-sm border border-border-dark flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl mb-gutter-xl">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="font-label text-label-md text-cyan uppercase">
              07 // Start a Conversation
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-off-white text-balance">
              Have Something Ambitious In Mind?
            </h2>
            <p className="font-body text-body-lg text-muted-text text-pretty">
              Let&#39;s build it together. Share your project requirements below and our team will respond within 24 hours.
            </p>
          </div>
          <a
            href="#contact-form"
            className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-lg bg-electric-blue text-on-electric-blue rounded-xs border border-electric-blue font-headline transition-colors duration-state-change ease-state-change hover:bg-off-white hover:text-primary-dark hover:border-off-white shrink-0"
          >
            <span className="font-headline text-label-lg">Start Your Project</span>
            <span
              className="material-symbols-outlined text-body-md transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              north_east
            </span>
          </a>
        </div>
      )}

      <div id="contact-form" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl">
        {/* Left: Direct Channels & SLA */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
          {contactInfo.map((info) => {
            const IconComponent = info.icon;
            return (
              <div
                key={info.label}
                className="p-gutter-lg bg-light-surface-alt border border-light-border rounded-sm shadow-sm flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-light-primary uppercase">
                    {info.code}
                  </span>
                  <IconComponent className="w-4 h-4 text-light-on-surface-muted" />
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {info.label}
                </h3>
                {info.href ? (
                  <a
                    href={info.href}
                    className="font-body text-body-md text-light-primary hover:underline font-medium break-words"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="font-body text-body-md text-light-on-surface font-medium">
                    {info.value}
                  </p>
                )}
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  {info.description}
                </p>
              </div>
            );
          })}

          <div className="p-gutter-lg bg-primary-dark text-off-white border border-border-dark rounded-sm flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <Clock className="w-4 h-4 text-cyan" />
              <span className="font-label text-label-sm text-cyan uppercase">
                Response SLA
              </span>
            </div>
            <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-muted-text">
              <div className="flex items-center gap-gutter-sm">
                <CheckCircle2 className="w-4 h-4 text-cyan shrink-0" />
                <span>Email: Within 4 hours</span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <CheckCircle2 className="w-4 h-4 text-cyan shrink-0" />
                <span>Phone: Immediate during business hours</span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <CheckCircle2 className="w-4 h-4 text-cyan shrink-0" />
                <span>Meeting: Within 24 hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Inquiry Form */}
        <div className="lg:col-span-8">
          <div className="p-gutter-xl lg:p-gutter-2xl bg-light-surface-alt border border-light-border rounded-sm shadow-sm">
            <div className="flex flex-col gap-gutter-xs pb-gutter-lg mb-gutter-lg border-b border-light-border">
              <span className="font-label text-label-sm text-light-primary uppercase">
                PROJECT BRIEF
              </span>
              <h3 className="font-display text-headline-md text-light-on-surface">
                Send Us a Message
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-gutter-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <div className="space-y-gutter-xs">
                  <Label
                    htmlFor="name"
                    className="font-label text-label-sm text-light-on-surface uppercase"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Your full name"
                    className={`rounded-xs bg-light-surface border-light-border focus-visible:ring-electric-blue ${
                      errors.name ? 'border-error focus-visible:ring-error' : ''
                    }`}
                  />
                  {errors.name && (
                    <p className="font-body text-body-sm text-error">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-gutter-xs">
                  <Label
                    htmlFor="email"
                    className="font-label text-label-sm text-light-on-surface uppercase"
                  >
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="you@company.com"
                    className={`rounded-xs bg-light-surface border-light-border focus-visible:ring-electric-blue ${
                      errors.email ? 'border-error focus-visible:ring-error' : ''
                    }`}
                  />
                  {errors.email && (
                    <p className="font-body text-body-sm text-error">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <div className="space-y-gutter-xs">
                  <Label
                    htmlFor="company"
                    className="font-label text-label-sm text-light-on-surface uppercase"
                  >
                    Company (Optional)
                  </Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    placeholder="Your company name"
                    className="rounded-xs bg-light-surface border-light-border focus-visible:ring-electric-blue"
                  />
                </div>

                <div className="space-y-gutter-xs">
                  <Label
                    htmlFor="subject"
                    className="font-label text-label-sm text-light-on-surface uppercase"
                  >
                    Subject *
                  </Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    placeholder="Brief description of your project"
                    className={`rounded-xs bg-light-surface border-light-border focus-visible:ring-electric-blue ${
                      errors.subject ? 'border-error focus-visible:ring-error' : ''
                    }`}
                  />
                  {errors.subject && (
                    <p className="font-body text-body-sm text-error">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div className="space-y-gutter-xs">
                <Label
                  htmlFor="message"
                  className="font-label text-label-sm text-light-on-surface uppercase"
                >
                  Message *
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Tell us about your project requirements, timeline, and goals..."
                  rows={5}
                  className={`rounded-xs bg-light-surface border-light-border resize-none focus-visible:ring-electric-blue ${
                    errors.message ? 'border-error focus-visible:ring-error' : ''
                  }`}
                />
                {errors.message && (
                  <p className="font-body text-body-sm text-error">{errors.message}</p>
                )}
                <p className="font-label text-label-sm text-light-on-surface-muted tabular-nums">
                  {formData.message.length}/2000 characters
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-electric-blue text-on-electric-blue rounded-xs border border-electric-blue font-headline text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-dark hover:border-primary-dark disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-off-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <span
                      className="material-symbols-outlined text-body-md transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      north_east
                    </span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section
        id="contact"
        className="bg-light-surface text-light-on-surface py-section-sm lg:py-section-lg border-t border-light-border"
      >
        {formContent}
      </section>
    );
  }

  return (
    <div id="contact" className="bg-light-surface text-light-on-surface">
      <section className="bg-primary-dark text-off-white pt-32 pb-section-sm border-b border-border-dark">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="w-8 h-px bg-cyan inline-block" aria-hidden="true" />
              <span className="font-label text-label-md text-cyan uppercase">
                07 // Start a Conversation
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-off-white text-balance">
              Let&#39;s Build Something Ambitious Together.
            </h1>
            <p className="font-body text-body-lg text-muted-text max-w-prose text-pretty">
              Share your architecture requirements, product timeline, or AI roadmap. Our engineering leads will respond with a concrete technical plan.
            </p>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-light-surface">
        {formContent}
      </section>
    </div>
  );
};

export default Contact;
