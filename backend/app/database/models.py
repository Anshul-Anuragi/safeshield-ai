from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from datetime import datetime

from app.database.db import Base


class ScanHistory(Base):

    __tablename__ = "scan_history"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, nullable=True)
    app_name = Column(String)
    package_name = Column(String)
    risk_score = Column(Float)
    risk_level = Column(String, default="LOW")
    result = Column(String)
    details_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)