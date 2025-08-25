from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import challenge, webhook

app = FastAPI()


# Define allowed origins (frontend domains, APIs, etc.)
origins = [
    "http://localhost:5173",   
    "http://127.0.0.1:5173"
]

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          
    allow_credentials=True,         
    allow_methods=["*"],            
    allow_headers=["*"],            
)


app.include_router(challenge.router, prefix="/api")
app.include_router(webhook.router, prefix="/webhooks")