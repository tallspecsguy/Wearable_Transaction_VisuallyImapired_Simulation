
import random, threading, time
from Backend.modules.tts_engine import speak

def process_payment(amount, method):
    success = random.choice([True, False])
    msg = (
        f"Payment of Rupees {amount} via {method} successful."
        if success
        else f"Payment of Rupees {amount} failed. Try again."
    )

    return {"status": "success" if success else "failed", "message": msg}
