from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from passlib.context import CryptContext
from database import get_db_connection

import random
import time
from email_service import send_otp_email

router = APIRouter()
otp_storage = {}

class SendOTP(BaseModel):
    email: str


@router.post("/send-otp")
async def send_otp(data: SendOTP):

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        "SELECT id FROM users WHERE email = %s",
        (data.email,)
    )

    if cursor.fetchone():
        cursor.close()
        db.close()
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    cursor.close()
    db.close()

    otp = str(random.randint(100000, 999999))

    otp_storage[data.email] = {
        "otp": otp,
        "expiry": time.time() + 300
    }

    try:
        await send_otp_email(data.email, otp)
    except Exception:
        otp_storage.pop(data.email, None)
        raise HTTPException(
            status_code=500,
            detail="OTP email sending failed. Check Gmail settings."
        )

    return {"message": "OTP sent successfully"}

@router.post("/forgot-password/send-otp")
async def forgot_password_send_otp(data: SendOTP):

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        "SELECT id FROM users WHERE email = %s",
        (data.email,)
    )

    user = cursor.fetchone()

    cursor.close()
    db.close()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="Email not found"
        )

    otp = str(random.randint(100000, 999999))

    otp_storage[data.email] = {
        "otp": otp,
        "expiry": time.time() + 300,
        "purpose": "forgot_password"
    }

    try:
        await send_otp_email(data.email, otp)
    except Exception:
        otp_storage.pop(data.email, None)
        raise HTTPException(
            status_code=500,
            detail="OTP email sending failed"
        )

    return {"message": "Password reset OTP sent successfully"}

class VerifyOTP(BaseModel):
    email: str
    otp: str


@router.post("/verify-otp")
def verify_otp(data: VerifyOTP):

    saved_otp = otp_storage.get(data.email)

    if not saved_otp:
        raise HTTPException(
            status_code=400,
            detail="Please request OTP again"
        )

    if time.time() > saved_otp["expiry"]:
        otp_storage.pop(data.email, None)
        raise HTTPException(
            status_code=400,
            detail="OTP expired. Please request again"
        )

    if data.otp != saved_otp["otp"]:
        raise HTTPException(
            status_code=400,
            detail="Invalid OTP"
        )

    otp_storage[data.email]["verified"] = True 

    print("OTP VERIFIED:", otp_storage.get(data.email))

    return {"message": "Email verified successfully"}


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class RegisterUser(BaseModel):
    name: str
    email: str
    password: str


@router.post("/register")
def register(user: RegisterUser):

    saved_otp = otp_storage.get(user.email)

    print("REGISTER OTP:", saved_otp)
    print("REGISTER EMAIL:", user.email)
    print("OTP STORAGE KEYS:", list(otp_storage.keys()))

    if (
    not saved_otp
    or not saved_otp.get("verified")
    or saved_otp.get("purpose") == "forgot_password"
    ):
        
        raise HTTPException(
            status_code=400,
            detail="Please verify your email with OTP first"
        )

    if time.time() > saved_otp["expiry"]:
        otp_storage.pop(user.email, None)
        raise HTTPException(
            status_code=400,
            detail="OTP expired. Please request again"
        )

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        "SELECT id FROM users WHERE email = %s",
        (user.email,)
    )

    if cursor.fetchone():
        cursor.close()
        db.close()
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_password = pwd_context.hash(user.password)

    cursor.execute(
        "INSERT INTO users (name, email, password_hash) VALUES (%s, %s, %s)",
        (user.name, user.email, hashed_password)
    )

    db.commit()
    otp_storage.pop(user.email, None)
    cursor.close()
    db.close()

    return {"message": "Registration successful"}




class LoginUser(BaseModel):
    email: str
    password: str


