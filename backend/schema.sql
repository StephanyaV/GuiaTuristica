<<<<<<< HEAD
CREATE TABLE IF NOT EXISTS users(
=======
CREATE TABLE IF NOT EXISTS users (
>>>>>>> 87ebc3cf25fa3e6bd0569b805a178392fad5753b
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(180) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
<<<<<<< HEAD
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

=======
    preferred_currency VARCHAR(10) NOT NULL DEFAULT 'MXN',
    default_budget NUMERIC(10,2) NOT NULL DEFAULT 1500.00,
    budget_mode VARCHAR(20) NOT NULL DEFAULT 'per_activity',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS saved_activities (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    activity_slug VARCHAR(120) NOT NULL,
    activity_title VARCHAR(200) NOT NULL,
    category VARCHAR(80),
    estimated_cost_mx NUMERIC(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, activity_slug)
>>>>>>> 87ebc3cf25fa3e6bd0569b805a178392fad5753b
);

CREATE TABLE IF NOT EXISTS places (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(120) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    lat NUMERIC(10, 6) NOT NULL,
    lon NUMERIC(10, 6) NOT NULL,
    color VARCHAR(30) DEFAULT 'blue',
    estimated_cost_mx NUMERIC(10, 2) DEFAULT 0.00,
    description TEXT
);