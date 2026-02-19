from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
import os

app = FastAPI()

# Enable CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_FILE = "database.json"

class DayUpdate(BaseModel):
    status: str
    code: str

def load_db():
    if not os.path.exists(DB_FILE):
        # Initialize with 100 days
        db = {str(i): {"status": "locked", "code": ""} for i in range(1, 101)}
        db["1"]["status"] = "available"
        save_db(db)
        return db
    with open(DB_FILE, "r") as f:
        return json.load(f)

def save_db(db):
    with open(DB_FILE, "w") as f:
        json.dump(db, f, indent=4)

@app.get("/days")
def get_days():
    return load_db()

@app.get("/days/{day_id}")
def get_day(day_id: int):
    db = load_db()
    if str(day_id) not in db:
        raise HTTPException(status_code=404, detail="Day not found")
    return db[str(day_id)]

@app.post("/days/{day_id}")
def update_day(day_id: int, update: DayUpdate):
    db = load_db()
    if str(day_id) not in db:
        raise HTTPException(status_code=404, detail="Day not found")
    
    db[str(day_id)]["status"] = update.status
    db[str(day_id)]["code"] = update.code
    
    # Also unlock the next day if this one is completed
    if update.status == "completed" and day_id < 100:
        db[str(day_id + 1)]["status"] = "available"
        
    save_db(db)
    return {"message": f"Day {day_id} updated successfully"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
