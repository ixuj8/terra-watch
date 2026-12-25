from ingest.earthquakes import to_row

FEATURE = {
    "id": "us7000u8d1",
    "properties": {
        "mag": 4.8,
        "place": "2 km S of Yamato, Japan",
        "time": 1798153223005,
        "updated": 1798158372633,
        "url": "https://example.com",
        "net": "us",
    },
    "geometry": {"coordinates": [139.4503, 35.4465, 106.938]},
}

def test_to_row_reads_coordinates_in_the_right_order():
    row = to_row(FEATURE)
    assert row["latitude"] == 35.4465
    assert row["longitude"] == 139.4503
    assert row["depth_km"] == 106.938
