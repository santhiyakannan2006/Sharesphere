from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from database import get_db_connection

router = APIRouter()


class RequestItem(BaseModel):
    itemName: str
    category: Optional[str] = None
    description: Optional[str] = None
    location: Optional[str] = None
    urgency: Optional[str] = None
    reason: Optional[str] = None
    user_id: Optional[int] = None


@router.post("/request-items")
def add_request_item(item: RequestItem):
    db = get_db_connection()
    cursor = db.cursor()

    try:
        cursor.execute(
            """
            INSERT INTO requested_items
            (user_id, itemName, category, description, location, urgency, reason)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            (
                item.user_id,
                item.itemName,
                item.category,
                item.description,
                item.location,
                item.urgency,
                item.reason
            )
        )

        db.commit()

        return {
            "message": "Request added successfully",
            "id": cursor.lastrowid
        }

    finally:
        cursor.close()
        db.close()


@router.get("/request-items")
def get_request_items():
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM requested_items ORDER BY id DESC"
        )
        return cursor.fetchall()

    finally:
        cursor.close()
        db.close()


@router.get("/request-items/user/{user_id}")
def get_user_requests(user_id: int):
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM requested_items WHERE user_id = %s ORDER BY id DESC",
            (user_id,)
        )
        return cursor.fetchall()

    finally:
        cursor.close()
        db.close()

@router.delete("/request-items/{request_id}")
def delete_request_item(request_id: int):
    db = get_db_connection()
    cursor = db.cursor()

    try:
        cursor.execute(
            "DELETE FROM requested_items WHERE id = %s",
            (request_id,)
        )

        db.commit()

        if cursor.rowcount == 0:
            raise HTTPException(
                status_code=404,
                detail="Request not found"
            )

        return {"message": "Request deleted successfully"}

    finally:
        cursor.close()
        db.close()