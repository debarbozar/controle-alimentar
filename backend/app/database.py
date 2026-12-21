import json
import os
import sqlite3
from pathlib import Path
from app.seed_data import DEFAULT_PLANNER, DEFAULT_SHOPPING

DB_PATH = Path(os.getenv("SQLITE_PATH", "data/diario.db"))


def get_conn() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(DB_PATH))
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_conn() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS daily_logs (
                log_date TEXT PRIMARY KEY,
                water_ml INTEGER NOT NULL DEFAULT 0,
                meals_done TEXT NOT NULL DEFAULT '{}',
                supps_done TEXT NOT NULL DEFAULT '{}',
                updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS planner_state (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                data TEXT NOT NULL,
                updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS shopping_items (
                id TEXT PRIMARY KEY,
                sector TEXT NOT NULL,
                item TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'Comprar',
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
            """
        )
        # Seed planner if empty
        if not conn.execute("SELECT 1 FROM planner_state WHERE id = 1").fetchone():
            conn.execute(
                "INSERT INTO planner_state (id, data) VALUES (1, ?)",
                (json.dumps(DEFAULT_PLANNER, ensure_ascii=False),),
            )
        # Seed shopping items if empty
        if conn.execute("SELECT COUNT(*) FROM shopping_items").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO shopping_items (id, sector, item, status) VALUES (?, ?, ?, ?)",
                [(x["id"], x["sector"], x["item"], x["status"]) for x in DEFAULT_SHOPPING],
            )
        conn.commit()
