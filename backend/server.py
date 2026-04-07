from fastapi import FastAPI, APIRouter, HTTPException, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime, timezone
import random
from models import (
    User, UserCreate, UserLogin,
    Property, PropertyCreate,
    AIScoreRequest, AIScoreResponse
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Mock AI scoring function
def calculate_ai_scores(property_data: dict) -> dict:
    """Generate mock AI scores based on property data"""
    price = property_data.get('price', 0)
    bedrooms = property_data.get('bedrooms', 1)
    area = property_data.get('area', 0)
    amenities_count = len(property_data.get('amenities', []))
    
    price_per_sqft = price / area if area > 0 else 0
    
    livability_base = min(85, 50 + (amenities_count * 5) + (bedrooms * 5))
    livability_score = round(livability_base + random.uniform(-5, 5), 1)
    
    trust_base = 75 if property_data.get('owner_email') else 50
    trust_score = round(trust_base + random.uniform(-10, 15), 1)
    
    avg_price_per_sqft = 150
    if price_per_sqft < avg_price_per_sqft * 0.8:
        price_fairness = round(85 + random.uniform(-5, 10), 1)
    elif price_per_sqft > avg_price_per_sqft * 1.2:
        price_fairness = round(60 + random.uniform(-10, 10), 1)
    else:
        price_fairness = round(75 + random.uniform(-5, 5), 1)
    
    return {
        'livability_score': min(100, max(0, livability_score)),
        'trust_score': min(100, max(0, trust_score)),
        'price_fairness': min(100, max(0, price_fairness)),
        'reasoning': f"Based on {bedrooms} bedrooms, {area} sqft, and {amenities_count} amenities in {property_data.get('city', 'this area')}."
    }

@api_router.get("/")
async def root():
    return {"message": "TrustNest API is running"}

@api_router.post("/auth/signup", response_model=User)
async def signup(user_data: UserCreate):
    existing_user = await db.users.find_one({"email": user_data.email}, {"_id": 0})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user = User(
        email=user_data.email,
        name=user_data.name,
        role=user_data.role
    )
    
    doc = user.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['password'] = user_data.password
    
    await db.users.insert_one(doc)
    return user

@api_router.post("/auth/login")
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user or user.get('password') != credentials.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    user.pop('password', None)
    return {
        "user": user,
        "token": f"mock_token_{user['id']}"
    }

@api_router.get("/properties", response_model=List[Property])
async def get_properties(
    city: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    property_type: Optional[str] = None,
    bedrooms: Optional[int] = None
):
    query = {"available": True}
    if city:
        query["city"] = {"$regex": city, "$options": "i"}
    if min_price:
        query["price"] = {"$gte": min_price}
    if max_price:
        if "price" in query:
            query["price"]["$lte"] = max_price
        else:
            query["price"] = {"$lte": max_price}
    if property_type:
        query["property_type"] = property_type
    if bedrooms:
        query["bedrooms"] = bedrooms
    
    properties = await db.properties.find(query, {"_id": 0}).to_list(100)
    
    for prop in properties:
        if isinstance(prop.get('created_at'), str):
            prop['created_at'] = datetime.fromisoformat(prop['created_at'])
    
    return properties

@api_router.get("/properties/{property_id}", response_model=Property)
async def get_property(property_id: str):
    prop = await db.properties.find_one({"id": property_id}, {"_id": 0})
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    
    if isinstance(prop.get('created_at'), str):
        prop['created_at'] = datetime.fromisoformat(prop['created_at'])
    
    return prop

@api_router.post("/properties", response_model=Property)
async def create_property(property_data: PropertyCreate, owner_id: str = "mock_owner_id"):
    prop = Property(
        **property_data.model_dump(),
        owner_id=owner_id
    )
    
    doc = prop.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.properties.insert_one(doc)
    return prop

@api_router.post("/predict", response_model=AIScoreResponse)
async def predict_scores(request: AIScoreRequest):
    prop = await db.properties.find_one({"id": request.property_id}, {"_id": 0})
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    
    scores = calculate_ai_scores(prop)
    
    return AIScoreResponse(
        property_id=request.property_id,
        **scores
    )

@api_router.get("/properties/owner/{owner_id}", response_model=List[Property])
async def get_owner_properties(owner_id: str):
    properties = await db.properties.find({"owner_id": owner_id}, {"_id": 0}).to_list(100)
    
    for prop in properties:
        if isinstance(prop.get('created_at'), str):
            prop['created_at'] = datetime.fromisoformat(prop['created_at'])
    
    return properties

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()