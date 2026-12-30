from fastapi import FastAPI, APIRouter, Response
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
import json
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

app = FastAPI()
api_router = APIRouter(prefix="/api")

@api_router.get("/")
async def root() -> dict[str, str]:
    return {"message": "Hello World"}

@api_router.get("/reviews")
def get_google_reviews(response: Response):
    response.headers["Cache-Control"] = "public, s-maxage=3600, stale-while-revalidate=86400"
    api_key = os.environ.get("GOOGLE_PLACES_API_KEY")
    place_id = os.environ.get("GOOGLE_PLACE_ID")

    if not api_key or not place_id:
        return {"rating": 5.0, "total": 78, "reviews": []}

    url = (
        f"https://maps.googleapis.com/maps/api/place/details/json"
        f"?place_id={place_id}"
        f"&fields=rating,user_ratings_total,reviews"
        f"&language=pt-BR"
        f"&reviews_sort=most_relevant"
        f"&key={api_key}"
    )

    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=5) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            if data.get("status") == "OK":
                result = data.get("result", {})
                raw_reviews = result.get("reviews") or []
                reviews = []
                for item in raw_reviews:
                    text = (item.get("text") or "").strip()
                    rating = item.get("rating") or 0
                    author = (item.get("author_name") or "").strip()
                    if rating >= 5 and len(text) >= 20 and author:
                        reviews.append({
                            "author": author,
                            "rating": int(rating),
                            "text": text,
                            "relativeTime": (item.get("relative_time_description") or "").strip(),
                        })
                return {
                    "rating": result.get("rating", 5.0),
                    "total": result.get("user_ratings_total", 78),
                    "reviews": reviews[:5],
                }
    except Exception as exc:
        logging.error(f"Erro ao consultar Google Places: {exc}")

    return {"rating": 5.0, "total": 78, "reviews": []}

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

app.include_router(api_router)
