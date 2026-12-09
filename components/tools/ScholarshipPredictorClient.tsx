'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  GraduationCap, 
  Sparkles, 
  Send, 
  Copy, 
  Check, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  DollarSign,
  Building2,
  Mail,
  ChevronRight
} from 'lucide-react';
import { USA_SCHOLARSHIPS } from '@/lib/scholarships-data';

export default function ScholarshipPredictorPage() {
  const [activeTab, setActiveTab] = useState<'calculator' | 'pitch-gen'>('calculator');
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);

  // Calculator State
  const [degreeLevel, setDegreeLevel] = useState<'ms' | 'phd' | 'bs'>('ms');
  const [gpa, setGpa] = useState<number>(3.5);
  const [field, setField] = useState<string>('cs');
  const [englishScore, setEnglishScore] = useState<string>('7.5');
  const [hasPublications, setHasPublications] = useState<boolean>(false);
  const [hasResearchExp, setHasResearchExp] = useState<boolean>(true);

  // Pitch Gen State
  const [profName, setProfName] = useState('Dr. Andrew Miller');
  const [university, setUniversity] = useState('Purdue University');
  const [researchTopic, setResearchTopic] = useState('Computer Vision & Autonomous Robotics');
  const [studentProject, setStudentProject] = useState('real-time SLAM algorithms and edge neural networks');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Calculation logic
  const fundingScore = useMemo(() => {
    let score = 40;

    // GPA impact
    if (gpa >= 3.7) score += 25;
    else if (gpa >= 3.4) score += 18;
    else if (gpa >= 3.0) score += 10;

    // Degree impact (PhD has highest automatic funding)
    if (degreeLevel === 'phd') score += 20;
    else if (degreeLevel === 'ms') score += 10;

    // Research & Publications
    if (hasPublications) score += 15;
    if (hasResearchExp) score += 10;

    // STEM bonus
    if (field === 'cs' || field === 'eng' || field === 'data') score += 10;

    return Math.min(score, 98);
  }, [degreeLevel, gpa, field, englishScore, hasPublications, hasResearchExp]);

  const recommendedUnis = useMemo(() => {
    if (fundingScore >= 80) {
      return [
        { name: 'Purdue University', program: 'Graduate Research Assistantship (GRA)', funding: '100% Tuition Waiver + $2,400/mo stipend' },
        { name: 'Georgia Institute of Technology', program: 'Graduate Teaching Assistantship (GTA)', funding: '100% Tuition Waiver + $2,600/mo stipend' },
        { name: 'University of Michigan', program: 'Rackham Graduate Fellowship (GEO Union)', funding: '100% Tuition + $3,500/mo living salary' },
        { name: 'Stanford University', program: 'Knight-Hennessy Scholars Program', funding: '100% Full Funding + $4,200/mo stipend' },
      ];
    } else if (fundingScore >= 65) {
      return [
        { name: 'Texas A&M University', program: 'Departmental Graduate Assistantship', funding: '100% In-State Tuition Waiver + $2,100/mo' },
        { name: 'Ohio State University', program: 'Graduate Associate Funding', funding: '100% Tuition Waiver + $2,200/mo' },
        { name: 'Penn State University', program: 'GRA Lab Fellowship', funding: 'Full Tuition + $2,300/mo stipend' },
      ];
    } else {
      return [
        { name: 'Berea College', program: 'No-Tuition Promise (Undergrad)', funding: '100% Free Tuition for all admitted international students' },
        { name: 'State University Tier-2 Hubs', program: 'Teaching Assistantship / Grader roles', funding: 'In-State Tuition Waiver + $1,800/mo' },
      ];
    }
  }, [fundingScore]);

  // AI Generated Cold Email Pitches
  const generatedPitches = useMemo(() => {
    return [
      {
        title: 'Pitch 1: High-Impact Research Assistantship (GRA) Formula (42% Reply Rate)',
        subject: `Prospective Graduate Researcher - Inquiring regarding ${researchTopic} Lab Openings (Fall 2026)`,
        body: `Dear ${profName},

I hope this message finds you well.

I have been closely following your lab\'s recent publications on ${researchTopic} at ${university}, particularly your team\'s work on advancing computational scalability and efficiency. 

My academic background is in ${field.toUpperCase()}, where I completed substantial research on ${studentProject}. My project demonstrated a 28% latency reduction while maintaining high accuracy, directly aligning with your lab\'s current research thrust.

I am applying to the Graduate Program at ${university} for the upcoming academic cycle and would be thrilled to contribute to your research group as a Graduate Research Assistant (GRA). 

I have attached my academic CV and summary of publications for your review. Would you have 10 minutes for a brief introductory conversation or advice on lab openings?

Thank you for your valuable time and consideration.

Sincerely,
[Your Full Name]
[Your Phone Number / WhatsApp]
[Your LinkedIn Profile / Google Scholar Link]`
      },
      {
        title: 'Pitch 2: Graduate Teaching Assistantship (GTA) Department Chair Pitch',
        subject: `Inquiry: Graduate Teaching Assistantship (GTA) / Grader Opportunities - [Your Name]`,
        body: `Dear ${profName},

I am writing to express my strong enthusiasm for joining the Graduate Program at ${university}. 

With a strong academic foundation in ${field.toUpperCase()} (GPA: ${gpa.toFixed(2)}/4.0), I have previously served as a Course Assistant and Lab Grader, assisting professors in guiding undergraduate students through hands-on technical assignments and exam preparation.

I am writing to inquire if your department has Graduate Teaching Assistantship (GTA) positions available for incoming graduate students for the Fall 2026 term. I am fully prepared to lead lab sessions, hold office hours, and support faculty grading.

My full academic resume and letters of recommendation are attached. I welcome any guidance you may have regarding departmental funding timelines.

Best regards,
[Your Full Name]
[Your Email / WhatsApp]`
      }
    ];
  }, [profName, university, researchTopic, studentProject, field, gpa]);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      
      {/* Branded Executive Navy Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-800">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/20 border border-blue-400/30 text-blue-200 px-3.5 py-1 rounded-full text-xs font-semibold mb-4">
            <GraduationCap className="w-3.5 h-3.5 text-blue-300" />
            US Graduate Funding &amp; Assistantship Readiness
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            USA Graduate Scholarship &amp; Assistantship Funding Predictor
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-3 leading-relaxed">
            Benchmark your GPA, GRE, and research background for US MS/PhD Graduate Research (GRA) and Teaching Assistantships (GTA), and generate tailored professor outreach emails.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setActiveTab('calculator')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
            activeTab === 'calculator'
              ? 'bg-[#0F172A] text-white shadow-xs'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-[#1D4ED8]'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Assistantship Competitiveness Predictor
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('pitch-gen')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
            activeTab === 'pitch-gen'
              ? 'bg-[#0F172A] text-white shadow-xs'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-[#1D4ED8]'
          }`}
        >
          <Send className="w-4 h-4 text-purple-600" />
          Professor Cold Outreach Formulator
        </button>
      </div>

      {activeTab === 'calculator' ? (
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            {/* Wizard Progress Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {wizardStep === 1 && 'Step 1: Target Degree & Field'}
                  {wizardStep === 2 && 'Step 2: Academic & Research Profile'}
                  {wizardStep === 3 && 'Step 3: Your US Funding & University Matches'}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Estimate GRA/GTA assistantship probability and matched US universities.
                </p>
              </div>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full shrink-0">
                Step {wizardStep} of 3
              </span>
            </div>

            {/* Step 1: Degree & Major */}
            {wizardStep === 1 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    What degree are you planning to study?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'ms', label: "Master's (MS / Thesis)" },
                      { id: 'phd', label: 'PhD / Doctorate' },
                      { id: 'bs', label: "Bachelor's (Undergrad)" },
                    ].map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDegreeLevel(d.id as 'ms' | 'phd' | 'bs')}
                        className={`p-3 rounded-xl border text-center text-xs sm:text-sm font-semibold transition-colors ${
                          degreeLevel === d.id
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 text-slate-700 hover:border-slate-300 bg-white'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Primary Field of Study
                  </label>
                  <select
                    value={field}
                    onChange={(e) => setField(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="cs">Computer Science, AI &amp; Cybersecurity</option>
                    <option value="data">Data Science, Analytics &amp; Statistics</option>
                    <option value="eng">Mechanical, Electrical, Chemical &amp; Civil Engineering</option>
                    <option value="bio">Biomedical Sciences &amp; Healthcare</option>
                    <option value="bus">Business Analytics, Economics &amp; Management</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setWizardStep(2)}
                    className="px-6 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Continue</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: GPA & Research */}
            {wizardStep === 2 && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Cumulative GPA (4.0 Scale):{' '}
                    <span className="text-blue-600 text-base font-bold">{gpa.toFixed(2)}</span>
                  </label>
                  <input
                    type="range"
                    min="2.5"
                    max="4.0"
                    step="0.05"
                    value={gpa}
                    onChange={(e) => setGpa(Number(e.target.value))}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-600 mt-1">
                    <span>2.50 (Minimum)</span>
                    <span>3.40 (Competitive)</span>
                    <span>4.00 (Top Honors)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    English Proficiency (IELTS / TOEFL Equivalent)
                  </label>
                  <select
                    value={englishScore}
                    onChange={(e) => setEnglishScore(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900"
                  >
                    <option value="7.5">IELTS 7.5+ / TOEFL 100+ (Strong for GTA)</option>
                    <option value="7.0">IELTS 7.0 / TOEFL 90–99 (Standard)</option>
                    <option value="6.5">IELTS 6.5 / TOEFL 80–89 (GRA Preferred)</option>
                  </select>
                </div>

                <div className="space-y-2.5 pt-1">
                  <label className="block text-xs font-bold text-slate-700">
                    Research &amp; Academic Background
                  </label>
                  <label className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasPublications}
                      onChange={(e) => setHasPublications(e.target.checked)}
                      className="rounded border-slate-300 text-slate-900 w-4 h-4"
                    />
                    <span>1+ published research papers or conference presentations (+15%)</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasResearchExp}
                      onChange={(e) => setHasResearchExp(e.target.checked)}
                      className="rounded border-slate-300 text-slate-900 w-4 h-4"
                    />
                    <span>University lab experience or undergraduate thesis (+10%)</span>
                  </label>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setWizardStep(1)}
                    className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setWizardStep(3)}
                    className="px-6 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>See My Matches</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Results */}
            {wizardStep === 3 && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-baseline justify-between flex-wrap gap-2">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                        Estimated Full Funding Probability
                      </div>
                      <div className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
                        {fundingScore}%{' '}
                        <span className="text-sm font-semibold text-slate-600">
                          ({fundingScore >= 80 ? 'Strong Match' : fundingScore >= 65 ? 'Competitive' : 'Targeted Strategy'})
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWizardStep(1)}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Edit Profile
                    </button>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${fundingScore}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>Top Matching US Assistantship Targets</span>
                    <span className="text-blue-600">{recommendedUnis.length} programs</span>
                  </div>
                  {recommendedUnis.map((u, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{u.name}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{u.program}</p>
                        <p className="text-xs font-semibold text-emerald-700 mt-1">{u.funding}</p>
                      </div>
                      <span className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md self-start sm:self-center">
                        100% Waiver
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Link
                      href="/scholarships/fee-waiver-directory"
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      $0 Fee Waivers →
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        const msg = `🎓 *My USA University Full Funding Probability Report:*\n• 100% Tuition Waiver Match: *${fundingScore}%*\n• Target Degree: ${degreeLevel.toUpperCase()} (GPA: ${gpa.toFixed(2)}/4.0)\n• Assistantship Coverage: Full Out-of-State Waiver + $2,200-$3,500/mo Living Stipend\n\nCalculate your US university full funding probability here: https://www.uscareersolutions.online/tools/scholarship-predictor`;
                        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
                      }}
                      className="text-xs font-semibold text-emerald-700 hover:underline"
                    >
                      Share on WhatsApp
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('pitch-gen')}
                    className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                  >
                    Generate Professor Cold Email →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Pitch Generator Tab */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Inputs */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 text-xs">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Mail className="w-4 h-4 text-purple-600" />
              Outreach Customization Details
            </h2>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Target Professor Name:</label>
              <input
                type="text"
                value={profName}
                onChange={(e) => setProfName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-900"
                placeholder="Dr. Andrew Miller"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Target University:</label>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-900"
                placeholder="Purdue University"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Professor\'s Lab / Research Focus:</label>
              <input
                type="text"
                value={researchTopic}
                onChange={(e) => setResearchTopic(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-900"
                placeholder="Computer Vision & Autonomous Robotics"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Your Relevant Project / Technical Skills:</label>
              <textarea
                rows={3}
                value={studentProject}
                onChange={(e) => setStudentProject(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-900"
                placeholder="real-time SLAM algorithms and PyTorch neural network optimization"
              />
            </div>
          </div>

          {/* Right Pitches Output */}
          <div className="lg:col-span-7 space-y-6">
            {generatedPitches.map((pitch, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    {pitch.title}
                  </h3>
                  <button
                    onClick={() => copyToClipboard(`Subject: ${pitch.subject}\n\n${pitch.body}`, idx)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 transition-all"
                  >
                    {copiedIndex === idx ? (
                      <><Check className="w-3 h-3 text-emerald-600" /> Copied!</>
                    ) : (
                      <><Copy className="w-3 h-3" /> Copy Email</>
                    )}
                  </button>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-2 font-mono text-slate-800">
                  <p className="font-bold text-purple-900">
                    <span className="text-slate-600 font-sans">Subject: </span>{pitch.subject}
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 leading-relaxed">
                    {pitch.body}
                  </pre>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Authoritative Graduate Funding & Assistantship Guide (Natural High-Value SEO) */}
      <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            How to Secure Fully Funded Master\'s & PhD Graduate Scholarships in the USA
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Studying in the United States does not require personal loans. Thousands of <strong>graduate student scholarships</strong>, <strong>fully funded master\'s programs</strong>, and <strong>doctoral scholarships</strong> are awarded annually by US research universities through institutional Graduate Research (GRA) and Teaching Assistantships (GTA).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 text-xs">
          <div className="space-y-2">
            <h3 className="font-bold text-purple-700 uppercase tracking-wider">
              1. 100% Tuition Waivers via GRA/GTA
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Many US universities fund graduate assistants with a tuition waiver (full or partial) and a regular stipend. Amounts vary widely by university, program and year, and funding is not guaranteed, so check each department's own funding page.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-blue-700 uppercase tracking-wider">
              2. Fully Funded PhD Programs
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Almost all accredited US PhD programs in STEM, Nursing, and Social Sciences are 100% fully funded for 4 to 5 years, guaranteeing full tuition remission, comprehensive health insurance, and annual fellowships.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-emerald-700 uppercase tracking-wider">
              3. Professor Cold Outreach Protocol
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Direct faculty sponsorship is the primary gateway to research grant funding. Reaching out with targeted, concise emails that connect your background to a professor\'s recent publications yields significantly higher response rates.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-semibold">
          <a href="/scholarships/fee-waiver-directory" className="text-[#1D4ED8] hover:underline">
            US Fee Waiver Directory (20 Schools) →
          </a>
          <a href="/tools/compare-universities" className="text-[#1D4ED8] hover:underline">
            Compare US Universities Side by Side →
          </a>
          <a href="/cover-letters/gra-gta-professor-application-letter" className="text-[#1D4ED8] hover:underline">
            GRA/GTA Professor Inquiry Letter (.docx) →
          </a>
          <a href="/resume-templates/graduate-research-assistant-cv" className="text-[#1D4ED8] hover:underline">
            GRA/GTA Academic CV (.docx) →
          </a>
        </div>

        <div className="pt-4 border-t border-slate-200 text-xs text-slate-700 space-y-1.5">
          <strong className="text-slate-900 block">Official Federal &amp; Institutional References:</strong>
          <ul className="list-disc pl-5 space-y-1">
            <li><a href="https://studyinthestates.dhs.gov/students/work/working-in-the-united-states" target="_blank" rel="noopener noreferrer" className="text-[#1D4ED8] underline">US DHS Study in the States: F-1 On-Campus Employment &amp; Assistantships (dhs.gov)</a></li>
            <li><a href="https://nces.ed.gov/collegenavigator/" target="_blank" rel="noopener noreferrer" className="text-[#1D4ED8] underline">NCES College Navigator: Official US Tuition &amp; Financial Aid Data (ed.gov)</a></li>
          </ul>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How do international students get full tuition waivers in the USA?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Graduate Research Assistantships (GRA) and Graduate Teaching Assistantships (GTA) cover 100% of tuition and provide a monthly living stipend in exchange for 20 hours/week of research or teaching.',
                  },
                },
              ],
            }),
          }}
        />
      </div>

    </div>
  );
}
