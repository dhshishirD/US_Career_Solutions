-- Inbuilt Messaging / WhatsApp Callback Inquiries Table
-- Run once in Supabase SQL Editor (Project: US-Career-Solutions)

CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'Visitor',
  whatsapp_number TEXT NOT NULL,
  question TEXT NOT NULL,
  page_path TEXT NOT NULL DEFAULT '/',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON public.inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries (status);

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public inquiry inserts" ON public.inquiries;
CREATE POLICY "Allow public inquiry inserts"
  ON public.inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
