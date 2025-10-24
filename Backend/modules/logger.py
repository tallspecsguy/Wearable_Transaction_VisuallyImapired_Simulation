import json, datetime, os
from Backend.config import LOG_FILE

def log_transaction(entry):
    entry["timestamp"] = datetime.datetime.now().isoformat()
    os.makedirs(os.path.dirname(LOG_FILE), exist_ok=True)
    with open(LOG_FILE, "a+") as f:
        f.write(json.dumps(entry) + "\n")
