from flask import Blueprint, request, jsonify
from Backend.modules.payment_processor import process_payment
from Backend.modules.logger import log_transaction

pay_bp = Blueprint("pay_bp", __name__)

@pay_bp.route("/process", methods=["POST"])
def process_payment_route():
    data = request.json
    result = process_payment(data["amount"], data["method"])
    log_transaction({
        "merchant": data.get("merchant", ""),
        "amount": data["amount"],
        "method": data["method"],
        "status": result["status"]
    })
    return jsonify(result)
