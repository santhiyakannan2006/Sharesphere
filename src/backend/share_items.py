from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from database import get_db_connection

router = APIRouter()


class ShareItem(BaseModel):
    itemName: str
    category: Optional[str] = None
    condition: Optional[str] = None
    availability: Optional[str] = None
    description: Optional[str] = None
    location: Optional[str] = None
    image: Optional[str] = None
    user_id: Optional[int] = None


# POST - Add Share Item
@router.post("/share-items")
def add_share_item(item: ShareItem):
    db = get_db_connection()
    cursor = db.cursor()

    try:
        cursor.execute(
            """
            INSERT INTO shared_items
            (user_id, itemName, category, item_condition,
             availability, description, location, image)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (
                item.user_id,
                item.itemName,
                item.category,
                item.condition,
                item.availability,
                item.description,
                item.location,
                item.image
            )
        )

        db.commit()

        return {
            "message": "Item shared successfully",
            "id": cursor.lastrowid
        }

    finally:
        cursor.close()
        db.close()


# GET - View Share Items
@router.get("/share-items")
def get_share_items():
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM shared_items ORDER BY id DESC"
        )
        return cursor.fetchall()

    finally:
        cursor.close()
        db.close()


@router.get("/share-items/user/{user_id}")
def get_user_share_items(user_id: int):
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM shared_items WHERE user_id = %s ORDER BY id DESC",
            (user_id,)
        )
        return cursor.fetchall()

    finally:
        cursor.close()
        db.close()


# DELETE - Delete Share Item
@router.delete("/share-items/{item_id}")
def delete_share_item(item_id: int):
    db = get_db_connection()
    cursor = db.cursor()

    try:
        cursor.execute(
            "DELETE FROM shared_items WHERE id = %s",
            (item_id,)
        )

        if cursor.rowcount == 0:
            raise HTTPException(
                status_code=404,
                detail="Item not found"
            )

        db.commit()

        return {"message": "Item deleted successfully"}

    finally:
        cursor.close()
        db.close()