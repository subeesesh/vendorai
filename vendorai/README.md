# VendorAI - Multilingual virtual business assistant for local vendors

VendorAI is a SaaS platform serving small businesses and local shops across India (Groceries, Restaurants, Salons, Salons) with 24/7 multilingual conversational customer service (Tamil, Hindi, English). It answers inquiries, manages bookings, catalogs services/products, and tracks analytics.

---

## 1. Directory Structure

```
vendorai/
├── backend-gateway/           # Spring Boot Gateway API (Java 21)
├── ai-service/                # Python FastAPI AI RAG Engine (Python 3.12)
├── frontend/                  # React Client Application
├── docker-compose.yml
├── nginx.conf
└── README.md
```

---

## 2. Setting Up & Running Local Modules

### Prerequisites
- Java JDK 21
- Python 3.12+
- Node.js 18+
- PostgreSQL database instance

### Running the Spring Boot Gateway

1. Navigate to the backend directory:
   ```bash
   cd backend-gateway
   ```

2. Run the application (using maven wrapper):
   ```bash
   ./mvnw spring-boot:run
   ```
   The REST gateway will start on port `8080`.

---

### Running the Python FastAPI AI Service

1. Navigate to the AI service directory:
   ```bash
   cd ai-service
   ```

2. Activate virtualenv and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # venv\Scripts\activate on Windows
   pip install -r requirements.txt
   ```

3. Start the FastAPI engine:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8001
   ```
   The service will launch on port `8001`.

---

### Running the React Frontend Client

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install modules and start dev server:
   ```bash
   npm install
   npm start
   ```
   Access the web dashboard on [http://localhost:3000](http://localhost:3000).

---

## 3. Running with Docker Compose

To run the complete production-ready stack:
```bash
docker-compose up -d --build
```
This launches Postgres databases, Redis caching queues, Java microservices, and Nginx route gateways locally in a self-contained namespace.
