import numpy as np

def verify_gesture(user_gesture, template):
    diff = np.linalg.norm(np.array(user_gesture) - np.array(template))
    return diff < 0.5
