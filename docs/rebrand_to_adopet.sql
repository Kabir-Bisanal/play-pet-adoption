-- One-time rebrand: replace "Haven Paws" with "Adopet" in existing database rows.
-- Run once in Supabase Dashboard -> SQL Editor. Safe to re-run (no-op after the first time).

UPDATE pets
SET
  whatsapp_message = REPLACE(whatsapp_message, 'Haven Paws', 'Adopet'),
  story = REPLACE(story, 'Haven Paws', 'Adopet'),
  adoption_requirements = ARRAY(
    SELECT REPLACE(req, 'Haven Paws', 'Adopet') FROM unnest(adoption_requirements) AS req
  ),
  medical_history = ARRAY(
    SELECT REPLACE(item, 'Haven Paws', 'Adopet') FROM unnest(medical_history) AS item
  ),
  updated_at = NOW()
WHERE whatsapp_message LIKE '%Haven Paws%'
   OR story LIKE '%Haven Paws%'
   OR array_to_string(adoption_requirements, ' ') LIKE '%Haven Paws%'
   OR array_to_string(medical_history, ' ') LIKE '%Haven Paws%';

UPDATE adoption_records
SET
  before_note = REPLACE(before_note, 'Haven Paws', 'Adopet'),
  after_quote = REPLACE(after_quote, 'Haven Paws', 'Adopet')
WHERE before_note LIKE '%Haven Paws%' OR after_quote LIKE '%Haven Paws%';
