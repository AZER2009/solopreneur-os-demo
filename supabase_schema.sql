-- Supabase Schema for AI Agency & Solopreneur OS
-- Tables: clients, quotes, agency_prompts with RLS enabled

-- 1. Clients Table
CREATE TABLE IF NOT EXISTS clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    company TEXT,
    deal_status TEXT DEFAULT 'Lead', -- Lead, Active, Won, Lost
    expected_value NUMERIC(12, 2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON clients FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON clients FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update access for all users" ON clients FOR UPDATE USING (true);
CREATE POLICY "Enable delete access for all users" ON clients FOR DELETE USING (true);

-- 2. Quotes Table
CREATE TABLE IF NOT EXISTS quotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quote_number TEXT UNIQUE NOT NULL,
    client_name TEXT NOT NULL,
    services TEXT[] NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL,
    status TEXT DEFAULT 'Draft', -- Draft, Sent, Accepted, Rejected
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all quotes" ON quotes FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all quotes" ON quotes FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update access for all quotes" ON quotes FOR UPDATE USING (true);
CREATE POLICY "Enable delete access for all quotes" ON quotes FOR DELETE USING (true);

-- 3. Agency Prompts Table
CREATE TABLE IF NOT EXISTS agency_prompts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    short_description TEXT NOT NULL,
    full_prompt_text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE agency_prompts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all agency_prompts" ON agency_prompts FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all agency_prompts" ON agency_prompts FOR INSERT WITH CHECK (true);
