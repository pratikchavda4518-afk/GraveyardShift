import sqlite3


conn = sqlite3.connect("graveyard.db")

cursor = conn.cursor()


cursor.execute("""
CREATE TABLE IF NOT EXISTS graves(

id INTEGER PRIMARY KEY AUTOINCREMENT,

name TEXT NOT NULL,

age TEXT,

location TEXT,

status TEXT

)
""")


conn.commit()

conn.close()


print("Database created successfully")