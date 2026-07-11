INSERT INTO customers (
    customer_id, org_name, org_slug, tier, lago_customer_id,
    retention_class, jurisdiction, active_policy_id, created_at, vault_anchor_seed
) VALUES (
    'cust-fynygrfy-001', 'FynyGryf Group', 'fynygrfy', 'sovereign_vault',
    NULL, 'sovereign_indefinite', 'US', 'policy-us-ai-horizontal-v1',
    1751468400, 'genesis-anchor-sha3-256-placeholder'
);

INSERT INTO epoch_markers (
    epoch_id, wave_number, wave_label, regulation_name,
    enforcement_date, is_active, created_at
) VALUES
    ('epoch-w1-2026', 1, 'AUG-2-2026', 'EU AI Act Art. 50 Transparency', 1754107200, 1, 1751468400),
    ('epoch-w2-2027', 2, 'JAN-1-2027', 'US State AI Laws / Colorado SB 24-205', 1762024800, 1, 1751468400),
    ('epoch-w3-2027', 3, 'DEC-2-2027', 'EU AI Act Annex III High-Risk', 1764228000, 1, 1751468400),
    ('epoch-w4-2028', 4, 'AUG-2-2028', 'EU Full Enforcement', 1754107200, 1, 1751468400);

INSERT INTO policy_matrices (
    policy_id, policy_code, policy_name, policy_json_ref,
    effective_from, effective_until, jurisdiction_scope, is_active
) VALUES (
    'policy-us-ai-horizontal-v1', 'US_STATE_AI_HORIZONTAL_v1.2',
    'US State AI Horizontal Enforcement Matrix', 'policies/us-ai-horizontal-v1.json',
    1751468400, NULL, 'US', 1
);
