import random
from Backend.modules.tts_engine import speak
import threading

def process_payment(amount, method):
    success = random.choice([True, False])
    if success:
        msg = f"Payment of ₹{amount} via {method} successful."
    else:
        msg = f"Payment of ₹{amount} failed. Try again."

    def speak_in_context(text):
        speak(text)
        
    threading.Thread(target=speak_in_context, args=(msg,), daemon=True).start()

    return {"status": "success" if success else "failed", "message": msg}
