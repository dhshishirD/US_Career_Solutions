-- Starter posts for /community. Run once in the Supabase SQL Editor.
-- Authored by the site team as discussion starters and polls (no fabricated admit results).
-- Delete or replace them as real members start posting.

insert into public.community_posts (id, type, cohort, author, author_role, title, body, likes, poll_options, replies)
values
(
  'seed_poll_intake',
  'poll',
  'Fall 2026 MS/PhD',
  'US Career Solutions Team',
  'Cohort Poll',
  'Which path are you focusing on right now?',
  'Vote to see how the community is split. This helps us decide which guides to write next.',
  0,
  '[{"id":"o1","label":"MS/PhD with GRA/GTA funding","votes":0},{"id":"o2","label":"Cap-exempt H-1B (university or hospital)","votes":0},{"id":"o3","label":"US remote contract (W-8BEN)","votes":0},{"id":"o4","label":"Nursing / Schedule A (EB-3)","votes":0}]'::jsonb,
  '[]'::jsonb
),
(
  'seed_discuss_gra',
  'discussion',
  'GRA / GTA Funding',
  'US Career Solutions Team',
  'Moderator',
  'Start here: how are you approaching professors for a GRA?',
  'Priority funding deadlines usually fall between Dec 1 and Feb 1. Share your approach: do you email professors first, or apply and wait? Tell us your field and target universities so others can compare notes.',
  0,
  null,
  '[]'::jsonb
),
(
  'seed_discuss_capexempt',
  'discussion',
  'Cap-Exempt H-1B',
  'US Career Solutions Team',
  'Moderator',
  'Cap-exempt employers: what has worked for you?',
  'Universities, nonprofit research labs and affiliated hospitals can file H-1B petitions year-round. If you have applied to any, share what you did (direct email to a lab, careers portal, referral) and how long it took. Always verify an employer on its own official careers page.',
  0,
  null,
  '[]'::jsonb
),
(
  'seed_discuss_w8ben',
  'discussion',
  'Remote W-8BEN',
  'US Career Solutions Team',
  'Moderator',
  'Remote USD contractors: W-8BEN and payout questions',
  'Ask here about W-8BEN fields, treaty claims and receiving USD payments. Please never post your tax ID, bank details or passport numbers in public replies.',
  0,
  null,
  '[]'::jsonb
),
(
  'seed_discuss_safety',
  'discussion',
  'Fall 2026 MS/PhD',
  'US Career Solutions Team',
  'Moderator',
  'Safety reminder: no real employer or university charges you for a visa',
  'If someone asks for money for a visa, an interview slot, or a registration fee, stop and run the offer through our Scam Red-Flag Checker before sharing documents.',
  0,
  null,
  '[]'::jsonb
)
on conflict (id) do nothing;
