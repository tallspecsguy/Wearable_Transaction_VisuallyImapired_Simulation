from flask import Blueprint, request, jsonify
from Backend.modules.braille_auth import verify_pin
from Backend.modules.tts_engine import speak
import threading
from Backend import create_app

auth_bp = Blueprint("auth_bp", __name__)

@auth_bp.route("/braille", methods=["POST"])
def braille_auth():
    pin = request.json.get("pin")
    print("Pin:", pin)

    def speak_in_context(text):
        speak(text)

    if verify_pin(pin):
        threading.Thread(target=speak_in_context, args=("Pin Verified Successfully",), daemon=True).start()
        return jsonify({"message": "PIN verified", "auth": True})
    else:
        threading.Thread(target=speak_in_context, args=("Authentication failed. Incorrect PIN.",), daemon=True).start()
        return jsonify({"message": "Authentication failed", "auth": False})
