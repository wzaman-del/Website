#!/usr/bin/env python3
"""
Simple automation example: summarize and export user data to CSV.
"""
import csv

users = [
    {"name": "alice", "last_login": "2025-12-01"},
    {"name": "bob", "last_login": "2024-08-20"},
]

out_file = "users_report.csv"
with open(out_file, "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "last_login"])
    writer.writeheader()
    writer.writerows(users)

print(f"Wrote {out_file}")
