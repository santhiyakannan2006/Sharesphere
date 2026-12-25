from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from database import get_db_connection

router = APIRouter()


class Announcement(BaseModel):
    title: str
    message: str


# ADD ANNOUNCEMENT
@router.post("/community-announcements")
def add_announcement(data: Announcement):
    db = get_db_connection()
    cursor = db.cursor()

    try:
        cursor.execute(
            "INSERT INTO community_announcements (title, message) VALUES (%s, %s)",
            (data.title, data.message)
        )
        db.commit()

        return {
            "message": "Announcement published successfully",
            "id": cursor.lastrowid
        }
    finally:
        cursor.close()
        db.close()


# GET ANNOUNCEMENTS
@router.get("/community-announcements")
def get_announcements():
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM community_announcements ORDER BY id DESC"
        )
        return cursor.fetchall()
    finally:
        cursor.close()
        db.close()


# DELETE ANNOUNCEMENT
@router.delete("/community-announcements/{announcement_id}")
def delete_announcement(announcement_id: int):
    db = get_db_connection()
    cursor = db.cursor()

    try:
        cursor.execute(
            "DELETE FROM community_announcements WHERE id = %s",
            (announcement_id,)
        )
        db.commit()

        if cursor.rowcount == 0:
            raise HTTPException(
                status_code=404,
                detail="Announcement not found"
            )

        return {"message": "Announcement deleted successfully"}
    finally:
        cursor.close()
        db.close()