from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from database import get_connection, init_db
from logic import calculate_final_bill
from invoice import generate_invoice
import os
from flask import send_from_directory


app = Flask(__name__)
CORS(app)
init_db()

@app.route("/add_patient", methods=["POST"])
def add_patient():
    data = request.json
    name = data["name"]
    treatment = data["treatment"]
    total_bill = float(data["total_bill"])
    final_bill = calculate_final_bill(total_bill)

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO patients (name, treatment, total_bill, final_bill) VALUES (?, ?, ?, ?)",
                   (name, treatment, total_bill, final_bill))
    patient_id = cursor.lastrowid
    conn.commit()
    conn.close()

    # Generate invoice PDF
    filepath = generate_invoice(patient_id, name, treatment, total_bill, final_bill)

    return jsonify({"message": "Patient added", "final_bill": final_bill, "invoice_path": filepath})

@app.route("/patients", methods=["GET"])
def get_patients():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM patients")
    rows = cursor.fetchall()
    conn.close()

    patients = [
        {"id": row[0], "name": row[1], "treatment": row[2], "total_bill": row[3], "final_bill": row[4]}
        for row in rows
    ]
    return jsonify(patients)

@app.route("/download_invoice/<int:patient_id>", methods=["GET"])
def download_invoice(patient_id):
    # Use the same folder where generate_invoice saves files
    folder = os.path.join(os.path.dirname(__file__), "invoices")
    filename = f"invoice_{patient_id}.pdf"

    # Debug: print the full path to confirm
    full_path = os.path.join(folder, filename)
    print("Looking for:", full_path)

    return send_from_directory(folder, filename, as_attachment=True)

if __name__ == "__main__":
    app.run(debug=True)