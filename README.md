🌦️ Weather API Integration in Salesforce
Using Named Credentials & External Credentials (No Auth Header)

This project demonstrates how to integrate Salesforce with a third-party Weather API using Named Credentials and External Credentials.
We use WeatherAPI.com to fetch real-time weather information and display it in Salesforce (Apex + LWC).

🚀 Overview

Salesforce provides a secure and simplified way to call external APIs using Named Credentials. This project showcases:

Creating External Credentials

Creating Named Credentials (using API Key directly)

Calling WeatherAPI.com from Apex

Displaying weather details using a Lightning Web Component (LWC)

This approach keeps API keys secure, avoids hardcoding, and follows best practices for API integration.

📌 Architecture

External Credentials → Defines access for the API

Named Credentials → Stores endpoint + API Key

Apex Callout → Uses Named Credentials to fetch weather

LWC UI → Displays weather (temperature, conditions, humidity, etc.)

🧩 Step-by-Step Setup
1️⃣ Create an External Credential

Setup → Named Credentials → External Credentials → New

Label: Weather API Credentials

Name: WeatherAPICredentials

Authentication Protocol: No Authentication

Create a Principal

Principal Name: WeatherAPIKeyPrincipal

Parameter for API key

Label: key

Name: key

Value: (Not needed here because we will store API key inside Named Credentials)

This step only defines the principal. API key will be added inside Named Credentials.

2️⃣ Create a Named Credential (No Authentication + API Key directly used)

Setup → Named Credentials → New

Label: WeatherAPI

Name: WeatherAPI

URL: https://api.weatherapi.com/v1

Identity Type: Named Principal

Authentication: No Authentication

Allow Formulas in Header: Checked

API Key Parameter (Query param method):

Under Custom Parameters
Add:

Parameter Name	Value	Location
key	YOUR_API_KEY_FROM_WEATHERAPI	Query

👉 Using query parameters removes the need for custom headers.
👉 No authentication is required.

Save the Named Credential.

3️⃣ Give User Access to External Credential Principal

Setup → Permission Sets / Profiles → Select Your Profile

Click Enabled External Credential Principal Access

Click Edit

Move your principal:
WeatherAPICredentials - WeatherAPIKeyPrincipal

Save

Now your user has permission to use the Named Credential.
start coding with the js, meta.xml and apex class files.
<img width="1352" height="591" alt="Screenshot (941)" src="https://github.com/user-attachments/assets/078fdddd-c755-4c6f-8fc8-1283165bc4f2" />
