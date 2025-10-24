from Backend.config import DEFAULT_PIN

BRAILLE_MAP = {
    "100000": "1", "110000": "2", "100100": "3", "100110": "4", "100010": "5",
    "110100": "6", "110110": "7", "110010": "8", "010100": "9", "010110": "0"
}

def verify_pin(entered_pin, stored_pin=DEFAULT_PIN):
    return entered_pin == stored_pin
