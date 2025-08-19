-- Add missing package_type column to orders table
ALTER TABLE orders ADD COLUMN IF NOT EXISTS package_type VARCHAR(50);

-- Add comment to describe the column
COMMENT ON COLUMN orders.package_type IS 'Type of package: machine, combo, etc.';
