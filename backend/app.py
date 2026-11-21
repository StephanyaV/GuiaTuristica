import json
from flask import Flask, jsonify, request
from database import get_connection, init_db

app = Flask(__name__)


@app.route("/api/places", methods=["GET"])
def get_places():
    category = request.args.get("category")
    with get_connection() as conn:
        with conn.cursor() as cur:
            if category and category != "todas":
                cur.execute(
                    "SELECT id, slug, name, category, lat::float, lon::float, color, estimated_cost_mx::float, description FROM places WHERE category = %s",
                    (category,),
                )
            else:
                cur.execute(
                    "SELECT id, slug, name, category, lat::float, lon::float, color, estimated_cost_mx::float, description FROM places"
                )
            places = cur.fetchall()
    return jsonify(places)

if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", debug=True, port=5000)


