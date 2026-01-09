from flask import Flask
from config import config
from flask_cors import CORS

from pkg.controller import controller
app = Flask(__name__)
CORS(app)

app.add_url_rule('/generate-shape', view_func=controller.GenerateShape, methods=['POST', 'OPTIONS'])

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=config.port,
        debug=True
    )
