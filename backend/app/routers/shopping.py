import time
from fastapi import APIRouter, HTTPException
from app.database import get_conn
from app.schemas import ShoppingItemCreate, ShoppingItemOut, ShoppingItemPatch

router = APIRouter(prefix="/api/shopping", tags=["Lista de Compras"])


@router.get("", response_model=list[ShoppingItemOut])
def list_items():
    with get_conn() as conn:
        rows = conn.execute("SELECT id, sector, item, status FROM shopping_items ORDER BY rowid DESC").fetchall()
    return [dict(r) for r in rows]


@router.post("", response_model=ShoppingItemOut, status_code=201)
def add_item(payload: ShoppingItemCreate):
    new_id = f"cust_{int(time.time() * 1000)}"
    with get_conn() as conn:
        conn.execute(
            "INSERT INTO shopping_items (id, sector, item, status) VALUES (?, ?, ?, 'Comprar')",
            (new_id, payload.sector.strip(), payload.item.strip()),
        )
        conn.commit()
    return ShoppingItemOut(id=new_id, sector=payload.sector.strip(), item=payload.item.strip(), status="Comprar")


@router.patch("/{item_id}", response_model=ShoppingItemOut)
def update_status(item_id: str, payload: ShoppingItemPatch):
    with get_conn() as conn:
        cur = conn.execute("UPDATE shopping_items SET status = ? WHERE id = ?", (payload.status, item_id))
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Item não encontrado.")
        conn.commit()
        row = conn.execute("SELECT id, sector, item, status FROM shopping_items WHERE id = ?", (item_id,)).fetchone()
    return dict(row)


@router.post("/reset-buy", response_model=list[ShoppingItemOut])
def reset_all_to_buy():
    with get_conn() as conn:
        conn.execute("UPDATE shopping_items SET status = 'Comprar'")
        conn.commit()
        rows = conn.execute("SELECT id, sector, item, status FROM shopping_items ORDER BY rowid DESC").fetchall()
    return [dict(r) for r in rows]


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: str):
    with get_conn() as conn:
        cur = conn.execute("DELETE FROM shopping_items WHERE id = ?", (item_id,))
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Item não encontrado.")
        conn.commit()
