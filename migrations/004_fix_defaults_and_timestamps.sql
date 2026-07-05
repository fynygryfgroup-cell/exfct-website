-- MIGRATION 004: Fix seed data and schema defaults
-- 1. Correct all four epoch enforcement_date timestamps (all were off by ~1 year)
-- 2. Change false_positive_flag default from 1 to 0 in interceptor_events
-- 3. Change bytes_stored/objects_count defaults from 1 to 0 in tenant_storage_meter

-- Fix 1: Correct all epoch timestamps
UPDATE epoch_markers SET enforcement_date = 1785628800 WHERE epoch_id = 'epoch-w1-2026'; -- Aug 2, 2026
UPDATE epoch_markers SET enforcement_date = 1798761600 WHERE epoch_id = 'epoch-w2-2027'; -- Jan 1, 2027
UPDATE epoch_markers SET enforcement_date = 1827705600 WHERE epoch_id = 'epoch-w3-2027'; -- Dec 2, 2027
UPDATE epoch_markers SET enforcement_date = 1848787200 WHERE epoch_id = 'epoch-w4-2028'; -- Aug 2, 2028

-- Fix 2: Recreate interceptor_events with correct default
-- SQLite does not support ALTER COLUMN, so we rebuild the table
CREATE TABLE interceptor_events_new (
    event_id            TEXT PRIMARY KEY,
    record_id           TEXT NOT NULL REFERENCES vlt_records(record_id),
    epoch_timestamp     INTEGER NOT NULL,
    customer_id         TEXT NOT NULL,
    system_id           TEXT NOT NULL,
    policy_triggered    TEXT NOT NULL,
    enforcement_action  TEXT NOT NULL CHECK(enforcement_action IN ('block','warn','log_only')),
    latency_ms          INTEGER,
    false_positive_flag INTEGER DEFAULT 0,
    created_at          INTEGER NOT NULL
);

INSERT INTO interceptor_events_new SELECT * FROM interceptor_events;
DROP TABLE interceptor_events;
ALTER TABLE interceptor_events_new RENAME TO interceptor_events;

CREATE INDEX IF NOT EXISTS idx_ie_customer_epoch ON interceptor_events(customer_id, epoch_timestamp);
CREATE INDEX IF NOT EXISTS idx_ie_policy ON interceptor_events(policy_triggered, enforcement_action);
CREATE INDEX IF NOT EXISTS idx_interceptor_epoch ON interceptor_events(epoch_timestamp);

-- Fix 3: Recreate tenant_storage_meter with correct defaults
CREATE TABLE tenant_storage_meter_new (
    meter_id            TEXT PRIMARY KEY,
    customer_id         TEXT NOT NULL REFERENCES customers(customer_id),
    bucket_binding      TEXT NOT NULL,
    prefix_path         TEXT NOT NULL,
    bytes_stored        INTEGER NOT NULL DEFAULT 0,
    objects_count       INTEGER NOT NULL DEFAULT 0,
    recorded_at         INTEGER NOT NULL,
    billing_period      TEXT NOT NULL
);

INSERT INTO tenant_storage_meter_new SELECT * FROM tenant_storage_meter;
DROP TABLE tenant_storage_meter;
ALTER TABLE tenant_storage_meter_new RENAME TO tenant_storage_meter;

CREATE INDEX IF NOT EXISTS idx_tsm_customer_period ON tenant_storage_meter(customer_id, billing_period);
CREATE INDEX IF NOT EXISTS idx_tsm_bucket_prefix ON tenant_storage_meter(bucket_binding, prefix_path);
