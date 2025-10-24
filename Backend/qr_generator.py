import qrcode

data = "merchant=AllMart;amount=425"
img = qrcode.make(data)
img.save("sample_qr.png")
