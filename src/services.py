import requests
from django.conf import settings
from .models import Port, Notification

class MaritimeDataService:
    # UNCTAD provides maritime stats. Replace with actual endpoint if using a specific provider
    UNCTAD_BASE_URL = "https://unctad.org/api/maritime-stats"
    
    # NOAA Weather and Safety APIs
    NOAA_ALERTS_URL = "https://api.weather.gov/alerts/active"

    @staticmethod
    def fetch_port_stats(port_id):
        """Fetches congestion and wait times for a specific port."""
        try:
            # Example call to a maritime data provider using UNCTAD benchmarks
            response = requests.get(f"{MaritimeDataService.UNCTAD_BASE_URL}/{port_id}")
            if response.status_code == 200:
                data = response.json()
                return {
                    'wait_time': data.get('median_turnaround_time', 0),
                    'congestion': data.get('congestion_index', 0.5)
                }
        except Exception as e:
            print(f"Error fetching UNCTAD data: {e}")
        return None

    @staticmethod
    def fetch_noaa_alerts(lat, lon):
        """Fetches active storms or safety alerts for specific coordinates."""
        headers = {'User-Agent': '(yourmaritimeresearchproject.com, contact@email.com)'}
        params = {'point': f"{lat},{lon}"}
        try:
            response = requests.get(MaritimeDataService.NOAA_ALERTS_URL, headers=headers, params=params)
            if response.status_code == 200:
                return response.json().get('features', [])
        except Exception as e:
            print(f"Error fetching NOAA data: {e}")
        return []