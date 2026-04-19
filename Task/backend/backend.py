import sqlite3
import PyPDF2

# Connect to local database
conn = sqlite3.connect("hrm_data.db")
cursor = conn.cursor()

# Create table for documents if not exists
cursor.execute("""
CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT,
    content TEXT
)
""")

# Read PDF file
pdf_file = r"C:\Users\pinky\OneDrive\Desktop\frontendweb\Task\backend\employee_data.pdf"
with open(pdf_file, "rb") as file:
    reader = PyPDF2.PdfReader(file)
    text = ""
    for page in reader.pages:
        text += page.extract_text()

# Insert into database
cursor.execute("INSERT INTO documents (filename, content) VALUES (?, ?)", (pdf_file, text))
conn.commit()

# Verify by printing
for row in cursor.execute("SELECT * FROM documents"):
    print(row)

conn.close()