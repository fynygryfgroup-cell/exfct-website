-- MIGRATION 003: Replication Status Tracking
-- Logs every replication event to CF Alpha R2 and B2 offsite

CREATE TABLE IF NOT EXISTS replication_status (
    replication_id      TEXT PRIMARY KEY,
    record_id           TEXT NOT NULL,
    customer_id         TEXT NOT NULL,
    mirror_cf_alpha     INTEGER NOT NULL DEFAULT 0,
    mirror_b2_offsite   INTEGER NOT NULL DEFAULT 0,
    cf_alpha_key        TEXT,
    b2_offsite_key      TEXT,
    error_message       TEXT,
    replicated_at       INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_replication_record ON replication_status(record_id);
CREATE INDEX IF NOT EXISTS idx_replication_customer ON replication_status(customer_id, replicated_at);
