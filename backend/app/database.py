import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from sqlalchemy.exc import OperationalError

# Postgres URL structure: postgresql://user:password@host:port/database_name
DATABASE_URL = os.getenv(
    "DATABASE_URL", 
    "postgresql://postgres:nexuspassword@localhost:5432/nexusdb"
)

# Attempt connection to Postgres, fallback to SQLite on failure
try:
    engine = create_engine(
        DATABASE_URL,
        pool_size=10,
        max_overflow=20,
        pool_pre_ping=True
    )
    # Test the connection immediately
    with engine.connect() as conn:
        pass
    print("[DATABASE] Connected to PostgreSQL successfully.")
except (OperationalError, Exception) as e:
    print(f"[DATABASE] PostgreSQL connection failed: {e}. Falling back to SQLite.")
    SQLITE_URL = "sqlite:///./nexusdb.db"
    engine = create_engine(
        SQLITE_URL,
        connect_args={"check_same_thread": False}
    )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
      yield db
    finally:
      db.close()

