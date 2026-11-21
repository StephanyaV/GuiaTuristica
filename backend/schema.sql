CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(180) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    preferred_currency VARCHAR(10) NOT NULL DEFAULT "MXN"
    default_budget NUMERIC(10,2) NOTN NULL DEFAULY 1500.00,
    budget_mode VARCHAR(20) NOT NULL DEFAULT 'per_actuvity',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS saved_activities(
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES USERS(id) ON DELATE CASCADE,
    activity_slug VARCHAR(120) NOT NULL,
    activity_titlr VARCHAR(200) NOT NULL,
    category VARCHAR(80)
    estimated_cost_mx NUMERIC(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, activity_slug)

);
