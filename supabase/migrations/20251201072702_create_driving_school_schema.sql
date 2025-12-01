/*
  # Driving School Management System Schema

  1. New Tables
    - `customers`
      - `id` (uuid, primary key) - Unique customer identifier
      - `user_id` (uuid, foreign key) - Links to auth.users for ownership
      - `name` (text) - Customer full name
      - `address` (text) - Customer address
      - `cout` (text) - Court/Citation reference
      - `dob` (date) - Date of birth
      - `ll_number` (text) - Learner's License number
      - `document_url` (text) - URL to uploaded document
      - `preferred_day` (text) - Preferred day for classes
      - `preferred_time` (text) - Preferred time for classes
      - `start_date` (date) - Course start date
      - `end_date` (date) - Course end date
      - `payment_amount` (numeric) - Payment amount
      - `payment_mode` (text) - Payment method (Cash/UPI/Card)
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

  2. Security
    - Enable RLS on `customers` table
    - Add policy for authenticated users to read their own customers
    - Add policy for authenticated users to insert their own customers
    - Add policy for authenticated users to update their own customers
    - Add policy for authenticated users to delete their own customers
*/

CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  address text NOT NULL,
  cout text DEFAULT '',
  dob date NOT NULL,
  ll_number text NOT NULL,
  document_url text DEFAULT '',
  preferred_day text NOT NULL,
  preferred_time text NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  payment_amount numeric(10, 2) NOT NULL DEFAULT 0,
  payment_mode text NOT NULL CHECK (payment_mode IN ('Cash', 'UPI', 'Card')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own customers"
  ON customers FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own customers"
  ON customers FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own customers"
  ON customers FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own customers"
  ON customers FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_customers_user_id ON customers(user_id);
CREATE INDEX IF NOT EXISTS idx_customers_created_at ON customers(created_at DESC);