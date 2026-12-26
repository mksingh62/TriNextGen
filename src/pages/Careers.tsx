import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Chatbot from '@/components/Chatbot';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { MapPin, Briefcase, DollarSign, Clock } from 'lucide-react';
import { careerApi, type CareerItem } from '@/lib/api';
import { useCareers } from '@/hooks/useBackendData';
import { useToast } from '@/hooks/use-toast';

type Application = {
  name: string;
  email: string;
  phone: string;
  coverLetter: string;
  resume?: string;
  jobId: string;
  jobTitle: string;
};

const Careers: React.FC = () => {
  const { toast } = useToast();
  const { data: jobs = [], isLoading: loading, isError, refetch } = useCareers();
  const [selectedJob, setSelectedJob] = useState<CareerItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isApplicationDialogOpen, setIsApplicationDialogOpen] = useState(false);
  const [applicationData, setApplicationData] = useState<Application>({
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
    jobId: '',
    jobTitle: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openDetails = (job: CareerItem) => {
    setSelectedJob(job);
    setIsDialogOpen(true);
  };

  const openApplicationForm = (job: CareerItem) => {
    setSelectedJob(job);
    setApplicationData({
      name: '',
      email: '',
      phone: '',
      coverLetter: '',
      jobId: job._id,
      jobTitle: job.title,
    });
    setIsApplicationDialogOpen(true);
  };

  const handleApplicationChange = (field: keyof Application, value: string) => {
    setApplicationData((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await careerApi.applyForPosition(applicationData);

      toast({
        title: 'Application Submitted',
        description:
          "Your application has been submitted successfully. We'll review it and get back to you soon.",
      });

      setIsApplicationDialogOpen(false);
      setApplicationData({
        name: '',
        email: '',
        phone: '',
        coverLetter: '',
        jobId: '',
        jobTitle: '',
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to submit application. Please try again.',
        variant: 'destructive',
      });
      console.error('Error submitting application:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />
      <main className="flex-grow">
        {/* Dark Editorial Hero */}
        <section className="bg-primary-dark text-off-white pt-32 pb-section-sm border-b border-border-dark">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
            <div className="max-w-3xl flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="w-8 h-px bg-cyan inline-block" aria-hidden="true" />
                <span className="font-label text-label-md text-cyan uppercase">
                  Careers // Engineering Studio
                </span>
              </div>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-off-white text-balance">
                Build What Comes Next With TRINEXTGEN.
              </h1>
              <p className="font-body text-body-lg text-muted-text max-w-prose text-pretty">
                Join an engineering-driven team building AI systems, scalable cloud backends, and high-craft digital products.
              </p>
            </div>
          </div>
        </section>

        {/* Job Listings */}
        <section className="py-section-sm lg:py-section-lg bg-light-surface">
          <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin">
            {loading ? (
              <div className="py-section-lg flex flex-col items-center justify-center gap-gutter-md">
                <div className="w-12 h-12 border-2 border-electric-blue border-t-transparent rounded-full animate-spin" />
                <p className="font-label text-label-md text-light-on-surface-muted uppercase">
                  Loading Open Roles...
                </p>
              </div>
            ) : isError ? (
              <div className="max-w-lg mx-auto p-gutter-xl bg-light-surface-alt border border-light-border rounded-sm text-center flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-sm text-error">
                  Error Loading Careers
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  Failed to load career opportunities. Please try again later.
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
              <>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md pb-gutter-lg mb-gutter-xl border-b border-light-border">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-primary uppercase">
                      OPEN POSITIONS
                    </span>
                    <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                      Open Roles
                    </h2>
                  </div>
                  <span className="font-label text-label-md text-light-on-surface-muted uppercase tabular-nums">
                    {jobs.length} {jobs.length === 1 ? 'POSITION' : 'POSITIONS'}
                  </span>
                </div>

                {jobs.length === 0 ? (
                  <div className="p-gutter-2xl bg-light-surface-alt border border-light-border rounded-sm text-center">
                    <p className="font-body text-body-md text-light-on-surface-muted">
                      No open positions at the moment. Check back later or send your portfolio to{' '}
                      <a href="mailto:trinextgen@gmail.com" className="text-light-primary underline">
                        trinextgen@gmail.com
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
                    {jobs.map((job, idx) => (
                      <article
                        key={job._id}
                        className="p-gutter-xl bg-light-surface-alt border border-light-border rounded-sm shadow-sm flex flex-col justify-between gap-gutter-lg hover:border-electric-blue transition-colors duration-state-change ease-state-change"
                      >
                        <div className="flex flex-col gap-gutter-md">
                          <div className="flex items-start justify-between gap-gutter-md">
                            <span className="font-label text-label-sm text-light-primary uppercase tabular-nums">
                              ROLE {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="inline-flex items-center gap-1 px-gutter-sm py-gutter-xs border border-light-border bg-light-surface font-label text-label-sm text-light-on-surface uppercase">
                              <Clock className="w-3 h-3 text-cyan" />
                              Open
                            </span>
                          </div>

                          <h3 className="font-headline text-headline-sm text-light-on-surface">
                            {job.title}
                          </h3>

                          <div className="flex flex-wrap items-center gap-gutter-md font-body text-body-sm text-light-on-surface-muted">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-4 h-4 text-light-primary" />
                              {job.location}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Briefcase className="w-4 h-4 text-light-primary" />
                              {job.type} • {job.level}
                            </span>
                            {job.salary && (
                              <span className="inline-flex items-center gap-1">
                                <DollarSign className="w-4 h-4 text-light-primary" />
                                {job.salary}
                              </span>
                            )}
                          </div>

                          <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                            {job.description}
                          </p>

                          <div className="flex flex-wrap gap-gutter-xs">
                            {(job.tags ?? []).filter(Boolean).map((tag) => (
                              <span
                                key={tag}
                                className="px-gutter-sm py-gutter-xs border border-light-border bg-light-surface font-label text-label-sm text-light-on-surface-muted uppercase"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-gutter-md border-t border-light-border flex flex-wrap items-center gap-gutter-md">
                          <button
                            type="button"
                            onClick={() => openApplicationForm(job)}
                            className="px-gutter-lg py-gutter-sm bg-electric-blue text-on-electric-blue rounded-xs border border-electric-blue font-headline text-label-lg hover:bg-primary-dark hover:border-primary-dark transition-colors"
                          >
                            Apply Now
                          </button>
                          <button
                            type="button"
                            onClick={() => openDetails(job)}
                            className="px-gutter-lg py-gutter-sm border border-light-border text-light-on-surface rounded-xs font-headline text-label-lg hover:border-electric-blue hover:text-electric-blue transition-colors"
                          >
                            View Details
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* Job Details Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="bg-light-surface-alt border-light-border rounded-sm">
            {selectedJob && (
              <div>
                <DialogHeader>
                  <DialogTitle className="font-headline text-headline-sm text-light-on-surface">
                    {selectedJob.title}
                  </DialogTitle>
                  <DialogDescription>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-light-on-surface-muted">
                      <span className="inline-flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {selectedJob.location}
                      </span>
                      <span className="inline-flex items-center">
                        <Briefcase className="w-4 h-4 mr-1" />
                        {selectedJob.type} • {selectedJob.level}
                      </span>
                      {selectedJob.salary && (
                        <span className="inline-flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          {selectedJob.salary}
                        </span>
                      )}
                    </div>
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 space-y-3 text-sm">
                  <p className="font-body text-body-sm text-light-on-surface">
                    {selectedJob.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(selectedJob.tags ?? []).filter(Boolean).map((tag) => (
                      <span
                        key={tag}
                        className="px-gutter-sm py-gutter-xs border border-light-border bg-light-surface font-label text-label-sm text-light-on-surface-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <DialogFooter className="mt-6">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Close
                  </Button>
                  <Button
                    className="bg-electric-blue hover:bg-primary-dark text-on-electric-blue"
                    onClick={() => {
                      setIsDialogOpen(false);
                      openApplicationForm(selectedJob);
                    }}
                  >
                    Apply Now
                  </Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Application Form Dialog */}
        <Dialog open={isApplicationDialogOpen} onOpenChange={setIsApplicationDialogOpen}>
          <DialogContent className="max-w-2xl bg-light-surface-alt border-light-border rounded-sm">
            {selectedJob && (
              <form onSubmit={handleApplicationSubmit}>
                <DialogHeader>
                  <DialogTitle className="font-headline text-headline-sm text-light-on-surface">
                    Apply for {selectedJob.title}
                  </DialogTitle>
                  <DialogDescription className="font-body text-body-sm text-light-on-surface-muted">
                    Fill out the form below to apply for this position. We&#39;ll review your application and get back to you soon.
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-4 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="career-name">Full Name *</Label>
                      <Input
                        id="career-name"
                        value={applicationData.name}
                        onChange={(e) => handleApplicationChange('name', e.target.value)}
                        placeholder="Your full name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="career-email">Email Address *</Label>
                      <Input
                        id="career-email"
                        type="email"
                        value={applicationData.email}
                        onChange={(e) => handleApplicationChange('email', e.target.value)}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="career-phone">Phone Number</Label>
                    <Input
                      id="career-phone"
                      type="tel"
                      value={applicationData.phone}
                      onChange={(e) => handleApplicationChange('phone', e.target.value)}
                      placeholder="Your phone number"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="career-coverLetter">Cover Letter *</Label>
                    <Textarea
                      id="career-coverLetter"
                      value={applicationData.coverLetter}
                      onChange={(e) => handleApplicationChange('coverLetter', e.target.value)}
                      placeholder="Tell us why you're interested in this position and include links to your portfolio/GitHub/resume..."
                      rows={6}
                      required
                    />
                  </div>

                  <div className="text-xs text-light-on-surface-muted">
                    <p>
                      Note: You can include a link to your resume/CV or portfolio directly in your cover letter.
                    </p>
                  </div>
                </div>

                <DialogFooter className="mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsApplicationDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-electric-blue hover:bg-primary-dark text-on-electric-blue"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </DialogFooter>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Careers;
