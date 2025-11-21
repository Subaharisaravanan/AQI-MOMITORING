from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/get_aqi")
def get_aqi():
    city = request.args.get("city")

    # Dummy values — replace with real API later
    aqi_value = random.randint(20, 300)
    temperature = random.randint(20, 40)   # Celsius
    humidity = random.randint(40, 90)      # % humidity

    return jsonify({
        "city": city,
        "aqi": aqi_value,
        "temperature": temperature,
        "humidity": humidity
    })

if __name__ == "__main__":
    app.run(debug=True)