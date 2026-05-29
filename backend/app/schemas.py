from pydantic import BaseModel
from typing import Optional, Dict, Any
from datetime import date

class PermitBase(BaseModel):
    permit_issue_no: Optional[str] = None
    issuedbydeparment: Optional[str] = None # No 't'
    issuedbyarea: Optional[str] = None
    issuedtodeparment: Optional[str] = None # No 't'
    issuedtoarea: Optional[str] = None
    permitissuedate: Optional[date] = None
    permitshift: Optional[str] = None
    locationofwork: Optional[str] = None
    jobdescription: Optional[str] = None
    
    # Flags (Matching your exact spelling)
    isgastestrequired: bool = False
    ispermittoberecievedbyindividual: bool = False # 'ie' spelling
    withsapnotification: bool = False
    withsappmonotification: bool = False # double 'p'
    withsappmsuborder: bool = False     # double 'p'
    withuoutsapnotification: bool = False # 'uout' spelling
    reasonforwithoutsapnotification: Optional[str] = None
    withworkordernumber: bool = False
    withoutworkordernumber: bool = False
    reasonforwithoutworkordernumber: Optional[str] = None
    ispermitreceived: bool = False # New column!
    
    # Workflow
    requestedby: Optional[str] = None
    status: str = "Pending"
    supervisor_remarks: Optional[str] = None

class LoginRequest(BaseModel):
    username: str
    password: str

class HotPermitCreate(PermitBase):
    issuehotpermit: bool = True
    issuecoldpermit: bool = False
    checklist: Dict[str, Any]

class ColdPermitCreate(PermitBase):
    issuehotpermit: bool = False
    issuecoldpermit: bool = True
    checklist: Dict[str, Any]

class ApproveRequest(BaseModel):
    permit_issue_id: str
    supervisor_username: str
    status: str
    supervisor_remarks: Optional[str] = None
