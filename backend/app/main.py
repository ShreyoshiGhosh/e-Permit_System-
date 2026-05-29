from fastapi import FastAPI
from .routers import auth, permits, admin
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(title="E-Permit System API")
# ... (after app = FastAPI)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# We 'include' the routers we built. 
# This is like plugging in different modules to a central hub.
app.include_router(auth.router)
app.include_router(permits.router)
app.include_router(admin.router)

@app.get("/")
def home():
    return {"message": "The E-Permit Engine is Running!"}
