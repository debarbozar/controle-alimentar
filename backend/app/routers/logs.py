import json
from fastapi import APIRouter, HTTPException
from app.database import get_conn
from app.schemas import DailyLogIn, DailyLogOut

router = APIRouter(prefix="/api/logs", tags=["Histórico Diário"])


def _row_to_out(row) -> DailyLogOut:
    return DailyLogOut(
        log_date=row["log_date"],
        water_ml=row["water_ml"],
        meals_done=json.loads(row["meals_done"]),
        supps_done=json.loads(row["supps_done"]),
    )


@router.get("/{log_date}", response_model=DailyLogOut)
def get_day(log_date: str):
    with get_conn() as conn:
        row = conn.execute("SELECT * FROM daily_logs WHERE log_date = ?", (log_date,)).fetchone()
    if not row:
        return DailyLogOut(log_date=log_date, water_ml=0, meals_done={}, supps_done={})
    return _row_to_out(row)


@router.put("/{log_date}", response_model=DailyLogOut)
def upsert_day(log_date: str, payload: DailyLogIn):
    if len(log_date) != 10 or log_date[4] != "-" or log_date[7] != "-":
        raise HTTPException(status_code=400, detail="Use o formato YYYY-MM-DD.")
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO daily_logs (log_date, water_ml, meals_done, supps_done, updated_at)
            VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(log_date) DO UPDATE SET
                water_ml = excluded.water_ml,
                meals_done = excluded.meals_done,
                supps_done = excluded.supps_done,
                updated_at = CURRENT_TIMESTAMP
            """,
            (
                log_date,
                payload.water_ml,
                json.dumps(payload.meals_done, ensure_ascii=False),
                json.dumps(payload.supps_done, ensure_ascii=False),
            ),
        )
        conn.commit()
        row = conn.execute("SELECT * FROM daily_logs WHERE log_date = ?", (log_date,)).fetchone()
    return _row_to_out(row)


@router.get("/month/{year}/{month}", response_model=list[DailyLogOut])
def get_month(year: int, month: int):
    if month < 1 or month > 12:
        raise HTTPException(status_code=400, detail="Mês inválido.")
    prefix = f"{year:04d}-{month:02d}-%"
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT * FROM daily_logs WHERE log_date LIKE ? ORDER BY log_date ASC",
            (prefix,),
        ).fetchall()
    return [_row_to_out(r) for r in rows]
