# 💬 ChatFlow – Real-Time Private Chat Application

## 🚀 Overview

ChatFlow is a full-stack real-time chat application that enables users to communicate instantly using WebSocket-based communication. The application is inspired by modern messaging platforms like WhatsApp and implements private one-to-one messaging using deterministic room-based architecture.

This project demonstrates core concepts of real-time systems, client-server communication, and dynamic UI design.

---

## ✨ Features

### 🔹 Real-Time Messaging

* Instant message delivery using Socket.IO
* Bidirectional communication between client and server

### 🔹 Private 1-to-1 Chat

* Users communicate in isolated chat rooms
* Messages are only visible to intended participants

### 🔹 Deterministic Room System

* Unique room generated using both usernames
* Ensures consistent and secure communication channel

### 🔹 WhatsApp-Inspired UI

* Left sidebar with user list
* Right panel for chat messages
* Message alignment (sent vs received)

### 🔹 User Session Persistence

* User identity stored using localStorage
* Active chat restored after page refresh

### 🔹 Keyboard-Based Messaging

* Press **Enter** to send messages
* Smooth user experience similar to modern chat apps

### 🔹 Responsive & Interactive UI

* Styled message bubbles
* Hover effects and transitions
* Auto-scroll chat window

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3 (Flexbox, Animations)
* JavaScript (DOM Manipulation)

### Backend

* Node.js
* Express.js

### Real-Time Communication

* Socket.IO (WebSockets)

---

## 🧠 System Architecture

### Client-Side

* Handles UI rendering and user interactions
* Sends and receives messages via Socket.IO
* Maintains user session using localStorage

### Server-Side

* Manages socket connections
* Handles room joining and message broadcasting
* Ensures messages are delivered only within specific rooms

---

## 🔄 How It Works

1. User enters a username (stored in localStorage)

2. User selects another user from sidebar

3. A unique room is generated using both usernames:

   Example:

   ```
   getRoom("aadi", "aaditi") → "aadi_aaditi"
   ```

4. Both users join the same room

5. Messages are sent to that specific room only

6. Only those two users receive messages

---

## 📂 Project Structure

```
chatflow-app/
├── server.js              # Backend server
├── package.json           # Dependencies
└── public/
    ├── index.html         # Main UI
    ├── style.css          # Styling
    └── script.js          # Frontend logic
```

---

## ▶️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/chatflow-app.git
cd chatflow-app
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run Server

```bash
node server.js
```

### 4️⃣ Open in Browser

```
http://localhost:5000
```

---

## 🧪 Testing the Application

1. Open two browser windows
2. Enter different usernames:

   * Browser 1 → `aadi`
   * Browser 2 → `aaditi`
3. Select each other from sidebar
4. Start chatting in real-time

---

## ⚠️ Current Limitations

* No database (messages are not stored permanently)
* No authentication system
* No group chat support (currently 1-to-1 only)

---

## 🚀 Future Enhancements

* 🗄️ Database integration (MongoDB)
* 👥 Dynamic user system
* 🟢 Online/offline status indicator
* ✔✔ Message delivery & read receipts
* ⌨️ Typing indicator
* 🔐 Authentication (JWT)
* 📱 Mobile responsive UI
* 💬 Group chat support

---

## 🧑‍💻 Author

**Aditya Purohit**

---

## 💡 Key Learning Outcomes

* Real-time communication using WebSockets
* Room-based message isolation
* Frontend-backend integration
* State management using localStorage
* UI/UX design inspired by modern applications

---

## 📌 Conclusion

ChatFlow demonstrates how real-time applications are built using modern web technologies. It highlights the importance of efficient communication protocols, user experience design, and scalable architecture in building production-level systems.

---

⭐ If you found this project useful, feel free to star the repository!
