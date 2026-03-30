import pandas as pd
from config import CRIME_DATASET

def load_crime_data():

    data = pd.read_csv(CRIME_DATASET)

    heatmap_points = []

    for _,row in data.iterrows():

        heatmap_points.append([
            row["latitude"],
            row["longitude"],
            row["severity"]
        ])

    return heatmap_points