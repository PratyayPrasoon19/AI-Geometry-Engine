import os
from dotenv import load_dotenv
load_dotenv()

gemini_api = os.environ["GEMINI_API"]
port = os.environ["PORT"]