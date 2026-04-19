import sqlite3

def get_connection():
    conn = sqlite3.connect("hospital.db")
    return conn

def init_db():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS patients (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        treatment TEXT,
        total_bill REAL,
        final_bill REAL
    )
    """)
    conn.commit()
    conn.close()