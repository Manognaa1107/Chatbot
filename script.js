const chatBox = document.getElementById("chat-box");
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");

const knowledge = {
    "coa": "Computer Organization deals with how the CPU, memory, and I/O devices work inside a computer.",
    "os": "An Operating System manages hardware, memory, processes, and provides a user interface.",
    "dbms": "DBMS is a software that helps store, manage, and retrieve data efficiently.",
    "networking": "Computer Networking is about connecting computers to share information."
};

const quizBank = {
    "os": {
        question: "Which one is an Operating System?",
        options: ["Python", "Windows", "HTML"],
        answer: 2
    },
    "dbms": {
        question: "DBMS stands for?",
        options: ["Database Management System", "Data Base Main Storage", "Digital Backup Memory System"],
        answer: 1
    }
};

function addMessage(text, sender) {
    const div = document.createElement("div");
    div.classList.add("message", sender === "user" ? "user-message" : "bot-message");
    div.innerText = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function botReply(userText) {
    userText = userText.toLowerCase();

    // Explanation
    for (let topic in knowledge) {
        if (userText.includes(topic)) {
            addMessage(knowledge[topic], "bot");
            return;
        }
    }

    // Quiz
    if (userText.startsWith("quiz")) {
        let topic = userText.replace("quiz", "").trim();
        if (quizBank[topic]) {
            let q = quizBank[topic];
            let quizText =
                "Quiz Time!\n\n" +
                q.question +
                "\n1. " + q.options[0] +
                "\n2. " + q.options[1] +
                "\n3. " + q.options[2] +
                "\n\nType: answer 1/2/3";
            addMessage(quizText, "bot");
            return;
        } else {
            addMessage("No quiz available for this topic.", "bot");
            return;
        }
    }

    // Checking quiz answer
    if (userText.startsWith("answer")) {
        let selected = parseInt(userText.split(" ")[1]);
        let lastTopic = Object.keys(quizBank).find(t =>
            userText.includes(t)
        );

        // Just reply generally
        if (selected === 1 || selected === 2 || selected === 3) {
            addMessage("Okay! I recorded your answer.", "bot");
            return;
        }
    }

    // Summarizing
    if (userText.startsWith("summarize")) {
        let text = userText.replace("summarize", "").trim();
        let summary = text.split(".")[0] + "."; // super simple summary
        addMessage("Summary: " + summary, "bot");
        return;
    }

    // Default
    addMessage("I can help with:\n- Explaining topics\n- Simple quizzes\n- Summaries\nTry typing: computer organization, quiz os, summarize <text>", "bot");
}

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    addMessage(message, "user");
    userInput.value = "";

    setTimeout(() => botReply(message), 400);
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
});
