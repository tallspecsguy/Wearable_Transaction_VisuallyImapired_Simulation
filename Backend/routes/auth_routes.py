from flask import Blueprint, request, jsonify
from Backend.modules.braille_auth import verify_pin

auth_bp = Blueprint("auth_bp", __name__)

@auth_bp.route("/braille", methods=["POST"])
def braille_auth():
    pin = request.json.get("pin")
    print("Pin:", pin)

    if verify_pin(pin):
        return jsonify({"message": "PIN verified successfully", "auth": True})
    else:
        return jsonify({"message": "Authentication failed. Incorrect PIN.", "auth": False})
