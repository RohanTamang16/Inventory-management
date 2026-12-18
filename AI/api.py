import os, sys
import numpy as np
import pandas as pd
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "src"))
from main import SupplyChainAI

app = FastAPI()
ai = SupplyChainAI()          # load the model once at startup

class StockRow(BaseModel):
    product: str
    store: str
    current_stock: float

class Req(BaseModel):
    forecast_days: int = 14
    inventory: list[StockRow]

@app.post("/recommendations")
def recommendations(body: Req, x_api_key: str = Header()):
    if x_api_key != os.environ["AI_API_KEY"]:
        raise HTTPException(401, "Invalid key")
    inv = pd.DataFrame([r.model_dump() for r in body.inventory])
    rec = ai.generate_inventory_recommendations(
        current_inventory=inv, forecast_days=body.forecast_days)
    return {"recommendations": rec.replace({np.nan: None}).to_dict(orient="records")}