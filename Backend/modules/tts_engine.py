import pyttsx3
import threading

tts = pyttsx3.init()
tts_lock = threading.Lock() 

def speak(text):
    print(f"[Voice]: {text}")
    with tts_lock:
        tts.say(text)
        tts.runAndWait()
