'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  ThumbsUp,
  BarChart2,
  PenSquare,
  Award,
  Users,
  Check,
  X,
  ArrowRight,
  Send,
} from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import StarterPackAlertCard from '@/components/StarterPackAlertCard';
import { getSupabase } from '@/lib/supabase';

type PollOption = {
  id: string;
  label: string;
  votes: number;
};

type FeedReply = {
  author: string;
  text: string;
  timeAgo: string;
};

type FeedPost = {
  id: string;
  type: 'discussion' | 'poll' | 'admit';
  cohort: string;
  author: string;
  authorRole: string;
  timeAgo: string;
  title: string;
  body: string;
  likes: number;
  pollOptions?: PollOption[];
  admitDetails?: {
    institution: string;
    outcome: string;
    stats: string;
  };
  replies: FeedReply[];
};

const COHORTS = [
  'All',
  'Fall 2026 MS/PhD',
  'GRA / GTA Funding',
  'Cap-Exempt H-1B',
  'Remote W-8BEN',
  'Nursing EB-3',
] as const;

const SEED_POSTS: FeedPost[] = [
  {
    id: 'p1',
    type: 'admit',
    cohort: 'GRA / GTA Funding',
    author: 'Tariq R.',
    authorRole: 'MS Computer Science · Purdue',
    timeAgo: '3h ago',
    title: 'Admitted to Purdue MS CS with Graduate Teaching Assistantship (GTA)',
    body: 'Applied before the Dec 15 priority cutoff and reached out to two labs in October. Full tuition remission + $2,450/mo stipend confirmed in my offer letter.',
    likes: 19,
    admitDetails: {
      institution: 'Purdue University — MS CS',
      outcome: '100% Tuition Waiver + $2,450/mo GTA',
      stats: 'GPA 3.68 · IELTS 7.5 · 1 Conference Paper',
    },
    replies: [
      {
        author: 'Nadia K.',
        text: 'Congrats! Did you have to take an ITA speaking test for the GTA?',
        timeAgo: '2h ago',
      },
    ],
  },
  {
    id: 'p2',
    type: 'poll',
    cohort: 'Fall 2026 MS/PhD',
    author: 'US Career Community',
    authorRole: 'Cohort Poll',
    timeAgo: '5h ago',
    title: 'Which US intake are you targeting for graduate studies or visa jobs?',
    body: 'Vote below to see how the community is split this cycle.',
    likes: 11,
    pollOptions: [
      { id: 'o1', label: 'Fall 2026 (MS / PhD with GRA/GTA)', votes: 42 },
      { id: 'o2', label: 'Spring 2027 (Rolling / Fee Waivers)', votes: 18 },
      { id: 'o3', label: 'Cap-Exempt H-1B / Direct Hire Now', votes: 27 },
      { id: 'o4', label: 'US Remote USD Contract (W-8BEN)', votes: 31 },
    ],
    replies: [],
  },
  {
    id: 'p3',
    type: 'discussion',
    cohort: 'Cap-Exempt H-1B',
    author: 'Dr. Imran H.',
    authorRole: 'Postdoc / Research Engineer',
    timeAgo: '1d ago',
    title: 'How I got 3 interviews at cap-exempt university labs without the H-1B lottery',
    body: 'Instead of applying only on giant job boards, I shortlisted 15 R1 university labs with active NIH/NSF grants and emailed the Principal Investigator directly with a 1-page tailored summary.',
    likes: 28,
    replies: [
      {
        author: 'Sadia M.',
        text: 'Did you use the Cap-Exempt directory here? Checking NIH RePORTER helped me too.',
        timeAgo: '18h ago',
      },
    ],
  },
  {
    id: 'p4',
    type: 'discussion',
    cohort: 'Remote W-8BEN',
    author: 'Rafi A.',
    authorRole: 'Full-Stack Contractor (USD)',
    timeAgo: '2d ago',
    title: 'W-8BEN checklist that cleared Deel & Wise verification on the first try',
    body: 'Make sure Line 9 (treaty country) and Line 6a (your local TIN/NID tax number) match your bank account name exactly. Zero US withholding deducted on monthly invoices.',
    likes: 16,
    replies: [],
  },
];

const PEERS = [
  { name: 'Arif H.', detail: 'UIUC · MS CS Senior', track: 'GRA / GTA' },
  { name: 'Sarah M.', detail: 'Mayo Clinic · RN (EB-3)', track: 'Healthcare' },
  { name: 'Farhan K.', detail: 'Texas A&M · Fall 2026', track: 'MS Data Sci' },
];

