const socket = io();

let currentUser = localStorage.getItem("username");

if (!currentUser) {
    currentUser = prompt("Enter your name (aadi, aaditi)");
    currentUser = currentUser.toLowerCase().trim();
    localStorage.setItem("username", currentUser);
}

let currentRoom = null;
let selectedUser = localStorage.getItem("selectedUser") || null;

function getRoom(user1, user2) {
    return [user1.trim().toLowerCase(), user2.trim().toLowerCase()]
        .sort()
        .join("_");
}

const messagesDiv = document.getElementById("messages");

function addMessage(msg, isOwn = false) {
    const div = document.createElement("div");
    div.classList.add("message");
    div.classList.add(isOwn ? "sent" : "received");

    div.innerHTML = `<strong>${msg.user}</strong><br>${msg.text}`;

    messagesDiv.appendChild(div);
}

// Receive
socket.on("receiveMessage", (msg) => {
    addMessage(msg, msg.user === currentUser);
});

// Send
function sendMessage() {
    const text = document.getElementById("messageInput").value;

    if (!currentRoom) {
        alert("Select a chat first");
        return;
    }

    socket.emit("sendMessage", {
        user: currentUser,
        text,
        room: currentRoom
    });

    document.getElementById("messageInput").value = "";
}

// Enter key
document.getElementById("messageInput")
.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

// Sidebar click
document.querySelectorAll(".chat-item").forEach(item => {
    item.addEventListener("click", () => {

        const selectedUser = item.innerText.trim().toLowerCase();

        if (selectedUser === currentUser) return;

        localStorage.setItem("selectedUser", selectedUser);

        currentRoom = getRoom(currentUser, selectedUser);

        messagesDiv.innerHTML = "";

        socket.emit("joinRoom", currentRoom);
    });
});

// Restore
if (currentUser && selectedUser) {
    currentRoom = getRoom(currentUser, selectedUser);
    socket.emit("joinRoom", currentRoom);
}
document.getElementById("userDisplay").innerText = currentUser;