from flask import Flask, request, jsonify, send_from_directory
from algorithms import compare_algorithms
import os

# ==========================================
# FLASK APP
# ==========================================

app = Flask(__name__)

# Frontend folder path
FRONTEND_FOLDER = os.path.join(
    os.path.dirname(__file__),
    "..",
    "frontend"
)


# ==========================================
# HOME PAGE
# ==========================================

@app.route("/")
def home():
    return send_from_directory(FRONTEND_FOLDER, "index.html")


# ==========================================
# CSS
# ==========================================

@app.route("/style.css")
def style():
    return send_from_directory(FRONTEND_FOLDER, "style.css")


# ==========================================
# JAVASCRIPT
# ==========================================

@app.route("/script.js")
def script():
    return send_from_directory(FRONTEND_FOLDER, "script.js")


# ==========================================
# SEARCH API
# ==========================================

@app.route("/search", methods=["POST"])
def search():

    print("✅ SEARCH API CALLED")

    try:

        data = request.get_json()

        if data is None:
            return jsonify({
                "success": False,
                "message": "No data received."
            })

        array = data.get("array")
        target = data.get("target")

        if array is None or target is None:
            return jsonify({
                "success": False,
                "message": "Array or Target is missing."
            })

        # Convert values to integers
        array = [int(x) for x in array]
        target = int(target)

        # Check sorted array
        if array != sorted(array):
            return jsonify({
                "success": False,
                "message": "Please enter a sorted array."
            })

        result = compare_algorithms(array, target)

        return jsonify({
            "success": True,
            "result": result
        })

    except ValueError:

        return jsonify({
            "success": False,
            "message": "Only numeric values are allowed."
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        })


# ==========================================
# RUN SERVER
# ==========================================

if __name__ == "__main__":
    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )