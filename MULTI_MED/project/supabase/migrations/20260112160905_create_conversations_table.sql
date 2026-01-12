/*
  # Create conversations table for multilingual medical assistant

  1. New Tables
    - `conversations`
      - `id` (uuid, primary key) - Unique identifier for each conversation message
      - `user_id` (uuid, nullable) - User identifier for future auth integration
      - `message` (text) - The user's message
      - `response` (text) - The assistant's response
      - `detected_language` (text, nullable) - Detected language of the message
      - `created_at` (timestamptz) - Timestamp when the conversation was created
      
  2. Security
    - Enable RLS on `conversations` table
    - Add policy for anyone to insert conversations (public access for now)
    - Add policy for anyone to read conversations (public access for now)
    
  3. Indexes
    - Add index on created_at for faster query performance
*/

CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  message text NOT NULL,
  response text NOT NULL,
  detected_language text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert conversations"
  ON conversations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can read conversations"
  ON conversations
  FOR SELECT
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_conversations_created_at ON conversations(created_at DESC);