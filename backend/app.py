import os
from flask import Flask, request, jsonify, session
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv
load_dotenv()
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


@app.get("/api/places")
def get_places():
    category = request.args.get("category")
    search = request.args.get("search")

    query = "SELECT * FROM places WHERE 1=1"
    params = []

    if category:
        query += " AND category = %s"
        params.append(category)

    if search:
        query += " AND (name ILIKE %s OR description ILIKE %s)"
        like_term = f"%{search}%"
        params.extend([like_term, like_term])

    query += " ORDER BY id ASC;"

    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(query, params)
            places = cur.fetchall()

    return jsonify({"places": places})


@app.get("/api/places/<int:place_id>")
def get_place(place_id):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT * FROM places WHERE id = %s;", (place_id,))
            place = cur.fetchone()

    if not place:
        return jsonify({"error": "Lugar no encontrado"}), 404

    return jsonify({"place": place})


@app.post("/api/places")
def create_place():
    data = request.get_json() or {}
    name = (data.get("name") or "").strip()
    description = (data.get("description") or "").strip()
    category = (data.get("category") or "").strip()
    latitude = data.get("latitude")
    longitude = data.get("longitude")
    estimated_cost = data.get("estimated_cost", 0)
    image_url = (data.get("image_url") or "").strip()

    if not name or latitude is None or longitude is None:
        return jsonify({"error": "Nombre, latitud y longitud son requeridos"}), 400

    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO places (name, description, category, latitude, longitude, estimated_cost, image_url)
                VALUES (%s, %s, %s, %s, %s, %s, %s)
                RETURNING *;
                """,
                (name, description, category, latitude, longitude, estimated_cost, image_url),
            )
            place = cur.fetchone()
        conn.commit()

    return jsonify({"place": place}), 201


if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", debug=True, port=5000)