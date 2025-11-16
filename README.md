# 🌟 AI HelpDesk – Spring Boot + React + Spring AI + JWT Security  
### 🤖 Smart Ticketing System | 🛡 Secure | ⚡ Fast | 🎨 Beautiful UI

<p align="center">
  <img src="https://img.shields.io/badge/Backend-Spring%20Boot%203-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/Frontend-React%20Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Database-MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/AI-Spring%20AI-EA4335?style=for-the-badge&logo=spring&logoColor=white" />
  <img src="https://img.shields.io/badge/Auth-JWT%20Security-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white"/>
</p>

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com?color=00C2FF&size=25&center=true&vCenter=true&width=900&lines=AI+Powered+Helpdesk+System;Smart+Chat+and+Ticket+Automation;Secure+Spring+Boot+%2B+React+Integration;JWT+Authentication+%26+Role+Based+Access;Fast+Reliable+Scalable+Architecture"/>
</p>

---

## 🚀 Overview

**AI HelpDesk** is an enterprise-grade support & ticket automation system powered by **Spring Boot**, **React**, and **Spring AI**.  
It provides secure authentication, AI chat, smart ticketing, and a clean modern UI — built for real-world use.

---

## ✨ Features

### 🤖 AI Chat System
- Chat with AI in real time  
- Auto ticket suggestions  
- AI-generated summaries  
- Chat history storage  

### 🎫 Ticket Management
- Create, update, delete tickets  
- Auto label + priority detection using AI  
- Assign tickets to agents  
- Track status & category  

### 🔐 Authentication & Security
- JWT authentication  
- Role-based access (Admin, Agent, User)  
- BCrypt password hashing  
- Secure API filtering  
- CORS configured for React  

### ⚛️ Frontend (React + Vite)
- Modern responsive UI  
- Chat interface  
- Ticket dashboard  
- Axios API integration  

### 🛠 Backend (Spring Boot)
- Spring AI chatbot integration  
- JPA + MySQL  
- DTO architecture  
- Global exception handler  
- Clean layered structure  

---

## 🧩 Tech Stack

### **Frontend**
- React 18  
- Vite  
- Axios  
- Tailwind / Custom CSS  
- React Router  

### **Backend**
- Spring Boot 3  
- Spring Security + JWT  
- Spring Data JPA  
- Spring AI  
- Lombok  

### **Database**
- MySQL  

---

## 📂 Project Structure

### Backend
Backend_SB/
├── src/main/java/com/helpdesk
│ ├── config/
│ ├── controller/
│ ├── dto/
│ ├── entity/
│ ├── security/
│ ├── service/
│ ├── repository/
│ └── HelpDeskApplication.java
└── pom.xml

shell
Copy code

### Frontend
Frontend_react/
└── help-desk_frontend-react/
├── src/
│ ├── components/
│ ├── pages/
│ ├── services/
│ └── main.jsx
├── public/
├── index.html
└── package.json

yaml
Copy code

---

## 🏗 How to Run

### 1️⃣ Clone the repo

```bash
git clone https://github.com/souptik23/MajorProject-AI-HelpDesk_SB-Reaact-SpringAi.git
cd MajorProject-AI-HelpDesk_SB-Reaact-SpringAi
🔧 Backend Setup
Install dependencies
bash
Copy code
cd Backend_SB
mvn clean install
MySQL Setup
sql
Copy code
CREATE DATABASE helpdesk_ai;
Edit application.properties:

properties
Copy code
spring.datasource.url=jdbc:mysql://localhost:3306/helpdesk_ai
spring.datasource.username=YOUR_USER
spring.datasource.password=YOUR_PASSWORD

spring.ai.openai.api-key=YOUR_OPENAI_KEY
Run backend
bash
Copy code
mvn spring-boot:run
🎨 Frontend Setup
bash
Copy code
cd Frontend_react/help-desk_frontend-react
npm install
npm run dev
