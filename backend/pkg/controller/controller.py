from flask import request, jsonify
import json

from pkg.services import services

def GenerateShape():
    if request.method == 'OPTIONS':
        return '', 200
    
    data = request.get_json()
    if not data or "user_query" not in data:
        return jsonify({"error": "Missing 'user query' field"}), 400

    llm_response = services.CallGeminiGenerate(data["user_query"])

    try:
        spec = json.loads(llm_response), 200
    except Exception:
        return jsonify({"error": "Invalid JSON from model", "raw": llm_response}), 500

    return jsonify(spec), 200