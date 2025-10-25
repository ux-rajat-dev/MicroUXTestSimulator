import requests

url = "http://127.0.0.1:5000/check-contrast"
data = {"background": "#ffffff", "text": "#000000"}
response = requests.post(url, json=data)
print(response.json())
