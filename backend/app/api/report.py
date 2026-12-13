import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.db import get_db
from app.database.models import ScanHistory

router = APIRouter()


@router.get("/history")
def get_history(db: Session = Depends(get_db)):
    scans = db.query(ScanHistory).order_by(ScanHistory.created_at.desc()).all()
    return [
        {
            "id": s.id,
            "filename": s.filename,
            "app_name": s.app_name,
            "package_name": s.package_name,
            "risk_score": s.risk_score,
            "risk_level": s.risk_level,
            "result": s.result,
            "created_at": s.created_at.isoformat() if s.created_at else None,
        }
        for s in scans
    ]


@router.get("/report/{scan_id}")
def get_report(scan_id: int, db: Session = Depends(get_db)):
    scan = db.query(ScanHistory).filter(ScanHistory.id == scan_id).first()
    if not scan:
        raise HTTPException(status_code=404, detail="Scan report not found.")

    details = {}
    if scan.details_json:
        try:
            details = json.loads(scan.details_json)
        except json.JSONDecodeError:
            details = {}

    return {
        "id": scan.id,
        "filename": scan.filename,
        "app_name": scan.app_name,
        "package_name": scan.package_name,
        "risk_score": scan.risk_score,
        "risk_level": scan.risk_level,
        "result": scan.result,
        "created_at": scan.created_at.isoformat() if scan.created_at else None,
        "details": details,
    }
