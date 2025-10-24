# from flask import Flask
# from flask_cors import CORS
# from routes.qr_routes import qr_bp
# from routes.auth_routes import auth_bp
# from routes.payment_routes import pay_bp

# app = Flask(__name__)
# CORS(app)  # Enable CORS for all routes

# # Register blueprints
# app.register_blueprint(qr_bp, url_prefix="/api/qr")
# app.register_blueprint(auth_bp, url_prefix="/api/auth")
# app.register_blueprint(pay_bp, url_prefix="/api/payment")

# # Global error handler for JSON errors
# @app.errorhandler(Exception)
# def handle_error(e):
#     return {'error': str(e)}, 500

# if __name__ == "__main__":
#     app.run(debug=True)

from Backend import create_app

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)
