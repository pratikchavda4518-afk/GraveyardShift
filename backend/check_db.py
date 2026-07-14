import sqlite3

conn = sqlite3.connect("graveyard.db")
cur = conn.cursor()

print("===== GRAVES =====")
cur.execute("SELECT * FROM graves")
print(cur.fetchall())

print("\n===== BURIALS =====")
cur.execute("SELECT * FROM burials")
print(cur.fetchall())

print("\n===== VISITORS =====")
cur.execute("SELECT * FROM visitors")
print(cur.fetchall())

conn.close()