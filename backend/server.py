from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


class ContactMessage(BaseModel):
    name: str
    email: str
    message: str

@api_router.post("/contact")
async def send_contact_email(data: ContactMessage):
    smtp_user = os.environ.get('SMTP_USER', '')
    smtp_password = os.environ.get('SMTP_PASSWORD', '')
    smtp_host = os.environ.get('SMTP_HOST', 'smtp-mail.outlook.com')
    smtp_port = int(os.environ.get('SMTP_PORT', '587'))
    recipient = os.environ.get('CONTACT_EMAIL', 'sandeepkumarcu@hotmail.com')

    if not smtp_user or not smtp_password:
        logger.info(f"[Contact Form] {data.name} <{data.email}>: {data.message[:120]}")
        return {"success": True, "message": "Message received! I'll get back to you soon."}

    try:
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f"Portfolio Contact: Message from {data.name}"
        msg['From'] = smtp_user
        msg['To'] = recipient
        msg['Reply-To'] = data.email

        text_body = f"Name: {data.name}\nEmail: {data.email}\n\nMessage:\n{data.message}"
        html_body = f"""<html><body style="font-family:Arial,sans-serif;background:#f4f4f4;padding:20px;">
        <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;padding:30px;border-top:4px solid #3b82f6;">
        <h2 style="color:#3b82f6;margin-top:0;">New Portfolio Contact</h2>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Reply-To:</strong> <a href="mailto:{data.email}">{data.email}</a></p>
        <hr style="border:1px solid #eee;margin:16px 0;" />
        <p><strong>Message:</strong></p>
        <p style="color:#555;line-height:1.6;">{data.message}</p>
        </div></body></html>"""

        msg.attach(MIMEText(text_body, 'plain'))
        msg.attach(MIMEText(html_body, 'html'))

        with smtplib.SMTP(smtp_host, smtp_port, timeout=15) as server:
            server.ehlo()
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.sendmail(smtp_user, recipient, msg.as_string())

        return {"success": True, "message": "Message sent successfully!"}
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        return {"success": False, "message": "Failed to send email. Please try again later."}


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()