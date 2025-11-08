from flask import Flask, request, jsonify
import requests
import base64

app = Flask(__name__)
API_KEY = "AIzaSyAhz0VDHtuLf8S_aS9_9qjSNPiemm03y_E"


@app.route('/api/tts', methods=['POST'])
def text_to_speech():
    data = request.json
    text = data.get('text', '')

    if not text:
        return jsonify({"error": "No text provided"}), 400

    url = f"https://texttospeech.googleapis.com/v1/text:synthesize?key={API_KEY}"
    payload = {
        "input": {"text": text},
        "voice": {"languageCode": "th-TH", "name": "th-TH-Standard-A"},
        "audioConfig": {"audioEncoding": "MP3"}
    }

    try:
        response = requests.post(url, json=payload)
        response.raise_for_status()
        result = response.json()

        audio_content = result.get('audioContent', '')
        if audio_content:
            audio_base64 = base64.b64decode(audio_content).hex()
            return jsonify({"audio": f"data:audio/mp3;base64,{audio_base64}"})
        else:
            return jsonify({"error": "No audio content returned"}), 500

    except Exception as e:
        return jsonify({"error": f"API request failed: {str(e)}"}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)