@router.post("/login")
def login(user: LoginUser):

    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM users WHERE email = %s",
        (user.email,)
    )

    saved_user = cursor.fetchone()

    cursor.close()
    db.close()

    if not saved_user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if saved_user["is_blocked"] == 1:
        raise HTTPException(
        status_code=403,
        detail="Your account has been blocked by Admin"
    )

    if not pwd_context.verify(user.password, saved_user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return {
        "message": "Login successful",
        "user": {
            "id": saved_user["id"],
            "name": saved_user["name"],
            "email": saved_user["email"]
        }
    }

@router.get("/users")
def get_users():

    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT id, name, email, created_at,is_blocked FROM users"
    )

    users = cursor.fetchall()

    cursor.close()
    db.close()

    return {
        "users": users
    }

@router.get("/users/{user_id}")
def get_user_profile(user_id: int):

    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT id, name, email, location FROM users WHERE id = %s",
        (user_id,)
    )

    user = cursor.fetchone()

    cursor.close()
    db.close()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return user

class UpdateProfile(BaseModel):
    name: str
    location: str


@router.put("/users/{user_id}")

def update_user_profile(user_id: int, user: UpdateProfile):

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        "UPDATE users SET name = %s, location = %s WHERE id = %s",
        (user.name, user.location, user_id)
    )

    db.commit()

    if cursor.rowcount == 0:
        cursor.close()
        db.close()
        raise HTTPException(status_code=404, detail="User not found")

    cursor.close()
    db.close()

    return {"message": "Profile updated successfully"}

class ChangePassword(BaseModel):
    user_id: int
    old_password: str
    new_password: str


@router.put("/change-password")
def change_password(data: ChangePassword):

    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT password_hash FROM users WHERE id = %s",
        (data.user_id,)
    )

    user = cursor.fetchone()

    if not user:
        cursor.close()
        db.close()
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if not pwd_context.verify(
        data.old_password,
        user["password_hash"]
    ):
        cursor.close()
        db.close()
        raise HTTPException(
            status_code=400,
            detail="Old password is incorrect"
        )

    hashed_password = pwd_context.hash(data.new_password)

    cursor.execute(
        "UPDATE users SET password_hash = %s WHERE id = %s",
        (hashed_password, data.user_id)
    )

    db.commit()
    cursor.close()
    db.close()

    return {"message": "Password changed successfully"}

class BlockUser(BaseModel):
    is_blocked: bool

@router.put("/users/{user_id}/block")
def block_user(user_id: int, data: BlockUser):

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        "UPDATE users SET is_blocked = %s WHERE id = %s",
        (data.is_blocked, user_id)
    )

    if cursor.rowcount == 0:
        cursor.close()
        db.close()
        raise HTTPException(status_code=404, detail="User not found")

    db.commit()
    cursor.close()
    db.close()

    return {"message": "User status updated successfully"}


@router.delete("/users/{user_id}")
def delete_user(user_id: int):

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        "DELETE FROM users WHERE id = %s",
        (user_id,)
    )

    if cursor.rowcount == 0:
        cursor.close()
        db.close()
        return {"message": "User not found"}

    db.commit()

    cursor.close()
    db.close()

    return {"message": "User deleted successfully"}


class ForgotPassword(BaseModel):
    email: str
    new_password: str


@router.put("/forgot-password")
def forgot_password(data: ForgotPassword):

    saved_otp = otp_storage.get(data.email)

    if not saved_otp or not saved_otp.get("verified"):
        raise HTTPException(
            status_code=400,
            detail="Please verify OTP first"
        )

    if time.time() > saved_otp["expiry"]:
        otp_storage.pop(data.email, None)
        raise HTTPException(
            status_code=400,
            detail="OTP expired. Please request again"
        )

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        "SELECT id FROM users WHERE email = %s",
        (data.email,)
    )

    user = cursor.fetchone()

    if not user:
        cursor.close()
        db.close()
        raise HTTPException(
            status_code=404,
            detail="Email not found"
        )

    hashed_password = pwd_context.hash(data.new_password)

    cursor.execute(
        "UPDATE users SET password_hash = %s WHERE email = %s",
        (hashed_password, data.email)
    )

    db.commit()

    otp_storage.pop(data.email, None)

    cursor.close()
    db.close()

    return {"message": "Password updated successfully"}