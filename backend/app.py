from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import os

app = Flask(__name__)

CORS(
    app,
    resources={
        r"/*":{
            "origins":"http://localhost:5173",
            "methods":["GET","POST","PUT","DELETE","OPTIONS"],
            "allow_headers":["Content-Type"]
        }
    }
)

# ===========================
# DATABASE
# ===========================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "graveyard.db")


def connect():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def create_tables():

    conn = connect()

    # ======================
    # GRAVES
    # ======================

    conn.execute("""
    CREATE TABLE IF NOT EXISTS graves(

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        name TEXT NOT NULL,

        age TEXT,

        location TEXT,

        status TEXT

    )
    """)

    # ======================
    # BURIALS
    # ======================

    conn.execute("""
    CREATE TABLE IF NOT EXISTS burials(

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        deceased_name TEXT,

        age TEXT,

        gender TEXT,

        grave_location TEXT,

        burial_date TEXT,

        cause TEXT,

        status TEXT

    )
    """)

    # ======================
    # VISITORS
    # ======================

    conn.execute("""
    CREATE TABLE IF NOT EXISTS visitors(

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        name TEXT,

        phone TEXT,

        purpose TEXT,

        visit_date TEXT

    )
    """)

    # ======================
    # STAFF
    # ======================

    conn.execute("""
    CREATE TABLE IF NOT EXISTS staff(

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        name TEXT,

        role TEXT,

        phone TEXT,

        salary TEXT,

        status TEXT

    )
    """)

    # ======================
    # PAYMENTS
    # ======================

    conn.execute("""
    CREATE TABLE IF NOT EXISTS payments(

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        name TEXT,

        amount TEXT,

        payment_date TEXT,

        status TEXT

    )
    """)

    
    conn.commit()

    conn.close()
# ===========================
# GRAVES API
# ===========================

@app.route("/graves", methods=["GET"])
def get_graves():

    conn = connect()

    data = conn.execute(
        "SELECT * FROM graves ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify([dict(x) for x in data])


@app.route("/graves", methods=["POST"])
def add_grave():

    data = request.json

    conn = connect()

    conn.execute(
        """
        INSERT INTO graves
        (
            name,
            age,
            location,
            status
        )
        VALUES (?,?,?,?)
        """,
        (
            data["name"],
            data["age"],
            data["location"],
            data["status"]
        )
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Grave Added Successfully"
    })


@app.route("/graves/<int:id>", methods=["PUT"])
def update_grave(id):

    data = request.json

    conn = connect()

    conn.execute("""
        UPDATE graves
        SET
            name=?,
            age=?,
            location=?,
            status=?
        WHERE id=?
    """,
    (
        data["name"],
        data["age"],
        data["location"],
        data["status"],
        id
    ))

    conn.commit()
    conn.close()

    return jsonify({"message":"Grave Updated"})

@app.route("/graves/<int:id>", methods=["DELETE"])
def delete_grave(id):

    conn = connect()

    conn.execute(
        "DELETE FROM graves WHERE id=?",
        (id,)
    )

    conn.commit()
    conn.close()

    return jsonify({"message":"Grave Deleted"})
# ===========================
# BURIALS API
# ===========================

@app.route("/burials", methods=["GET"])
def get_burials():

    conn = connect()

    data = conn.execute(
        "SELECT * FROM burials ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify([dict(x) for x in data])


@app.route("/burials", methods=["POST"])
def add_burial():

    data = request.json

    conn = connect()

    conn.execute(
        """
        INSERT INTO burials
        (
            deceased_name,
            age,
            gender,
            grave_location,
            burial_date,
            cause,
            status
        )
        VALUES (?,?,?,?,?,?,?)
        """,
        (
            data["deceased_name"],
            data["age"],
            data["gender"],
            data["grave_location"],
            data["burial_date"],
            data["cause"],
            data["status"]
        )
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Burial Added Successfully"
    })


@app.route("/burials/<int:id>", methods=["PUT"])
def update_burial(id):

    data = request.json

    conn = connect()

    conn.execute(
        """
        UPDATE burials
        SET
            deceased_name=?,
            age=?,
            gender=?,
            grave_location=?,
            burial_date=?,
            cause=?,
            status=?
        WHERE id=?
        """,
        (
            data["deceased_name"],
            data["age"],
            data["gender"],
            data["grave_location"],
            data["burial_date"],
            data["cause"],
            data["status"],
            id
        )
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Burial Updated Successfully"
    })

@app.route("/staff/<int:id>", methods=["PUT"])
def update_staff(id):

    data = request.json

    conn = connect()


    conn.execute(
        """
        UPDATE staff
        SET
            name=?,
            role=?,
            phone=?,
            salary=?,
            status=?
        WHERE id=?
        """,
        (
            data["name"],
            data["role"],
            data["phone"],
            data["salary"],
            data["status"],
            id
        )
    )


    conn.commit()

    conn.close()


    return jsonify({

        "message":"Staff Updated Successfully"

    })


@app.route("/burials/<int:id>", methods=["DELETE"])
def delete_burial(id):

    conn = connect()

    conn.execute(
        "DELETE FROM burials WHERE id=?",
        (id,)
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Burial Deleted Successfully"
    })


# ===========================
# VISITORS API
# ===========================


@app.route("/visitors", methods=["GET"])
def get_visitors():

    conn = connect()

    data = conn.execute(
        "SELECT * FROM visitors ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify(
        [dict(x) for x in data]
    )



@app.route("/visitors", methods=["POST"])
def add_visitor():

    data = request.json

    conn = connect()


    conn.execute(
        """
        INSERT INTO visitors
        (
            name,
            phone,
            purpose,
            visit_date
        )

        VALUES (?,?,?,?)
        """,

        (
            data["name"],
            data["phone"],
            data["purpose"],
            data["visit_date"]
        )

    )


    conn.commit()

    conn.close()


    return jsonify({
        "message":"Visitor Added Successfully"
    })





