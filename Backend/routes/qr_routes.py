from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
import os
from Backend.modules.qr_handler import read_qr
from Backend.modules.tts_engine import speak
import threading

UPLOAD_FOLDER = 'static/uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
qr_bp = Blueprint("qr_bp", __name__)

@qr_bp.route("/scan", methods=["POST"])
def scan_qr():
    file = request.files.get("image")
    if not file:
        return jsonify({"status": "failed", "message": "No file uploaded"}), 400
    filename = secure_filename(file.filename)
    file_path = os.path.join(UPLOAD_FOLDER, filename)
    file.save(file_path)
    result = read_qr(file_path)

    if result["status"] == "success":
        qr_text = "; ".join(f"{k}={v}" for k,v in result["data"].items())
        threading.Thread(target=speak, args=(f"QR scanned successfully. {qr_text}",)).start()

    return jsonify(result)

@qr_bp.errorhandler(Exception)
def qr_error_handler(e):
    return jsonify({"error": str(e)}), 500
