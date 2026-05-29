# 2. app/routers/permits.py (The Traffic Controller)
import uuid
from fastapi import APIRouter, HTTPException
from ..database import supabase
from ..schemas import HotPermitCreate, ColdPermitCreate, ApproveRequest

router = APIRouter(prefix="/permits", tags=["permits"])

@router.post("/create")
def create_permit(permit: HotPermitCreate | ColdPermitCreate):
    try:
        permit_id = str(uuid.uuid4())
        main_data = permit.model_dump(exclude={"checklist"}, mode="json")
        main_data["permit_issue_id"] = permit_id

        # Insert into main table
        supabase.table("issue_permit").insert(main_data).execute()

        # Route the checklist
        if hasattr(permit, 'issuehotpermit') and permit.issuehotpermit:
            permit.checklist["hot_permit_id"] = permit_id
            supabase.table("hot_permit").insert(permit.checklist).execute()
        else:
            permit.checklist["cold_permit_id"] = permit_id
            supabase.table("cold_permit").insert(permit.checklist).execute()

        return {"status": "success", "permit_id": permit_id}
    except Exception as e:
        print(f"ERROR DURING PERMIT CREATION: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/view")
def view_permits(username: str, role: str, department: str):
    # Fetching the main permit with its related checklists
    # Note: Use ! to ensure the join works even if one table is empty
    query = supabase.table("issue_permit").select("*, hot_permit(*), cold_permit(*)")
    
    # 1. ADMIN: Global Access
    if role.lower() == "admin":
        response = query.execute()
    
    # 2. PUBLIC ARCHIVE: Only Approved (for non-admins)
    elif department == "All":
        response = query.eq("status", "Approved").execute()
    
    # 3. SUPERVISOR: Department + Personal Permits
    elif role.lower() == "supervisor":
        dept_clean = department.strip()
        # They see permits issued TO or BY their department, or ones they personally requested
        response = query.or_(f"issuedtodeparment.ilike.%{dept_clean}%,issuedbydeparment.ilike.%{dept_clean}%,requestedby.eq.{username}").execute()
        
    # 4. WORKER: Personal Permits Only
    else:
        response = query.eq("requestedby", username).execute()

    # Formatting to ensure the frontend sees a single 'checklist' object
    for item in response.data:
        # Supabase joins can sometimes return a list or a single object depending on the DB config
        hot = item.get("hot_permit")
        cold = item.get("cold_permit")
        
        # Ensure we treat them as lists for consistency
        hot_list = hot if isinstance(hot, list) else ([hot] if hot else [])
        cold_list = cold if isinstance(cold, list) else ([cold] if cold else [])
        
        if hot_list and len(hot_list) > 0:
            item["checklist"] = hot_list[0]
            item["permit_type"] = "HOT"
        elif cold_list and len(cold_list) > 0:
            item["checklist"] = cold_list[0]
            item["permit_type"] = "COLD"
        else:
            item["checklist"] = {}
            item["permit_type"] = "GENERAL"
    
    return response.data
            
@router.delete("/{permit_id}")
def delete_permit(permit_id: str):
    # Clean up checklists first
    supabase.table("hot_permit").delete().eq("hot_permit_id", permit_id).execute()
    supabase.table("cold_permit").delete().eq("cold_permit_id", permit_id).execute()
    # Delete main permit
    supabase.table("issue_permit").delete().eq("permit_issue_id", permit_id).execute()
    return {"status": "success"}


@router.post("/approve")
def approve_permit(req: dict):
    # Flexible ID handling to match frontend 'permit_id'
    permit_id = req.get("permit_id") or req.get("permit_issue_id")
    
    # We only update the column that exists: 'status'
    data = {
        "status": req.get("status")
    }
    
    supabase.table("issue_permit").update(data).eq("permit_issue_id", permit_id).execute()
    return {"status": "success", "message": "Permit status updated"}
