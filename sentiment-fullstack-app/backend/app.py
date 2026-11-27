import os
from datetime import datetime, timezone
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from dotenv import load_dotenv
from transformers import pipeline

load_dotenv()

app = Flask(__name__)
CORS(app, origins=[os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")])

# 1. Connect to MongoDB
client = MongoClient(os.getenv("MONGO_URI", "mongodb://localhost:27017"))
db = client[os.getenv("DB_NAME", "sentiment_db")]
predictions_col = db["predictions"]

# 2. Load Pretrained Transformer Model
print("Loading sentiment analysis model...")
sentiment_model = pipeline("sentiment-analysis")
print("Model loaded successfully!")


@app.route("/", methods=["GET"])
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "message": "Sentiment Analysis API is running"
    })


@app.route("/predict", methods=["POST"])
@app.route("/api/sentiment", methods=["POST"])
def predict():
    data = request.get_json(silent=True)
    if data is None:
        return jsonify({"error": "Invalid JSON request"}), 400

    text = data.get("text", "")
    if not isinstance(text, str) or not text.strip():
        return jsonify({"error": "Text is required"}), 400

    clean_text = text.strip()
    result = sentiment_model(clean_text)[0]
    label = result["label"]
    confidence = round(float(result["score"]), 4)

    # Save record to MongoDB
    record = {
        "text": clean_text,
        "sentiment": label,
        "confidence": confidence,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    predictions_col.insert_one(record.copy())

    return jsonify({
        "text": clean_text,
        "sentiment": label,
        "confidence": confidence
    })


@app.route("/api/predictions", methods=["GET"])
def get_predictions():
    items = list(predictions_col.find({}, {"_id": 0}).sort("created_at", -1).limit(20))
    return jsonify(items)


@app.route("/api/stats", methods=["GET"])
def get_stats():
    total = predictions_col.count_documents({})
    positive_count = predictions_col.count_documents({"sentiment": "POSITIVE"})
    negative_count = predictions_col.count_documents({"sentiment": "NEGATIVE"})

    return jsonify({
        "total": total,
        "labels": ["POSITIVE", "NEGATIVE"],
        "counts": [positive_count, negative_count]
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
