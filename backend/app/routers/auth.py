# 3. app/routers/auth.py (The Gatekeeper)
from fastapi import APIRouter, HTTPException
from ..database import supabase
from ..schemas import LoginRequest

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/Login")
def login(req: LoginRequest):#response here is a function variable it basically translates into response(supabase.table("login"),.eq(req.username)&.eq(req.password), .select("*")) if found the entire row is returned in json format { id: kfkhk, useername:nbakjbkfak, eetc} if not [] empty arraya is send which is false in pyton
    response = supabase.table("login") \
        .select("*") \
        .eq("username", req.username) \
        .eq("password", req.password) \
        .execute()#in response entire row of data is send [{id: unique)_id username: username, role:role, department: department}] more than one row will be returned if username matches but in our case username is unique
    
    if not response.data:
        raise HTTPException(status_code=401, detail="Invalid username or password") 
    
    return {"status": "success", "user": response.data[0]} # selects the first row from the response.

@router.get("/users")
def list_users():
    response = supabase.table("login").select("*").execute()
    return response.data

@router.post("/register")
def register_user(user_data: dict):
    response = supabase.table("login").insert(user_data).execute()
    return {"status": "success", "data": response.data}

@router.delete("/users/{username}")
def delete_user(username: str):
    response = supabase.table("login").delete().eq("username", username).execute()
    if not response.data:
        raise HTTPException(status_code=404,detail= "User not found")
    return {"status": "success", "message": "User deleted successfully"}
