# 4. app/routers/admin.py (The Manager)
from fastapi import APIRouter, HTTPException
from ..database import supabase

router = APIRouter(prefix="/admin", tags=["Admin"])

@router.post("/add-user")
def add_user(username: str, name: str, password: str, role: str, department: str):
    data = {
        "username": username,
        "name": name,
        "password": password,
        "role": role,
        "department": department
    }
    supabase.table("login").insert(data).execute()
    return {"status": "success", "message": f"User {username} added."}
