-- MIGRATION 001: Tenant Storage Metering
-- Purpose: Soft-limit enforcement per tenant in shared community bucket

CREATE TABLE IF NOT EXISTS tenant_storage_meter (
    meter_id            TEXT PRIMARY KEY,
    customer_id         TEXT NOT NULL REFERENCES customers(customer_id),
    bucket_binding      TEXT NOT NULL,
    prefix_path         TEXT NOT NULL,
    bytes_stored        INTEGER NOT NULL DEFAULT 1,
    objects_count       INTEGER NOT NULL DEFAULT 1,
    recorded_at         INTEGER NOT NULL,
    billing_period      TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tsm_customer_period ON tenant_storage_meter(customer_id, billing_period);
CREATE INDEX IF NOT EXISTS idx_tsm_bucket_prefix ON tenant_storage_meter(bucket_binding, prefix_path);
