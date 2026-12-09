import { MetadataRoute } from 'next';
import { MASTER_GUIDES } from '@/lib/guides-data';
import { US_STATES_DATA } from '@/lib/states-data';
import { getJobsForState } from '@/lib/state-jobs';
import { UNIVERSITIES_SCHOLARSHIPS_DATA } from '@/lib/university-scholarships-data';
import { US_RESUME_TEMPLATES } from '@/lib/us-resume-templates';
import { US_COVER_LETTERS } from '@/lib/cover-letters-data';
import { JOB_TRACKS } from '@/lib/job-tracks';
import { INITIAL_JOBS } from '@/lib/jobs-data';
import { getJobSlug } from '@/lib/job-matching';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.uscareersolutions.online';
  const currentDate = new Date().toISOString();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/jobs`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/jobs/states`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/jobs/cap-exempt-directory`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/jobs/nursing-schedule-a-directory`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/jobs/seasonal-h2-directory`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/landing/us-remote-jobs-w8ben`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/landing/visa-sponsorship-jobs`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/community`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/ats-scanner`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/w8ben-validator`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/j1-waiver-advisor`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/eb1a-o1-evaluator`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/processing-times`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/scholarships`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/scholarships/fee-waiver-directory`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/compare-universities`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/tools/scam-checker`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/talent`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools/visa-simulator`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/salary-tax-calculator`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/scholarship-predictor`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/state-tax-compare`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/lca-salary-search`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/opt-grace-period-calculator`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/eb2-niw-evaluator`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/visa-checker`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/tools/outreach-gen`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/learn`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/recruiters`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/compare/jobscan-alternative`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    }
  ];

  const guideRoutes: MetadataRoute.Sitemap = MASTER_GUIDES.filter(guide => !guide.noindex).map(guide => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: guide.updatedDate || currentDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const stateRoutes: MetadataRoute.Sitemap = Object.values(US_STATES_DATA).filter(state => getJobsForState(state).length > 0).map(state => ({
    url: `${baseUrl}/jobs/states/${state.slug}`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  const universityRoutes: MetadataRoute.Sitemap = Object.values(UNIVERSITIES_SCHOLARSHIPS_DATA).map(uni => ({
    url: `${baseUrl}/scholarships/university/${uni.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.92,
  }));

  const resumeTemplateRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/resume-templates`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    ...US_RESUME_TEMPLATES.map((tpl) => ({
      url: `${baseUrl}/resume-templates/${tpl.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];

  const coverLetterRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/cover-letters`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.92,
    },
    ...US_COVER_LETTERS.map((cl) => ({
      url: `${baseUrl}/cover-letters/${cl.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.88,
    })),
  ];

  const jobTrackRoutes: MetadataRoute.Sitemap = JOB_TRACKS.map((t) => ({
    url: `${baseUrl}/jobs/track/${t.slug}`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 0.92,
  }));

  const jobDetailRoutes: MetadataRoute.Sitemap = INITIAL_JOBS.map((j) => ({
    url: `${baseUrl}/jobs/${getJobSlug(j)}`,
    lastModified: j.postedDate || currentDate,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  return [...staticRoutes, ...guideRoutes, ...stateRoutes, ...universityRoutes, ...resumeTemplateRoutes, ...coverLetterRoutes, ...jobTrackRoutes, ...jobDetailRoutes];
}
