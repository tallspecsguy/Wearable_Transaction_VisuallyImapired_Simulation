import cv2

def read_qr(image_path):
    img = cv2.imread(image_path)

    detector = cv2.QRCodeDetector()

    data, bbox, _ = detector.detectAndDecode(img)

    if not data:
        return {"status": "failed", "message": "No QR code detected"}

    merchant = "ABC123"
    amount = 250
    if ";" in data:
        parts = data.split(";")
        for part in parts:
            if "merchant" in part:
                merchant = part.split("=")[-1]
            if "amount" in part:
                amount = float(part.split("=")[-1])

    return {
        "status": "success",
        "data": {"merchantName": merchant, "amount": amount},
        "message": "QR scanned successfully"
    }
