
// TalentTrail Dashboard JavaScript

// Sample event data
const events = [
    {
        icon: "💻",
        name: "National Coding Hackathon",
        category: "Hackathon",
        date: "15 January 2027",
        location: "Bengaluru",
        status: "Registration Open"
    },
    {
        icon: "🤝",
        name: "Community Volunteering",
        category: "Volunteering",
        date: "20 January 2027",
        location: "Online",
        status: "Registration Open"
    },
    {
        icon: "⚙️",
        name: "AI Innovation Workshop",
        category: "Workshop",
        date: "25 January 2027",
        location: "Online",
        status: "Registration Open"
    },
    {
        icon: "🎮",
        name: "Inter-College Gaming Event",
        category: "Games",
        date: "30 January 2027",
        location: "Bengaluru",
        status: "Registration Open"
    }
];

// Sample scholarship data
const scholarships = [
    {
        name: "National Scholarship Programme",
        description: "For eligible college students",
        amount: "₹20,000"
    },
    {
        name: "Merit-Based Education Scholarship",
        description: "For students with academic merit",
        amount: "₹15,000"
    },
    {
        name: "Private Education Support",
        description: "Financial support for higher education",
        amount: "₹25,000"
    }
];

// Display events
const eventList = document.getElementById("eventList");

eventList.innerHTML = events.map(event => `
    <div class="event-item">
        <div class="event-icon">${event.icon}</div>
        <div>
            <h3>${event.name}</h3>
            <p>${event.category} · ${event.date}</p>
            <p>📍 ${event.location}</p>
            <span class="event-tag">${event.status}</span>
        </div>
    </div>
`).join("");

// Display scholarships
const scholarshipList = document.getElementById("scholarshipList");

scholarshipList.innerHTML = scholarships.map(scholarship => `
    <div class="scholarship-item">
        <div>
            <strong>${scholarship.name}</strong>
            <small>${scholarship.description}</small>
        </div>
        <span>${scholarship.amount}</span>
    </div>
`).join("");

// Dashboard statistics
document.getElementById("eventCount").textContent =
    localStorage.getItem("registeredEvents") || 0;

document.getElementById("applicationCount").textContent =
    localStorage.getItem("totalApplications") || 0;

document.getElementById("scholarshipCount").textContent =
    localStorage.getItem("savedScholarships") || 0;

// Profile completion demo value
document.getElementById("profilePercent").textContent =
    localStorage.getItem("profileCompletion") || "75%";
