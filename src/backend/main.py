from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173",
                   "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "ShareSphere Backend Connected Successfully"}


from database import get_db_connection

@app.get("/test-db")
def test_db():
    try:
        db = get_db_connection()
        db.close()
        return {"message": "MySQL Connected Successfully!"}
    except Exception as e:
        return {"error": str(e)}


from auth import router as auth_router
app.include_router(auth_router)

from share_items import router as share_items_router
app.include_router(share_items_router)

from request_items import router as request_items_router
app.include_router(request_items_router)

from community import router as community_router
app.include_router(community_router)