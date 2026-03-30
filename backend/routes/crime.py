from flask import Blueprint, jsonify
from services.crime_service import load_crime_data

crime_bp = Blueprint("crime",__name__)

@crime_bp.route("/crime-data",methods=["GET"])
def crime_data():

    data = load_crime_data()

    return jsonify(data)