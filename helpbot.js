
// TalentTrail - AI Helpbot

const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const clearChatBtn = document.getElementById("clearChatBtn");

// Welcome message

const welcomeMessage = `
    <p>Hello! 👋 Welcome to TalentTrail.</p>
    <p>
        I'm your student assistant. I can help you understand
        scholarships, events, applications and required documents.
    </p>
    <p>What would you like to know today?</p>
`;

// Knowledge base for common questions

const botResponses = [
    {
        keywords: ["scholarship", "financial aid", "education loan"],
        response: `
            <p>🎓 <b>Scholarships and Financial Support</b></p>
            <p>You can explore different scholarship opportunities on TalentTrail.</p>
            <p>Before applying, check these details:</p>
            <p>1. Educational qualification</p>
            <p>2. Family income requirements</p>
            <p>3. Academic marks or CGPA</p>
            <p>4. Application deadline</p>
            <p>Visit the Scholarships page to explore opportunities.</p>
        `
    },
    {
        keywords: ["event", "hackathon", "workshop", "volunteer"],
        response: `
            <p>💻 <b>Events and Opportunities</b></p>
            <p>You can discover hackathons, workshops, volunteering
            activities and student events through TalentTrail.</p>
            <p>Open the Events page and use the search and category
            filters to find suitable opportunities.</p>
            <p>Always check the registration deadline, fee and eligibility.</p>
        `
    },
    {
        keywords: ["register", "registration", "join", "participate"],
        response: `
            <p>📝 <b>How to Register for an Event</b></p>
            <p>1. Open the Events page.</p>
            <p>2. Search for an event.</p>
            <p>3. Open the event details.</p>
            <p>4. Check the eligibility and deadline.</p>
            <p>5. Follow the registration instructions.</p>
            <p>You can track your registration in My Applications.</p>
        `
    },
    {
        keywords: ["document", "documents", "certificate", "resume", "marks card"],
        response: `
            <p>📁 <b>Important Student Documents</b></p>
            <p>You may need the following documents:</p>
            <p>• Resume</p>
            <p>• Academic marks cards</p>
            <p>• Identity proof</p>
            <p>• Income certificate, if required</p>
            <p>• Achievement certificates</p>
            <p>Upload and organize your files in the My Documents page.</p>
            <p>Requirements may differ for each opportunity.</p>
        `
    },
    {
        keywords: ["profile", "improve profile", "skills"],
        response: `
            <p>👤 <b>Improve Your Student Profile</b></p>
            <p>A complete student profile helps you present your abilities.</p>
            <p>Include:</p>
            <p>1. Education details</p>
            <p>2. Department and year</p>
            <p>3. Technical and soft skills</p>
            <p>4. Projects and achievements</p>
            <p>5. Areas of interest</p>
            <p>Keep your information accurate and updated.</p>
        `
    },
    {
        keywords: ["application", "status", "pending", "approved", "rejected"],
        response: `
            <p>📋 <b>Track Your Applications</b></p>
            <p>Open the My Applications page to view your application records.</p>
            <p>Common statuses include:</p>
            <p>🟠 Pending – Waiting for a decision.</p>
            <p>🟢 Approved – Accepted or confirmed.</p>
            <p>🔴 Rejected – Not selected.</p>
            <p>Check the official application portal for final updates.</p>
        `
    },
    {
        keywords: ["calendar", "deadline", "date", "schedule"],
        response: `
            <p>📅 <b>Manage Your Important Dates</b></p>
            <p>Use the Calendar page to keep track of events,
            registrations and important deadlines.</p>
            <p>Check the calendar regularly so that you do not miss
            important opportunities.</p>
        `
    },
    {
        keywords: ["career", "job", "internship", "future"],
        response: `
            <p>🚀 <b>Career Guidance</b></p>
            <p>Start building your career with these activities:</p>
            <p>1. Learn programming and technical skills.</p>
            <p>2. Participate in hackathons.</p>
            <p>3. Build projects.</p>
            <p>4. Attend workshops.</p>
            <p>5. Create a good resume.</p>
            <p>6. Explore internships and career opportunities.</p>
        `
    },
    {
        keywords: ["hello", "hi", "hey", "hii"],
        response: `
            <p>Hello! 👋</p>
            <p>Welcome to TalentTrail. How can I help you today?</p>
            <p>You can ask me about scholarships, events,
            applications, documents or career guidance.</p>
        `
    },
    {
        keywords: ["thank", "thanks"],
        response: `
            <p>You're welcome! 😊</p>
            <p>I'm happy to help. Keep exploring and achieving
            your goals with TalentTrail!</p>
        `
    }
];

// Add a message to chat

function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.className = sender === "user"
        ? "message user-message"
        : "message bot-message";

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = sender === "user" ? "👤" : "🤖";

    const content = document.createElement("div");
    content.className = "message-content";

    // Bot responses are authored HTML; user messages use textContent.
    if (sender === "bot") {
        content.innerHTML = message;
    } else {
        content.textContent = message;
    }

    messageDiv.append(avatar, content);

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Find an appropriate response

function getBotResponse(question) {

    const lowerQuestion = question.toLowerCase();

    for (const item of botResponses) {

        const found = item.keywords.some(keyword =>
            lowerQuestion.includes(keyword)
        );

        if (found) {
            return item.response;
        }
    }

    return `
        <p>🤖 Thank you for your question!</p>
        <p>I'm currently able to help with these topics:</p>
        <p>• Scholarships and eligibility</p>
        <p>• Events and hackathons</p>
        <p>• Student documents</p>
        <p>• Application tracking</p>
        <p>• Career guidance</p>
        <p>Please try asking about one of these topics.</p>
    `;
}

// Show typing indicator

function showTypingIndicator() {

    const typing = document.createElement("div");

    typing.className = "typing";
    typing.id = "typingIndicator";
    typing.textContent = "🤖 Assistant is typing...";

    chatMessages.appendChild(typing);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send message

function sendMessage() {

    const question = userInput.value.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user");

    userInput.value = "";
    sendBtn.disabled = true;

    showTypingIndicator();

    const response = getBotResponse(question);

    setTimeout(() => {

        const typing = document.getElementById("typingIndicator");

        if (typing) {
            typing.remove();
        }

        addMessage(response, "bot");

        sendBtn.disabled = false;
        userInput.focus();

    }, 700);
}

// Send button

sendBtn.addEventListener("click", sendMessage);

// Enter key

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

// Suggested question buttons

document.querySelectorAll(".suggestion-btn, .topic-card")
    .forEach(button => {

        button.addEventListener("click", function() {

            userInput.value = this.dataset.question;

            sendMessage();

        });

    });

// Clear chat

clearChatBtn.addEventListener("click", function() {

    chatMessages.innerHTML = "";

    addMessage(welcomeMessage, "bot");

});

// Initial setup

userInput.focus();
