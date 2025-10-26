-- Add new health metric columns to health_data table
ALTER TABLE public.health_data
ADD COLUMN IF NOT EXISTS sleep_hours NUMERIC(4,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS exercise_minutes INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS meditation_minutes INTEGER DEFAULT 0;