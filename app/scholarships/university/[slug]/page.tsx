import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { 
  GraduationCap, 
  DollarSign, 
  Calendar, 
  MapPin, 
  Award, 
  CheckCircle2, 
  ExternalLink, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  Building2, 
  Users, 
  FileText, 
  ArrowRight,
  HelpCircle,
  Clock,
  Zap
} from 'lucide-react';
import { 
  UNIVERSITIES_SCHOLARSHIPS_DATA, 
  getUniversityBySlug, 
  getAllUniversitySlugs 
} from '@/lib/university-scholarships-data';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllUniversitySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);

  if (!uni) {
    return {
      title: 'University Scholarship Not Found | US Career Solutions',
    };
  }

  return {
    title: `${uni.name} Graduate Assistantships & Scholarships (2026–2027)`,
    description: `Explore ${uni.name} graduate assistantships (GRA/GTA), fellowships, ${uni.averageAnnualStipend} stipend ranges, tuition remission policies, and application fee waivers for international students.`,
    keywords: [
      `${uni.name.toLowerCase()} graduate assistantship`,
      `${uni.shortName.toLowerCase()} international scholarships 2026`,
      `${uni.shortName.toLowerCase()} gra gta stipend`,
      `${uni.shortName.toLowerCase()} application fee waiver`,
      `tuition waiver at ${uni.name.toLowerCase()}`
    ],
    alternates: {
      canonical: `https://www.uscareersolutions.online/scholarships/university/${uni.slug}`,
    },
    openGraph: {
      title: `${uni.name} Graduate Assistantships & Scholarships (2026–2027)`,
      description: `Tuition remission policies, ${uni.averageAnnualStipend} stipend benchmarks, and fee waivers for international students at ${uni.name}.`,
      url: `https://www.uscareersolutions.online/scholarships/university/${uni.slug}`,
      siteName: 'US Career Solutions',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${uni.name} Graduate Assistantships & Scholarships (2026–2027)`,
      description: `GRA/GTA stipend ranges (${uni.averageAnnualStipend}), tuition coverage, and fee waivers at ${uni.name}.`,
    },
  };
}

export default async function UniversityScholarshipPage({ params }: PageProps) {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);

  if (!uni) {
    notFound();
  }

  const allUnis = Object.values(UNIVERSITIES_SCHOLARSHIPS_DATA);
  const otherUnis = allUnis.filter(u => u.slug !== uni.slug).slice(0, 4);

  // Schema.org Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
          { '@type': 'ListItem', position: 2, name: 'Scholarships', item: 'https://www.uscareersolutions.online/scholarships' },
          { '@type': 'ListItem', position: 3, name: uni.name, item: `https://www.uscareersolutions.online/scholarships/university/${uni.slug}` },
        ],
      },
      {
        '@type': 'EducationalOccupationalCredential',
        'name': `${uni.name} Graduate Assistantship & Fellowship Program`,
        'description': `Graduate assistantships and fellowships at ${uni.name} (${uni.tuitionWaiverType}; typical stipend ${uni.averageAnnualStipend}).`,
        'credentialCategory': 'Graduate Assistantship / Fellowship',
        'recognizedBy': {
          '@type': 'CollegeOrUniversity',
          'name': uni.name,
          'address': {
            '@type': 'PostalAddress',
            'addressLocality': uni.city,
            'addressRegion': uni.state,
            'addressCountry': 'US'
          }
        }
      },
      {
        '@type': 'FAQPage',
        'mainEntity': uni.faqs.map(faq => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer
          }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-600 mb-6 overflow-x-auto pb-1">
          <Link href="/" className="hover:text-slate-900 transition-colors font-medium">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <Link href="/scholarships" className="hover:text-slate-900 transition-colors font-medium">Scholarships</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-[#1D4ED8] font-bold">{uni.name}</span>
        </nav>

        {/* Branded Executive Navy Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white border border-slate-800 rounded-3xl p-6 sm:p-10 mb-10 shadow-sm">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-4">
              <GraduationCap className="w-3.5 h-3.5 text-blue-300" />
              Institutional Funding Guide (2026–2027)
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4 leading-tight">
              {uni.name} Graduate Assistantships &amp; Scholarships
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-8 max-w-3xl">
              Graduate funding overview for international students at <strong className="text-white">{uni.name}</strong> ({uni.city}, {uni.state}). Review GRA/GTA appointment policies, typical stipend ranges ({uni.averageAnnualStipend}), tuition coverage, and application fee waiver rules—always confirm final figures on the official department page.
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="bg-white/10 border border-white/15 rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">Institutional Rank</div>
                <div className="text-sm font-bold text-white mt-1">{uni.ranking}</div>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">Typical Stipend</div>
                <div className="text-sm font-bold text-emerald-300 mt-1">{uni.averageAnnualStipend}</div>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">International Cohort</div>
                <div className="text-sm font-bold text-blue-200 mt-1">{uni.internationalPercentage} of Grads</div>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">Funding Policy</div>
                <div className="text-sm font-bold text-amber-300 mt-1">{uni.fundingGuarantee}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Left Column: Programs, Assistantships, Fee Waivers */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Primary Funded Programs */}
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] mb-5 flex items-center gap-2.5">
                <Award className="w-6 h-6 text-[#1D4ED8]" />
                Featured Assistantships &amp; Fellowships ({uni.shortName})
              </h2>

              <div className="space-y-5">
                {uni.primaryPrograms.map((prog, idx) => (
                  <div 
                    key={idx}
                    className="usc-card-hover bg-white border border-slate-200 border-t-2 border-t-[#1D4ED8] rounded-2xl p-6 sm:p-7 shadow-xs transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                      <div>
                        <span className="text-xs font-bold px-3 py-1 rounded-md bg-blue-50 text-[#1D4ED8] border border-blue-200 mb-2 inline-block">
                          {prog.level}
                        </span>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                          {prog.name}
                        </h3>
                      </div>
                      <div className="shrink-0 text-left sm:text-right">
                        <div className="text-xs font-semibold text-slate-600">Example Value</div>
                        <div className="text-base font-black text-emerald-700">{prog.stipend}</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 mb-5 space-y-2">
                      <div className="text-xs text-slate-700">
                        <strong className="text-slate-900">Coverage:</strong> {prog.coverage}
                      </div>
                      <div className="text-xs text-slate-700 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                        <span><strong className="text-slate-900">Application Deadline:</strong> {prog.deadline}</span>
                      </div>
                    </div>

                    <div className="mb-5">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                        Key Eligibility &amp; Requirements:
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                        {prog.requirements.map((req, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={prog.departmentLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E3A8A] text-white font-semibold text-xs transition-colors"
                    >
                      <span>Official Department Funding Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Assistantship Appointment Types */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] mb-5 flex items-center gap-2.5">
                <Building2 className="w-6 h-6 text-[#1D4ED8]" />
                Graduate Assistantship Types &amp; Benefits (GTA / GRA)
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {uni.assistantshipTypes.map((ast, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#0F172A]">{ast.title}</h3>
                      <span className="text-xs font-semibold text-[#1D4ED8] bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md shrink-0">{ast.hoursPerWeek}</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {ast.duties}
                    </p>
                    <div className="text-xs text-slate-700 border-t border-slate-200 pt-3">
                      <strong className="text-emerald-800">Typical Benefits:</strong> {ast.benefits}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Institutional Profile, F-1 Rules & Official Sources */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5">
              <h2 className="text-xl font-black text-[#0F172A] flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-700" />
                {uni.shortName} Admissions Snapshot &amp; Official Sources
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="text-slate-600 font-medium">Grad Enrollment</div>
                  <div className="text-sm font-bold text-[#0F172A] mt-1">{uni.totalGraduateEnrollment}</div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="text-slate-600 font-medium">Selectivity</div>
                  <div className="text-sm font-bold text-[#0F172A] mt-1">{uni.acceptanceRate}</div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="text-slate-600 font-medium">Tuition Policy</div>
                  <div className="text-sm font-bold text-emerald-800 mt-1">{uni.tuitionWaiverType}</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Under US F-1 student regulations (<strong>8 CFR § 214.2(f)(9)(i)</strong>), on-campus graduate assistantships are capped at <strong>20 hours per week</strong> during fall and spring semesters. Funding amounts and mandatory student fees vary by department and academic year—verify current rates directly via official university and federal portals:
              </p>
              <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc pl-5">
                {uni.primaryPrograms[0]?.departmentLink && (
                  <li>
                    <a href={uni.primaryPrograms[0].departmentLink} target="_blank" rel="noopener noreferrer" className="text-[#1D4ED8] font-medium underline">
                      {uni.name} Official Graduate Funding Portal (.edu)
                    </a>
                  </li>
                )}
                <li>
                  <a href="https://studyinthestates.dhs.gov/students/work/working-in-the-united-states" target="_blank" rel="noopener noreferrer" className="text-[#1D4ED8] font-medium underline">
                    US DHS Study in the States: F-1 On-Campus Employment Rules (dhs.gov)
                  </a>
                </li>
                <li>
                  <a href="https://nces.ed.gov/collegenavigator/" target="_blank" rel="noopener noreferrer" className="text-[#1D4ED8] font-medium underline">
                    NCES College Navigator Institutional Data (ed.gov)
                  </a>
                </li>
              </ul>
            </div>

            {/* Application Fee Waiver Section */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] flex items-center gap-2.5">
                  <DollarSign className="w-6 h-6 text-[#1D4ED8]" />
                  Application Fee Waiver Guide
                </h2>
                <span className="text-xs font-bold px-3 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200">
                  Standard Fee: {uni.applicationFee.amount}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-5">
                {uni.applicationFee.waiverProcess}
              </p>
              <Link
                href="/scholarships/fee-waiver-directory"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-xs transition-colors"
              >
                <span>Browse 20 Verified .edu Fee Waivers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Frequently Asked Questions */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs">
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] flex items-center gap-2.5">
                <HelpCircle className="w-6 h-6 text-[#1D4ED8]" />
                Frequently Asked Questions ({uni.shortName})
              </h2>

              <div className="space-y-3.5">
                {uni.faqs.map((faq, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                    <h3 className="text-sm font-bold text-[#0F172A] mb-1.5">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Cost of Living, Quick Tools, Other Universities */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Cost of Living Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1D4ED8]" />
                Local Living Cost Summary
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {uni.costOfLivingSummary}
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Budget Note:</strong> Compare the monthly stipend against local rent and mandatory campus fees before accepting an offer.
              </div>
            </div>

            {/* Interactive Calculator & Compare CTA */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xs">
              <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-blue-300 w-fit">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Compare {uni.shortName} &amp; Check Your Odds
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Compare {uni.shortName} stipends and living costs side by side with other US universities, or estimate your assistantship profile.
              </p>
              <div className="space-y-2.5">
                <Link
                  href="/tools/compare-universities"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white font-bold text-xs transition-colors"
                >
                  <span>Compare US Universities Side by Side</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/tools/scholarship-predictor"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs transition-colors"
                >
                  <span>Launch Scholarship Predictor</span>
                </Link>
              </div>
            </div>

            {/* Explore Other Top Universities */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
              <h3 className="text-sm font-bold text-[#0F172A]">
                Other US University Funding Guides
              </h3>
              <div className="space-y-2.5">
                {otherUnis.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/scholarships/university/${other.slug}`}
                    className="block p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200 hover:border-[#1D4ED8] transition-all group"
                  >
                    <div className="font-bold text-xs text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                      {other.name}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      {other.averageAnnualStipend} &bull; {other.city}, {other.state}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
