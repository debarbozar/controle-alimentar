from typing import Dict, List, Literal
from pydantic import BaseModel, Field


class DailyLogIn(BaseModel):
    water_ml: int = Field(default=0, ge=0, le=10000)
    meals_done: Dict[str, bool] = Field(default_factory=dict)
    supps_done: Dict[str, bool] = Field(default_factory=dict)


class DailyLogOut(DailyLogIn):
    log_date: str


class PlannerPayload(BaseModel):
    meals: Dict[str, List[str]]
    water: List[bool]


class ShoppingItemCreate(BaseModel):
    sector: str = Field(min_length=1, max_length=60)
    item: str = Field(min_length=1, max_length=160)


class ShoppingItemPatch(BaseModel):
    status: Literal["Comprar", "Em estoque"]


class ShoppingItemOut(BaseModel):
    id: str
    sector: str
    item: str
    status: Literal["Comprar", "Em estoque"]