export default function CommunityClient() {
  const [posts, setPosts] = useState<FeedPost[]>(SEED_POSTS);
  const [selectedCohort, setSelectedCohort] = useState<string>('All');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [votedPolls, setVotedPolls] = useState<Record<string, string>>({});
  const [connectedPeers, setConnectedPeers] = useState<Record<string, boolean>>({});
  const [openRepliesId, setOpenRepliesId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState<string>('');

  // Modal state
  const [modalMode, setModalMode] = useState<'post' | 'poll' | null>(null);
  const [newCohort, setNewCohort] = useState<string>('Fall 2026 MS/PhD');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newPollOpt1, setNewPollOpt1] = useState('');
  const [newPollOpt2, setNewPollOpt2] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('usc_community_posts_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setPosts(parsed);
      }
      const savedVotes = localStorage.getItem('usc_community_votes_v1');
      if (savedVotes) setVotedPolls(JSON.parse(savedVotes));
    } catch {
      // ignore storage errors
    }

    // Load live shared posts from Supabase if community_posts table exists
    (async () => {
      try {
        const supabase = getSupabase();
        const { data, error } = await supabase
          .from('community_posts')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(30);

        if (!error && Array.isArray(data) && data.length > 0) {
          const mapped: FeedPost[] = data.map((row: Record<string, unknown>) => ({
            id: String(row.id),
            type: (row.type as FeedPost['type']) || 'discussion',
            cohort: String(row.cohort || 'Fall 2026 MS/PhD'),
            author: String(row.author || 'Community Member'),
            authorRole: String(row.author_role || 'Member'),
            timeAgo: row.created_at
              ? new Date(String(row.created_at)).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })
              : 'Recent',
            title: String(row.title || ''),
            body: String(row.body || ''),
            likes: Number(row.likes || 0),
            pollOptions: Array.isArray(row.poll_options)
              ? (row.poll_options as PollOption[])
              : undefined,
            admitDetails:
              row.admit_details && typeof row.admit_details === 'object'
                ? (row.admit_details as FeedPost['admitDetails'])
                : undefined,
            replies: Array.isArray(row.replies) ? (row.replies as FeedReply[]) : [],
          }));
          setPosts(mapped);
        }
      } catch {
        // Fallback silently to local/seeded posts
      }
    })();
  }, []);

  const persistPosts = (updated: FeedPost[]) => {
    setPosts(updated);
    try {
      localStorage.setItem('usc_community_posts_v1', JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  const handleLike = (id: string) => {
    const already = !!likedIds[id];
    setLikedIds((prev) => ({ ...prev, [id]: !already }));
    const updated = posts.map((p) =>
      p.id === id ? { ...p, likes: p.likes + (already ? -1 : 1) } : p
    );
    persistPosts(updated);
    const target = updated.find((p) => p.id === id);
    if (target) {
      getSupabase()
        .from('community_posts')
        .update({ likes: target.likes })
        .eq('id', id)
        .then(() => {}, () => {});
    }
  };

  const handleVote = (postId: string, optionId: string) => {
    if (votedPolls[postId]) return;
    const nextVotes = { ...votedPolls, [postId]: optionId };
    setVotedPolls(nextVotes);
    try {
      localStorage.setItem('usc_community_votes_v1', JSON.stringify(nextVotes));
    } catch {
      // ignore
    }
    const updated = posts.map((p) => {
      if (p.id !== postId || !p.pollOptions) return p;
      return {
        ...p,
        pollOptions: p.pollOptions.map((opt) =>
          opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
        ),
      };
    });
    persistPosts(updated);
    const target = updated.find((p) => p.id === postId);
    if (target?.pollOptions) {
      getSupabase()
        .from('community_posts')
        .update({ poll_options: target.pollOptions })
        .eq('id', postId)
        .then(() => {}, () => {});
    }
  };

  const handleAddReply = (postId: string) => {
    const text = replyText.trim();
    if (!text) return;
    const updated = posts.map((p) =>
      p.id === postId
        ? {
            ...p,
            replies: [...p.replies, { author: 'You', text, timeAgo: 'Just now' }],
          }
        : p
    );
    persistPosts(updated);
    setReplyText('');
    const target = updated.find((p) => p.id === postId);
    if (target) {
      getSupabase()
        .from('community_posts')
        .update({ replies: target.replies })
        .eq('id', postId)
        .then(() => {}, () => {});
    }
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created: FeedPost =
      modalMode === 'poll'
        ? {
            id: `p_${Date.now()}`,
            type: 'poll',
            cohort: newCohort,
            author: 'Community Member',
            authorRole: 'Cohort Poll',
            timeAgo: 'Just now',
            title: newTitle.trim(),
            body: newBody.trim() || 'Share your vote below.',
            likes: 1,
            pollOptions: [
              { id: 'a', label: newPollOpt1.trim() || 'Yes', votes: 1 },
              { id: 'b', label: newPollOpt2.trim() || 'No', votes: 0 },
            ],
            replies: [],
          }
        : {
            id: `p_${Date.now()}`,
            type: 'discussion',
            cohort: newCohort,
            author: 'Community Member',
            authorRole: 'Applicant',
            timeAgo: 'Just now',
            title: newTitle.trim(),
            body: newBody.trim(),
            likes: 1,
            replies: [],
          };

    persistPosts([created, ...posts]);
    getSupabase()
      .from('community_posts')
      .insert({
        id: created.id,
        type: created.type,
        cohort: created.cohort,
        author: created.author,
        author_role: created.authorRole,
        title: created.title,
        body: created.body,
        likes: created.likes,
        poll_options: created.pollOptions ?? null,
        admit_details: created.admitDetails ?? null,
        replies: created.replies,
      })
      .then(() => {}, () => {});
    setNewTitle('');
    setNewBody('');
    setNewPollOpt1('');
    setNewPollOpt2('');
    setModalMode(null);
  };

  const visiblePosts = posts.filter(
    (p) => selectedCohort === 'All' || p.cohort === selectedCohort
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <Users className="w-3.5 h-3.5" />
          Peer Cohorts &amp; Discussions
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          US Career &amp; Grad School Community
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
          Ask questions, share university admits or assistantship offers, vote on intake polls, and connect with peers heading to the same US campus or industry.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Feed (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Yocket-Style Composer Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
            <button
              type="button"
              onClick={() => setModalMode('post')}
              className="w-full text-left px-4 py-2.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs sm:text-sm text-slate-500 transition-colors"
            >
              Ask anything about US visas, GRA/GTA funding, or W-8BEN remote roles...
            </button>
            <div className="flex items-center justify-around pt-1 border-t border-slate-100 text-xs font-semibold text-slate-700">
              <button
                type="button"
                onClick={() => setModalMode('post')}
                className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <PenSquare className="w-4 h-4 text-blue-600" />
                <span>Write Post</span>
              </button>
              <button
                type="button"
                onClick={() => setModalMode('poll')}
                className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <BarChart2 className="w-4 h-4 text-emerald-600" />
                <span>Create Poll</span>
              </button>
            </div>
          </div>

          {/* Cohort Filter Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 whitespace-nowrap">
            {COHORTS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCohort(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  selectedCohort === c
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Feed Cards */}
          <div className="space-y-4">
            {visiblePosts.map((post, idx) => {
              const totalVotes =
                post.pollOptions?.reduce((sum, o) => sum + o.votes, 0) || 0;
              const userVotedOption = votedPolls[post.id];

              return (
                <React.Fragment key={post.id}>
                  <article className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-3">
                    {/* Author Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700 shrink-0">
                          {post.author
                            .split(' ')
                            .map((w) => w[0])
                            .join('')
                            .slice(0, 2)}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {post.author}
                            <span className="text-xs font-normal text-slate-400 ml-1.5">
                              · {post.timeAgo}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500">
                            {post.authorRole}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {post.cohort}
                      </span>
                    </div>

                    {/* Title & Body */}
                    <div>
                      <h2 className="text-base font-bold text-slate-900 leading-snug">
                        {post.title}
                      </h2>
                      {post.body && (
                        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                          {post.body}
                        </p>
                      )}
                    </div>

                    {/* Admit Card Highlight */}
                    {post.type === 'admit' && post.admitDetails && (
                      <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <Award className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-bold text-slate-900">
                              {post.admitDetails.institution}
                            </div>
                            <div className="text-xs font-semibold text-emerald-700">
                              {post.admitDetails.outcome}
                            </div>
                          </div>
                        </div>
                        <div className="text-[11px] font-medium text-slate-600">
                          {post.admitDetails.stats}
                        </div>
                      </div>
                    )}

                    {/* Interactive Poll */}
                    {post.type === 'poll' && post.pollOptions && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
                        {post.pollOptions.map((opt) => {
                          const pct =
                            totalVotes > 0
                              ? Math.round((opt.votes / totalVotes) * 100)
                              : 0;
                          const isSelected = userVotedOption === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleVote(post.id, opt.id)}
                              className={`w-full text-left relative overflow-hidden rounded-lg border p-2.5 text-xs transition-colors ${
                                isSelected
                                  ? 'border-blue-600 bg-white font-semibold text-slate-900'
                                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                              }`}
                            >
                              {userVotedOption && (
                                <span
                                  className="absolute inset-y-0 left-0 bg-blue-50 transition-all duration-300"
                                  style={{ width: `${pct}%` }}
                                />
                              )}
                              <div className="relative z-10 flex items-center justify-between gap-2">
                                <span>{opt.label}</span>
                                {userVotedOption && (
                                  <span className="font-semibold text-blue-700">
                                    {pct}%
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                        <div className="text-[11px] text-slate-500 pt-1">
                          {totalVotes} votes
                        </div>
                      </div>
                    )}

                    {/* Actions Row */}
                    <div className="pt-2 border-t border-slate-100 flex items-center gap-5 text-xs text-slate-500">
                      <button
                        type="button"
                        onClick={() => handleLike(post.id)}
                        className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                          likedIds[post.id]
                            ? 'text-blue-600'
                            : 'hover:text-slate-900'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{post.likes}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenRepliesId(
                            openRepliesId === post.id ? null : post.id
                          )
                        }
                        className="inline-flex items-center gap-1.5 font-medium hover:text-slate-900 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{post.replies.length} replies</span>
                      </button>
                    </div>

                    {/* Replies Drawer */}
                    {openRepliesId === post.id && (
                      <div className="pt-3 border-t border-slate-100 space-y-2.5">
                        {post.replies.map((rep, rIdx) => (
                          <div
                            key={rIdx}
                            className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 text-xs"
                          >
                            <span className="font-semibold text-slate-900">
                              {rep.author}
                            </span>{' '}
                            <span className="text-slate-400">· {rep.timeAgo}</span>
                            <p className="text-slate-700 mt-1">{rep.text}</p>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Write a helpful reply..."
                            className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddReply(post.id)}
                            className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Reply</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </article>

                  {/* Subtle inline CTA after 2nd post */}
                  {idx === 1 && (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          Want a specialist to review your US CV or SOP?
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Get personalized ATS resume formatting or professor email feedback starting at $10.
                        </p>
                      </div>
                      <Link
                        href="/services"
                        className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap self-start sm:self-auto"
                      >
                        Explore 1-on-1 Services
                      </Link>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Peers &amp; Seniors to Connect
            </h3>
            <div className="divide-y divide-slate-100">
              {PEERS.map((peer) => {
                const connected = !!connectedPeers[peer.name];
                return (
                  <div
                    key={peer.name}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {peer.name}
                      </div>
                      <div className="text-xs text-slate-500">{peer.detail}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setConnectedPeers((prev) => ({
                          ...prev,
                          [peer.name]: !connected,
                        }))
                      }
                      className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                        connected
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {connected ? (
                        <span className="inline-flex items-center gap-1">
                          <Check className="w-3 h-3" /> Requested
                        </span>
                      ) : (
                        'Connect'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
            <Link
              href="/talent"
              className="pt-2 border-t border-slate-100 text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
            >
              <span>Browse Talent Showcase</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <StarterPackAlertCard compact defaultTrack="GRA/GTA Scholarships" />

          <AdSlot variant="sidebar" />
        </div>
      </div>

      {/* Write Post / Create Poll Modal */}
      {modalMode && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                {modalMode === 'poll' ? 'Create Community Poll' : 'Write a Community Post'}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="p-1 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cohort / Topic
                </label>
                <select
                  value={newCohort}
                  onChange={(e) => setNewCohort(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900"
                >
                  {COHORTS.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {modalMode === 'poll' ? 'Poll Question *' : 'Title *'}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={
                    modalMode === 'poll'
                      ? 'e.g. Which US state has the best tech + cost-of-living balance?'
                      : 'e.g. Looking for Fall 2026 roommates near Purdue'
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-900"
                />
              </div>

              {modalMode === 'poll' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={newPollOpt1}
                    onChange={(e) => setNewPollOpt1(e.target.value)}
                    placeholder="Option 1 (e.g. Texas)"
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900"
                  />
                  <input
                    type="text"
                    required
                    value={newPollOpt2}
                    onChange={(e) => setNewPollOpt2(e.target.value)}
                    placeholder="Option 2 (e.g. California)"
                    className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Details
                  </label>
                  <textarea
                    rows={3}
                    value={newBody}
                    onChange={(e) => setNewBody(e.target.value)}
                    placeholder="Share context (GPA, university, visa pathway, or question)..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-900"
                  />
                </div>
              )}

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
