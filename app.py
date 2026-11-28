import os
import re
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

def extract_video_id(url):
    # This Regex extracts the 11-character ID from any YouTube URL
    pattern = r'(?:v=|\/|be\/)([0-9A-Za-z_-]{11})'
    match = re.search(pattern, url)
    if match:
        return match.group(1)
    return None

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/thumbnails", methods=["POST"])
def get_thumbnails():
    data = request.get_json(silent=True) or {}
    url = (data.get("url") or "").strip()
    
    if not url:
        return jsonify({"error": "Missing URL"}), 400
        
    video_id = extract_video_id(url)
    if not video_id:
        return jsonify({"error": "Invalid YouTube link. Make sure it contains a valid Video ID."}), 400

    # Constructing the URLs exactly as you requested using string formatting
    base_url = "https://img.youtube.com/vi/"
    
    thumbnails = {
        "maxres": f"{base_url}{video_id}/maxresdefault.jpg",
        "sd": f"{base_url}{video_id}/sddefault.jpg",
        "hq": f"{base_url}{video_id}/hqdefault.jpg",
        "mq": f"{base_url}{video_id}/mqdefault.jpg"
    }

    return jsonify({
        "video_id": video_id,
        "thumbnails": thumbnails
    })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)