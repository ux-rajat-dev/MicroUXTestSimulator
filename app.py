from flask import Flask, request, jsonify
from flask_cors import CORS
import os  # needed for Render PORT

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests

# Convert HEX to RGB
def hex_to_rgb(hex_color):
    hex_color = hex_color.lstrip("#")
    r = int(hex_color[0:2], 16)
    g = int(hex_color[2:4], 16)
    b = int(hex_color[4:6], 16)
    return r, g, b

# Calculate relative luminance
def luminance(r, g, b):
    a = []
    for v in [r, g, b]:
        v = v / 255
        if v <= 0.03928:
            a.append(v / 12.92)
        else:
            a.append(((v + 0.055) / 1.055) ** 2.4)
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]

# Calculate contrast ratio
def contrast_ratio(hex1, hex2):
    L1 = luminance(*hex_to_rgb(hex1))
    L2 = luminance(*hex_to_rgb(hex2))
    lighter = max(L1, L2)
    darker = min(L1, L2)
    ratio = (lighter + 0.05) / (darker + 0.05)
    return round(ratio, 2)

@app.route("/check-contrast", methods=["POST"])
def check_contrast():
    data = request.get_json()
    bg_color = data.get("background")
    text_color = data.get("text")

    if not bg_color or not text_color:
        return jsonify({"error": "Both background and text colors are required"}), 400

    ratio = contrast_ratio(bg_color, text_color)
    result = {
        "contrast_ratio": ratio,
        "AA_pass": ratio >= 4.5,
        "AAA_pass": ratio >= 7
    }
    return jsonify(result)

# Home route for testing
@app.route("/")
def home():
    return "Contrast Checker API is running!"

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))  # Use Render PORT if available
    app.run(host="0.0.0.0", port=port, debug=True)
