import json
import os
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session

from app.agents.orchestrator import SafeShieldOrchestrator
from app.database.db import get_db
from app.database.models import ScanHistory

router = APIRouter()

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

orchestrator = SafeShieldOrchestrator()


def _save_scan(db: Session, filename: str, analysis: dict) -> ScanHistory:
    apk_info = analysis["apk"]
    risk_info = analysis["risk"]

    record = ScanHistory(
        filename=filename,
        app_name=apk_info.get("app_name", filename),
        package_name=apk_info.get("package_name", "com.unknown.app"),
        risk_score=risk_info.get("risk", 0.0),
        risk_level=risk_info.get("level", "LOW"),
        result=risk_info.get("verdict", "LOW"),
        details_json=json.dumps(analysis),
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


@router.post("/upload")
async def upload_apk(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename or not file.filename.lower().endswith(".apk"):
        raise HTTPException(status_code=400, detail="Only .apk files are supported.")

    safe_filename = os.path.basename(file.filename)
    filepath = os.path.join(UPLOAD_FOLDER, safe_filename)

    with open(filepath, "wb") as f:
        f.write(await file.read())

    analysis = orchestrator.analyze(filepath)
    record = _save_scan(db, safe_filename, analysis)

    return {
        "id": record.id,
        "filename": safe_filename,
        "status": "Analyzed Successfully",
        "risk_score": record.risk_score,
        "risk_level": record.risk_level,
        "result": record.result,
        "analysis": analysis,
    }


@router.post("/scan-sample/{sample_name}")
def scan_sample(sample_name: str, db: Session = Depends(get_db)):
    allowed = {"growww.apk", "phonepay.apk", "groww.apk", "phonepe.apk"}
    safe_name = os.path.basename(sample_name).lower()
    if safe_name not in allowed:
        raise HTTPException(status_code=404, detail="Sample APK not found.")

    analysis = orchestrator.analyze(safe_name)
    record = _save_scan(db, safe_name, analysis)

    return {
        "id": record.id,
        "filename": safe_name,
        "status": "Sample Analyzed Successfully",
        "risk_score": record.risk_score,
        "risk_level": record.risk_level,
        "result": record.result,
        "analysis": analysis,
    }