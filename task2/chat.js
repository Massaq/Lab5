document.addEventListener("DOMContentLoaded", () => {
    const user1Input = document.getElementById("user1-input");
    const user1Send = document.getElementById("user1-send");
    const user2Input = document.getElementById("user2-input");
    const user2Send = document.getElementById("user2-send");
    const messageArea = document.getElementById("message-area");

    function sendMessage(user, inputElement) {
        const text = inputElement.value.trim();

        if (text === "") {
            return;
        }

        const messageElement = document.createElement("div");

        messageElement.classList.add("message");
        messageElement.classList.add(user);

        const userName = (user === 'user1') ? 'USER 1' : 'USER 2';
        messageElement.innerHTML = `<strong>${userName}</strong><p>${text}</p>`;

        messageArea.appendChild(messageElement);
        inputElement.value = "";
        messageArea.scrollTop = messageArea.scrollHeight;
    }

    user1Send.addEventListener("click", () => {
        sendMessage('user1', user1Input);
    });

    user1Input.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            sendMessage('user1', user1Input);
        }
    });

    user2Send.addEventListener("click", () => {
        sendMessage('user2', user2Input);
    });

    user2Input.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            sendMessage('user2', user2Input);
        }
    });
});