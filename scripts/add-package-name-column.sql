-- Add missing package_name column to orders table
ALTER TABLE orders ADD COLUMN IF NOT EXISTS package_name VARCHAR(100);

-- Update existing records to have a default package name
UPDATE orders SET package_name = 'single' WHERE package_name IS NULL;
