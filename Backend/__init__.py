from flask import Flask
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Import blueprints here to avoid circular imports
    from Backend.routes.auth_routes import auth_bp
    from Backend.routes.qr_routes import qr_bp
    from Backend.routes.payment_routes import pay_bp

    # Register blueprints
    app.register_blueprint(qr_bp, url_prefix="/api/qr")
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(pay_bp, url_prefix="/api/payment")

    # Global error handler for JSON errors
    @app.errorhandler(Exception)
    def handle_error(e):
        return {'error': str(e)}, 500

    return app
