from flask import Flask, render_template, request, jsonify
import sqlite3
from pathlib import Path

app = Flask(__name__)
BASE_DIR = Path(__file__).resolve().parent
DATABASE = BASE_DIR / "unitary.db"


def get_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def create_database():
    with get_connection() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS calculations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                quantity REAL NOT NULL,
                total_price REAL NOT NULL,
                unit_price REAL NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/calculate", methods=["POST"])
def calculate():
    data = request.get_json(silent=True) or {}

    try:
        quantity = float(data.get("quantity", ""))
        total_price = float(data.get("total_price", ""))
    except (TypeError, ValueError):
        return jsonify({"error": "Please enter valid numbers."}), 400

    if quantity <= 0:
        return jsonify({"error": "Quantity must be greater than zero."}), 400
    if total_price < 0:
        return jsonify({"error": "Total price cannot be negative."}), 400

    unit_price = total_price / quantity

    with get_connection() as conn:
        cursor = conn.execute(
            """INSERT INTO calculations (quantity, total_price, unit_price)
               VALUES (?, ?, ?)""",
            (quantity, total_price, unit_price)
        )
        calculation_id = cursor.lastrowid

    return jsonify({
        "id": calculation_id,
        "quantity": quantity,
        "total_price": total_price,
        "unit_price": round(unit_price, 2),
        "message": "Calculation successful!"
    })


@app.route("/history", methods=["GET"])
def history():
    with get_connection() as conn:
        rows = conn.execute(
            """SELECT id, quantity, total_price, unit_price, created_at
               FROM calculations ORDER BY id DESC LIMIT 50"""
        ).fetchall()
    return jsonify([dict(row) for row in rows])


if __name__ == "__main__":
    create_database()
    print("Database ready:", DATABASE)
    print("Open http://127.0.0.1:5000 in your browser")
    app.run(host="127.0.0.1", port=5000, debug=True)
