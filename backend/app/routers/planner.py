import json
from fastapi import APIRouter
from app.database import get_conn
from app.schemas import PlannerPayload

router = APIRouter(prefix="/api/planner", tags=["Planejador Semanal"])


@router.get("", response_model=PlannerPayload)
def get_planner():
    with get_conn() as conn:
        row = conn.execute("SELECT data FROM planner_state WHERE id = 1").fetchone()
    return json.loads(row["data"])


@router.put("", response_model=PlannerPayload)
def save_planner(payload: PlannerPayload):
    data = payload.model_dump()
    with get_conn() as conn:
        conn.execute(
            "UPDATE planner_state SET data = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1",
            (json.dumps(data, ensure_ascii=False),),
        )
        conn.commit()
    return data
