from fastapi import FastAPI

app = FastAPI(
    title="Fitbuddy API",
    description="API foundation for Fitbuddy fitness and nutrition tracking.",
    version="0.1.0",
)


@app.get("/")
def root():
    return {
        "name": "Fitbuddy API",
        "tagline": "Your AI Fitness Companion",
        "status": "scaffold",
        "docs": "/docs",
    }


@app.get("/health")
def health():
    return {"status": "ok"}
