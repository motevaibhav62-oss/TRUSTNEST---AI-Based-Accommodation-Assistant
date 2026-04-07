import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

sample_properties = [
    {
        "id": "prop-1",
        "title": "Modern Downtown Apartment",
        "description": "Stunning 2-bedroom apartment in the heart of downtown. Features include hardwood floors, stainless steel appliances, and floor-to-ceiling windows with city views. Walking distance to restaurants, shops, and public transit.",
        "location": "123 Main Street",
        "city": "San Francisco",
        "price": 3500,
        "property_type": "Apartment",
        "bedrooms": 2,
        "bathrooms": 2,
        "area": 1200,
        "amenities": ["WiFi", "Parking", "Gym", "Pool", "Balcony", "Air Conditioning"],
        "images": [
            "https://images.unsplash.com/photo-1757439402190-99b73ac8e807?w=800",
            "https://images.unsplash.com/photo-1724582586458-a51791349977?w=800",
            "https://images.unsplash.com/photo-1639751787355-bbc3ed1fd639?w=800"
        ],
        "owner_id": "owner-1",
        "owner_name": "John Smith",
        "owner_email": "john@example.com",
        "owner_phone": "+1 (555) 123-4567",
        "available": True,
        "created_at": "2024-01-15T10:00:00Z"
    },
    {
        "id": "prop-2",
        "title": "Cozy Studio Near University",
        "description": "Perfect for students or young professionals. This studio apartment is just minutes from the university campus and features a modern kitchen, spacious closet, and high-speed internet included.",
        "location": "456 College Ave",
        "city": "Berkeley",
        "price": 1800,
        "property_type": "Studio",
        "bedrooms": 1,
        "bathrooms": 1,
        "area": 600,
        "amenities": ["WiFi", "Laundry", "Pet Friendly"],
        "images": [
            "https://images.unsplash.com/photo-1724582586458-a51791349977?w=800",
            "https://images.unsplash.com/photo-1757439402190-99b73ac8e807?w=800"
        ],
        "owner_id": "owner-2",
        "owner_name": "Sarah Johnson",
        "owner_email": "sarah@example.com",
        "owner_phone": "+1 (555) 234-5678",
        "available": True,
        "created_at": "2024-01-16T10:00:00Z"
    },
    {
        "id": "prop-3",
        "title": "Luxury 3-Bedroom Penthouse",
        "description": "Experience luxury living in this stunning penthouse with panoramic city views. Features include a chef's kitchen, spa-like bathrooms, private terrace, and smart home automation throughout.",
        "location": "789 Sky Tower",
        "city": "San Francisco",
        "price": 6500,
        "property_type": "Condo",
        "bedrooms": 3,
        "bathrooms": 3,
        "area": 2400,
        "amenities": ["WiFi", "Parking", "Gym", "Pool", "Concierge", "Rooftop Terrace", "Smart Home"],
        "images": [
            "https://images.unsplash.com/photo-1639751787355-bbc3ed1fd639?w=800",
            "https://images.unsplash.com/photo-1757439402190-99b73ac8e807?w=800",
            "https://images.unsplash.com/photo-1724582586458-a51791349977?w=800"
        ],
        "owner_id": "owner-3",
        "owner_name": "Michael Chen",
        "owner_email": "michael@example.com",
        "owner_phone": "+1 (555) 345-6789",
        "available": True,
        "created_at": "2024-01-17T10:00:00Z"
    },
    {
        "id": "prop-4",
        "title": "Charming Victorian House",
        "description": "Beautiful 4-bedroom Victorian home with original details and modern updates. Large backyard, updated kitchen and bathrooms, and close to parks and schools. Perfect for families.",
        "location": "321 Oak Street",
        "city": "Oakland",
        "price": 4200,
        "property_type": "House",
        "bedrooms": 4,
        "bathrooms": 3,
        "area": 2200,
        "amenities": ["Parking", "Garden", "Pet Friendly", "Fireplace", "Hardwood Floors"],
        "images": [
            "https://images.unsplash.com/photo-1758467614578-da764d002b53?w=800",
            "https://images.unsplash.com/photo-1750544520999-82f1318f9f45?w=800"
        ],
        "owner_id": "owner-4",
        "owner_name": "Emily Davis",
        "owner_email": "emily@example.com",
        "owner_phone": "+1 (555) 456-7890",
        "available": True,
        "created_at": "2024-01-18T10:00:00Z"
    },
    {
        "id": "prop-5",
        "title": "Modern Loft in Arts District",
        "description": "Industrial-chic loft in the vibrant arts district. High ceilings, exposed brick, large windows, and an open floor plan. Surrounded by galleries, cafes, and creative spaces.",
        "location": "555 Arts Plaza",
        "city": "San Francisco",
        "price": 3200,
        "property_type": "Apartment",
        "bedrooms": 2,
        "bathrooms": 1,
        "area": 1400,
        "amenities": ["WiFi", "Parking", "Pet Friendly", "High Ceilings", "Exposed Brick"],
        "images": [
            "https://images.unsplash.com/photo-1724582586458-a51791349977?w=800",
            "https://images.unsplash.com/photo-1639751787355-bbc3ed1fd639?w=800"
        ],
        "owner_id": "owner-5",
        "owner_name": "David Martinez",
        "owner_email": "david@example.com",
        "owner_phone": "+1 (555) 567-8901",
        "available": True,
        "created_at": "2024-01-19T10:00:00Z"
    },
    {
        "id": "prop-6",
        "title": "Beachside Condo with Ocean Views",
        "description": "Wake up to ocean views every day in this beautiful 2-bedroom beachside condo. Recently renovated with modern finishes, a spacious balcony, and direct beach access.",
        "location": "888 Beach Boulevard",
        "city": "Santa Cruz",
        "price": 4000,
        "property_type": "Condo",
        "bedrooms": 2,
        "bathrooms": 2,
        "area": 1300,
        "amenities": ["WiFi", "Parking", "Beach Access", "Pool", "Balcony", "Ocean View"],
        "images": [
            "https://images.unsplash.com/photo-1757439402190-99b73ac8e807?w=800",
            "https://images.unsplash.com/photo-1724582586458-a51791349977?w=800"
        ],
        "owner_id": "owner-6",
        "owner_name": "Lisa Anderson",
        "owner_email": "lisa@example.com",
        "owner_phone": "+1 (555) 678-9012",
        "available": True,
        "created_at": "2024-01-20T10:00:00Z"
    }
]

async def seed_database():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    await db.properties.delete_many({})
    print("Cleared existing properties")
    
    await db.properties.insert_many(sample_properties)
    print(f"Inserted {len(sample_properties)} sample properties")
    
    count = await db.properties.count_documents({})
    print(f"Total properties in database: {count}")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
