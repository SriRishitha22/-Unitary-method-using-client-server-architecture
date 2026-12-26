UNITARY METHOD USING CLIENT-SERVER ARCHITECTURE
================================================

TECHNOLOGIES
- Client interface: HTML, CSS and JavaScript
- Server: Python Flask
- Communication: HTTP requests and JSON
- Database: SQLite

FORMULA
Price per unit = Total Price / Total Quantity

PROJECT FILES
UnitaryMethod_Project/
  app.py
  requirements.txt
  README.txt
  templates/
    index.html
  static/
    style.css
    script.js

RUN IN VS CODE (WINDOWS)
1. Extract this ZIP file.
2. Open VS Code.
3. Select File > Open Folder and choose UnitaryMethod_Project.
4. Open Terminal > New Terminal.
5. Install dependencies:
      python -m pip install -r requirements.txt
6. Start the server:
      python app.py
7. Open this address in Chrome:
      http://127.0.0.1:5000

RUN IN ANTIGRAVITY
1. Open Antigravity.
2. Choose Open Folder.
3. Select the same extracted UnitaryMethod_Project folder.
4. Open its terminal.
5. Run:
      python -m pip install -r requirements.txt
      python app.py
6. Open http://127.0.0.1:5000 in your browser.

HOW TO TEST
- Total quantity: 5
- Total price: 50
- Expected price per unit: Rs. 10.00

DATABASE
The SQLite database file unitary.db is created automatically
when the server starts. The calculations table stores:
- id: primary key
- quantity: total quantity
- total_price: total price
- unit_price: calculated unit price
- created_at: calculation timestamp

IMPORTANT
- Start the Flask server before opening the website.
- Keep the terminal running while using the website.
- Stop the server with Ctrl+C.
- Do not open index.html directly; access it through the Flask URL.
