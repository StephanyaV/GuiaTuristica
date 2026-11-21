import os
from pathlib import Path
from flask import Flask, request, jsonify, session
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

env_path = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=env_path)

import psycopg
from database import get_connection, init_db
app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "dev-secret-key")
CORS(app, supports_credentials=True)


@app.post("/api/auth/register")
def register():
    data = request.get_json() or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    preferred_currency = data.get("preferred_currency", "MXN")

    if not name or not email or not password:
        return jsonify({"error": "Nombre, correo y contraseña requeridos"}), 400

    password_hash = generate_password_hash(password)

    try:
        with get_connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO users (name, email, password_hash, preferred_currency)
                    VALUES (%s, %s, %s, %s)
                    RETURNING id, name, email, preferred_currency, default_budget, budget_mode;
                    """,
                    (name, email, password_hash, preferred_currency),
                )
                user = cur.fetchone()
            conn.commit()
    except psycopg.errors.UniqueViolation:
        return jsonify({"error": "Ese correo ya está registrado"}), 409

    session["user_id"] = user["id"]
    return jsonify({"user": user}), 201


@app.post("/api/auth/login")
def login():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT * FROM users WHERE email = %s;", (email,))
            user = cur.fetchone()

    if not user or not check_password_hash(user["password_hash"], password):
        return jsonify({"error": "Credenciales inválidas"}), 401

    session["user_id"] = user["id"]
    user.pop("password_hash", None)
    return jsonify({"user": user})


@app.post("/api/auth/logout")
def logout():
    session.clear()
    return jsonify({"ok": True})


@app.get("/api/auth/me")
def me():
    user_id = session.get("user_id")
    if not user_id:
        return jsonify({"user": None}), 401

    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT id, name, email, preferred_currency, default_budget, budget_mode
                FROM users WHERE id = %s;
                """,
                (user_id,),
            )
            user = cur.fetchone()

    return jsonify({"user": user})


@app.patch("/api/user/preferences")
def update_preferences():
    user_id = session.get("user_id")
    if not user_id:
        return jsonify({"error": "No autenticado"}), 401

    data = request.get_json() or {}
    currency = data.get("preferred_currency")
    budget = data.get("default_budget")
    mode = data.get("budget_mode")

    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
                UPDATE users
                SET preferred_currency = COALESCE(%s, preferred_currency),
                    default_budget = COALESCE(%s, default_budget),
                    budget_mode = COALESCE(%s, budget_mode)
                WHERE id = %s
                RETURNING id, name, email, preferred_currency, default_budget, budget_mode;
                """,
                (currency, budget, mode, user_id),
            )
            user = cur.fetchone()
        conn.commit()

    return jsonify({"user": user})


@app.get("/api/activities/saved")
def get_saved_activities():
    user_id = session.get("user_id")
    if not user_id:
        return jsonify({"activities": []}), 401

    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT id, user_id, activity_slug, activity_title, category, estimated_cost_mxn, created_at
                FROM saved_activities
                WHERE user_id = %s
                ORDER BY created_at DESC;
                """,
                (user_id,),
            )
            activities = cur.fetchall()

    return jsonify({"activities": activities})


@app.post("/api/activities/saved")
def save_activity():
    user_id = session.get("user_id")
    if not user_id:
        return jsonify({"error": "No autenticado"}), 401

    data = request.get_json() or {}
    activity_slug = (data.get("activity_slug") or "").strip()
    activity_title = (data.get("activity_title") or "").strip()
    category = (data.get("category") or "").strip()
    estimated_cost_mxn = data.get("estimated_cost_mxn", 0)

    if not activity_slug or not activity_title:
        return jsonify({"error": "Datos de actividad incompletos"}), 400

    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO saved_activities (user_id, activity_slug, activity_title, category, estimated_cost_mxn)
                VALUES (%s, %s, %s, %s, %s)
                ON CONFLICT (user_id, activity_slug) DO UPDATE
                SET activity_title = EXCLUDED.activity_title,
                    category = EXCLUDED.category,
                    estimated_cost_mxn = EXCLUDED.estimated_cost_mxn
                RETURNING id, user_id, activity_slug, activity_title, category, estimated_cost_mxn, created_at;
                """,
                (user_id, activity_slug, activity_title, category, estimated_cost_mxn),
            )
            activity = cur.fetchone()
        conn.commit()

    return jsonify({"activity": activity}), 201


@app.delete("/api/activities/saved/<activity_slug>")
def delete_saved_activity(activity_slug):
    user_id = session.get("user_id")
    if not user_id:
        return jsonify({"error": "No autenticado"}), 401

    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "DELETE FROM saved_activities WHERE user_id = %s AND activity_slug = %s;",
                (user_id, activity_slug),
            )
        conn.commit()

    return jsonify({"ok": True})


if __name__ == "__main__":
    init_db()
    app.run(debug=True, port=5000)
