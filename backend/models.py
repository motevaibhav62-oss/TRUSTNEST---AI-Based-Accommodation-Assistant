from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
from datetime import datetime, timezone
import uuid

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    name: str
    role: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str
    role: str = "user"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Property(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    location: str
    city: str
    price: float
    property_type: str
    bedrooms: int
    bathrooms: int
    area: float
    amenities: List[str]
    images: List[str]
    owner_id: str
    owner_name: str
    owner_email: str
    owner_phone: str
    available: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class PropertyCreate(BaseModel):
    title: str
    description: str
    location: str
    city: str
    price: float
    property_type: str
    bedrooms: int
    bathrooms: int
    area: float
    amenities: List[str]
    images: List[str]
    owner_name: str
    owner_email: str
    owner_phone: str

class AIScoreRequest(BaseModel):
    property_id: str

class AIScoreResponse(BaseModel):
    property_id: str
    livability_score: float
    trust_score: float
    price_fairness: float
    reasoning: str