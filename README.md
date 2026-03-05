# Docker Reverse Proxy Setup (Nginx + Node.js + MySQL)

## 📌 Project Overview

This project demonstrates a **production-style Docker architecture** using:

* **Nginx Reverse Proxy**
* **Node.js Backend Application**
* **MySQL Database**
* **Docker Compose for orchestration**

The system shows how multiple services communicate inside a **Docker network** while exposing only the reverse proxy to users.

---

# 🏗 Architecture

```
User (Browser)
      │
      ▼
Nginx Reverse Proxy
      │
      ▼
Node.js Application
      │
      ▼
MySQL Database
```

### Flow

1. User sends request to **Nginx**
2. Nginx forwards request to **Node.js app**
3. Node app interacts with **MySQL database**
4. Response is sent back through Nginx to the user

---

# ⚙ Technologies Used

* Docker
* Docker Compose
* Nginx
* Node.js
* Express.js
* MySQL
* Git & GitHub

---

# 📁 Project Structure

```
reverse-proxy-setup-docker
│
├── app
│   ├── server.js
│   └── package.json
│
├── nginx.conf
├── Dockerfile
├── docker-compose.yml
└── README.md
```

| File               | Description                     |
| ------------------ | ------------------------------- |
| server.js          | Node.js backend server          |
| package.json       | Node dependencies               |
| Dockerfile         | Builds the Node container image |
| nginx.conf         | Reverse proxy configuration     |
| docker-compose.yml | Defines multi-container setup   |

---

# 🚀 Running the Project

## 1️⃣ Clone the Repository

```
git clone https://github.com/YOUR_USERNAME/reverse-proxy-setup-docker.git
cd reverse-proxy-setup-docker
```

---

## 2️⃣ Start the Containers

```
docker compose up -d --build
```

Docker Compose will:

* Build the Node.js application image
* Pull the MySQL image
* Pull the Nginx image
* Create a Docker network
* Start all containers

---

## 3️⃣ Verify Containers

```
docker ps
```

Expected running containers:

```
nginx
app
db
```

---

## 4️⃣ Access the Application

Open your browser:

```
http://localhost
```

You should see the response from the Node.js application served through **Nginx Reverse Proxy**.

---

# 🔍 Container Communication

Docker Compose automatically creates a network where services communicate using **service names**.

Example:

```
Node App → MySQL
host: db
port: 3306
```

Example database connection string:

```
mysql://root:root@db:3306/testdb
```

---

# 🔧 Reverse Proxy Configuration

Nginx forwards incoming requests to the Node.js application.

Example configuration:

```
location / {
    proxy_pass http://app:3000;
}
```

Meaning:

```
User request → Nginx → Node.js container
```

---

# 📦 Environment Variables

Defined inside `docker-compose.yml`

```
MYSQL_ROOT_PASSWORD=root
MYSQL_DATABASE=testdb
```

These automatically configure the MySQL container.

---

# 🛑 Stopping the Application

To stop all containers:

```
docker compose down
```

---

# 📚 What This Project Demonstrates

This project demonstrates several **important DevOps concepts**:

* Reverse proxy architecture
* Multi-container applications
* Docker networking
* Service-to-service communication
* Container orchestration using Docker Compose

---

# 🔮 Possible Improvements

Future enhancements could include:

* Nginx load balancing
* Persistent Docker volumes for MySQL
* Health checks
* CI/CD pipeline with Jenkins
* Deployment to AWS EC2
* Monitoring using Prometheus & Grafana

---

# 👨‍💻 Author

Chaitanya
Linux • Docker • DevOps Learning Journey

---

⭐ If you found this project useful, consider giving it a **star on GitHub**.

