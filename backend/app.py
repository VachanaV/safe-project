from flask import Flask
from flask_cors import CORS

from routes.health import health_bp
from routes.crime import crime_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(health_bp)
app.register_blueprint(crime_bp)

@app.route("/")
def home():
    return {"message":"SafeRoute Backend Running"}

if __name__ == "__main__":
    app.run(debug=True)