import google.generativeai as genai
from config import config
api_key = config.gemini_api
genai.configure(api_key=api_key)

systemPrompt = """
You are a geometry to JSON compiler.
Take user description of shapes and return a JSON drawing spec.

Format:

{
  "canvas": {"width": 400, "height": 400},
  "shapes": [
    {
      "type": "triangle",
      "points": [
        {"x": number, "y": number},
        {"x": number, "y": number},
        {"x": number, "y": number}
      ]
    },
    {
      "type": "circle",
      "center": {"x": number, "y": number},
      "radius": number
    }
  ]
}

Return ONLY valid JSON. No explanation.
"""

def CallGeminiGenerate(user_query: str, temperature: float = 0.0) -> str:
    """
    Calls Google Generative API (Gemini) and returns plain text result.
    Using google.generativeai client.
    """
    context=f"{systemPrompt}\nUser request: {user_query}"
    llm = genai.GenerativeModel("gemini-2.5-flash")
    
    response = llm.generate_content(
        context,
        generation_config={
            "temperature": temperature,
        }
    )
    print(response)
    try:
      text = response.text.strip()
      text = text.replace("```json", "").replace("```", "")
      return text
    except Exception:
      return f"[NO TEXT RETURNED — finish_reason]"