@app.route("/visitors/<int:id>", methods=["DELETE"])
def delete_visitor(id):

    conn = connect()


    conn.execute(
        "DELETE FROM visitors WHERE id=?",
        (id,)
    )


    conn.commit()

    conn.close()


    return jsonify({
        "message":"Visitor Deleted Successfully"
    })


# ===========================
# PAYMENTS API
# ===========================

@app.route("/payments", methods=["GET"])
def get_payments():

    conn = connect()

    data = conn.execute(
        "SELECT * FROM payments ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify([dict(x) for x in data])


@app.route("/payments", methods=["POST"])
def add_payment():

    data = request.json

    conn = connect()

    conn.execute(
        """
        INSERT INTO payments
        (
            name,
            amount,
            payment_date,
            status
        )
        VALUES (?,?,?,?)
        """,
        (
            data["name"],
            data["amount"],
            data["payment_date"],
            data["status"]
        )
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Payment Added Successfully"
    })


@app.route("/payments/<int:id>", methods=["PUT"])
def update_payment(id):

    data = request.json

    conn = connect()

    conn.execute(
        """
        UPDATE payments
        SET
            name=?,
            amount=?,
            payment_date=?,
            status=?
        WHERE id=?
        """,
        (
            data["name"],
            data["amount"],
            data["payment_date"],
            data["status"],
            id
        )
    )

    conn.commit()

    conn.close()


    return jsonify({
        "message":"Payment Updated Successfully"
    })


@app.route("/payments/<int:id>", methods=["DELETE"])
def delete_payment(id):

    conn = connect()

    conn.execute(
        "DELETE FROM payments WHERE id=?",
        (id,)
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Payment Deleted Successfully"
    })


# =========================
# STAFF API
# =========================


@app.route("/staff", methods=["GET"])
def get_staff():

    conn = connect()

    data = conn.execute(
        "SELECT * FROM staff ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify(
        [dict(x) for x in data]
    )




@app.route("/staff", methods=["POST"])
def add_staff():

    data = request.json

    conn = connect()


    conn.execute(
        """
        INSERT INTO staff
        (
        name,
        role,
        phone,
        salary,
        status
        )

        VALUES (?,?,?,?,?)
        """,

        (
        data["name"],
        data["role"],
        data["phone"],
        data["salary"],
        data["status"]
        )
    )


    conn.commit()

    conn.close()


    return jsonify({
        "message":"Staff Added"
    })





@app.route("/staff/<int:id>", methods=["DELETE"])
def delete_staff(id):

    conn = connect()


    conn.execute(
        "DELETE FROM staff WHERE id=?",
        (id,)
    )


    conn.commit()

    conn.close()


    return jsonify({
        "message":"Staff Deleted"
    })

# ===========================
# DASHBOARD
# ===========================

@app.route("/dashboard")
def dashboard():

    conn = connect()

    total_graves = conn.execute(
        "SELECT COUNT(*) FROM graves"
    ).fetchone()[0]

    occupied_graves = conn.execute(
        "SELECT COUNT(*) FROM graves WHERE status='Occupied'"
    ).fetchone()[0]

    available_graves = conn.execute(
        "SELECT COUNT(*) FROM graves WHERE status='Available'"
    ).fetchone()[0]

    total_burials = conn.execute(
        "SELECT COUNT(*) FROM burials"
    ).fetchone()[0]

    total_visitors = conn.execute(
        "SELECT COUNT(*) FROM visitors"
    ).fetchone()[0]

    total_staff = conn.execute(
        "SELECT COUNT(*) FROM staff"
    ).fetchone()[0]

    total_payments = conn.execute(
        "SELECT COUNT(*) FROM payments"
    ).fetchone()[0]

    conn.close()

    return jsonify({
        "total_graves": total_graves,
        "occupied_graves": occupied_graves,
        "available_graves": available_graves,
        "total_burials": total_burials,
        "visitors": total_visitors,
        "staff": total_staff,
        "payments": total_payments
    })


# =========================
# ACTIVITY TIMELINE
# =========================


@app.route("/activity", methods=["GET"])
def get_activity():

    conn = connect()

    activities = []


    # Recent graves
    graves = conn.execute(
        """
        SELECT 
        name,
        status,
        id
        FROM graves
        ORDER BY id DESC
        LIMIT 5
        """
    ).fetchall()


    for g in graves:

        activities.append({

            "title": "Grave Record Added",

            "description": g["name"] + " - " + g["status"],

            "type": "grave"

        })




    # Recent burials

    burials = conn.execute(
        """
        SELECT 
        deceased_name,
        burial_date
        FROM burials
        ORDER BY id DESC
        LIMIT 5
        """
    ).fetchall()



    for b in burials:

        activities.append({

            "title":"New Burial Recorded",

            "description":
            b["deceased_name"] + " - " + b["burial_date"],

            "type":"burial"

        })





    # Recent visitors

    visitors = conn.execute(
        """
        SELECT
        name,
        visit_date
        FROM visitors
        ORDER BY id DESC
        LIMIT 5
        """
    ).fetchall()



    for v in visitors:

        activities.append({

            "title":"Visitor Entry",

            "description":
            v["name"] + " visited on " + v["visit_date"],

            "type":"visitor"

        })



    conn.close()


    return jsonify(activities)

# ===========================
# RUN APP
# ===========================

import os
@app.route("/")
def home():
    return jsonify({
        "message": "Graveyard Management System API is running!"
    })

if __name__ == "__main__":

    create_tables()

    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=False
    )
  