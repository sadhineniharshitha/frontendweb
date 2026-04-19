from fpdf import FPDF
import os

def generate_invoice(patient_id, name, treatment, total_bill, final_bill):
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)

    pdf.cell(200, 10, txt="Hospital Invoice", ln=True, align="C")
    pdf.ln(10)
    pdf.cell(200, 10, txt=f"Patient ID: {patient_id}", ln=True)
    pdf.cell(200, 10, txt=f"Name: {name}", ln=True)
    pdf.cell(200, 10, txt=f"Treatment: {treatment}", ln=True)
    pdf.cell(200, 10, txt=f"Total Bill: {total_bill}", ln=True)
    pdf.cell(200, 10, txt=f"Final Bill (50%): {final_bill}", ln=True)

    folder = os.path.join(os.getcwd(), "invoices")
    os.makedirs(folder, exist_ok=True)

    filename = f"invoice_{patient_id}.pdf"
    filepath = os.path.join(folder, filename)
    pdf.output(filepath)

    return filepath 