-- MIGRATION 002: Dedicated Bucket Isolation
-- Abandons shared-bucket model. Every customer owns their vault.

ALTER TABLE customers ADD COLUMN vault_bucket TEXT;

UPDATE customers
SET vault_bucket = 'rtfct-vault-fynygryf-cust-fynygryf-001'
WHERE customer_id = 'cust-fynygrfy-001';

CREATE UNIQUE INDEX IF NOT EXISTS idx_customers_vault_bucket ON customers(vault_bucket);
