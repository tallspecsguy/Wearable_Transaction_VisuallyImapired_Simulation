import cv2

def read_qr(image_path):
    # Load the image
    img = cv2.imread(image_path)

    # Initialize OpenCV QR Code detector
    detector = cv2.QRCodeDetector()

    # Detect and decode
    data, bbox, _ = detector.detectAndDecode(img)

    if not data:
        return {"status": "failed", "message": "No QR code detected"}

    # You can format the QR data for your simulation
    # For example: "merchant=ABC123;amount=250"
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
        "data": {"merchant_id": merchant, "amount": amount},
        "message": "QR scanned successfully"
    }
