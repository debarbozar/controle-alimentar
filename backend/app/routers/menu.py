from typing import Optional
from fastapi import APIRouter, Query
from app.seed_data import FRUITS, GUIDELINES, MENU_ITEMS, PLAN_META, SUPPLEMENTS

router = APIRouter(prefix="/api", tags=["Catálogo do Plano"])


@router.get("/meta")
def get_meta():
    return PLAN_META


@router.get("/menu")
def get_menu(
    meal: Optional[str] = Query(default=None),
    extra_only: Optional[bool] = Query(default=None),
    q: Optional[str] = Query(default=None),
):
    items = MENU_ITEMS
    if meal and meal != "Todas":
        items = [x for x in items if x["meal"] == meal]
    if extra_only is not None:
        items = [x for x in items if x["is_extra"] is extra_only]
    if q:
        ql = q.strip().lower()
        items = [
            x for x in items
            if ql in f'{x["name"]} {x["meal"]} {x["profile"]} {x["tip"]} {" ".join(x["ingredients"])}'.lower()
        ]
    return items


@router.get("/fruits")
def get_fruits(group: Optional[str] = Query(default=None)):
    if group and group != "Todos":
        return [f for f in FRUITS if f["group"] == group]
    return FRUITS


@router.get("/guidelines")
def get_guidelines():
    return GUIDELINES


@router.get("/supplements")
def get_supplements():
    return SUPPLEMENTS
