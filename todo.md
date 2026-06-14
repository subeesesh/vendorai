# VendorAI Startup Checklist & TODO

Follow these steps sequentially to spin up the entire local development environment.

---

## 1. Database Setup (PostgreSQL)
- [.] Install PostgreSQL locally (if not using Docker).
- [.] Connect to your database server and create a database named `vendorai`:
  ```sql
  CREATE DATABASE vendorai;
  ```
- [.] Update the database credentials in `D:\projects\service\vendorai\backend-gateway\src\main/resources/application.properties` (set your username and password on lines 3 & 4):
  ```properties
  spring.datasource.username=your_postgres_username
  spring.datasource.password=your_postgres_password
  ```

---

## 2. Launch the Spring Boot Gateway
- [.] Open a terminal window and navigate to the backend-gateway folder:
  ```bash
  cd D:\projects\service\vendorai\backend-gateway
  ```
- [.] Build and launch the Spring Boot application using the Maven Wrapper:
  ```bash
  # On Windows (PowerShell):
  .\mvnw spring-boot:run
  # On macOS/Linux:
  ./mvnw spring-boot:run
  ```
- [.] Confirm the server runs and binds to port `8080`.

---

## 3. Launch the Python FastAPI AI Service
- [.] Open a second terminal window and navigate to the AI service folder:
  ```bash
  cd D:\projects\service\vendorai\ai-service
  ```
- [.] Create a virtual environment:
  ```bash
  python -m venv venv
  ```
- [.] Activate the virtual environment:
  ```bash
  # On Windows (PowerShell):
  .\venv\Scripts\Activate.ps1
  # On macOS/Linux:
  source venv/bin/activate
  ```
- [.] Install Python dependencies:
  ```bash
  pip install -r requirements.txt
  ```
- [.] Run the FastAPI development server:
  ```bash
  uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
  ```
- [.] Confirm the server is active on `http://127.0.0.1:8001`.

---

## 4. Launch the React Frontend
- [.] Open a third terminal window and navigate to the frontend folder:
  ```bash
  cd D:\projects\service\vendorai\frontend
  ```
- [.] Install npm package dependencies:
  ```bash
  npm install
  ```
- [.] Start the React client development server:
  ```bash
  npm start
  ```
- [.] Your default web browser should open [http://localhost:3000](http://localhost:3000) automatically.

---

## 5. Verification Flow
- [ ] Navigate to [http://localhost:3000](http://localhost:3000).
- [ ] Toggle "Register Agency" at the bottom of the card, enter details, and click "Create Account".
- [ ] Switch back to "Login", input your credentials (phone number and password), and press "Sign In".
- [ ] Verify you can see the business name dashboard, add products to the catalog, and query the assistant playground.
