# AlumniConnect

A comprehensive alumni networking and mentorship platform designed to bridge the gap between students and alumni by providing a centralized ecosystem for communication, mentorship, networking, and institutional engagement.

---

## 📌 Problem Statement

Many institutions lack a dedicated platform that enables effective communication and collaboration between students and alumni. Existing solutions primarily focus on alumni directories and basic networking while lacking mentorship, real-time communication, and institutional engagement.

AlumniConnect addresses this challenge by providing a unified platform for students, alumni, faculty, and administrators.

---

## 🚀 Features

### 👥 User Management
- Student Registration & Login
- Alumni Registration & Verification
- Role-Based Authentication
- Profile Management
- Secure JWT Authentication

### 🤝 Alumni Engagement
- Alumni Directory
- Mentorship Support
- Networking System
- Friend Requests

### 💬 Communication
- Real-Time Messaging
- Notifications
- Chat System using Socket.IO

### 🎓 Academic & Career Support
- Job Opportunities
- Resource Sharing
- Career Guidance
- Mentorship Programs

### 📅 Event Management
- Event Creation
- Event Participation
- Event Notifications

### 🏆 Achievements
- Student Achievements
- Alumni Achievements
- Institutional Showcase

### 📊 Analytics
- User Statistics
- Registration Analytics
- Platform Usage Insights

### 🤖 AI Assistant
- AI-powered institutional assistant
- Context-aware responses
- Mistral AI integration

---

## 🛠 Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT Authentication

### Real-Time Communication
- Socket.IO

### Cloud Services
- Cloudinary

### AI Integration
- Mistral AI API

---

## 🏗 System Architecture

Frontend (React)
↓
REST APIs (Express.js)
↓
Backend Services (Node.js)
↓
MongoDB Database
↓
External Services:
- Socket.IO
- Cloudinary
- Mistral AI

---

## 📂 Project Structure

```bash
AlumniConnect/
│
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── services/
│
├── server/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── controllers/
│   └── config/
│
└── README.md
```

## ⚙ Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/AlumniConnect.git

cd AlumniConnect
```

### Install Backend Dependencies

```bash
cd server
npm install
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=your_secret_key

MISTRAL_API_KEY=your_mistral_api_key

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret
```

---

## ▶ Running the Application

### Backend

```bash
cd server
npm start
```

### Frontend

```bash
cd client
npm start
```

Application URLs:

```text
Frontend: http://localhost:3000

Backend: http://localhost:5000
```

---

## 👥 User Roles

### Student
- Connect with alumni
- Seek mentorship
- Access resources
- Participate in events

### Alumni
- Mentor students
- Share opportunities
- Post jobs
- Engage with the institution

### Administrator
- Manage users
- Approve requests
- Moderate content

### Head Admin
- Analytics dashboard
- User management
- System monitoring

---

## 📈 Future Scope

- AI-based mentor recommendation
- Mobile application development
- Advanced event management
- Career prediction analytics
- Cloud scalability
- Recommendation systems

---

## 🌟 Key Contributions

- Developed a full-stack alumni engagement platform using the MERN stack.
- Implemented role-based authentication and authorization.
- Integrated real-time communication using Socket.IO.
- Built AI-powered institutional assistant using Mistral AI.
- Developed analytics dashboards and administrative modules.
- Successfully deployed and tested the platform.

---

## 📚 References

1. Modular Alumni Management System
2. MERN-Based Alumni Management System
3. Alumni Tracer System
4. Career Development through Alumni Engagement Platforms
5. Alumni Portal with Data Security
6. Alumni Recommendation Systems

---

## 📄 License

This project is developed for academic and educational purposes.
