
const events = [
    {
        id: 1,
        name: "National Coding Hackathon",
        category: "Hackathon",
        icon: "💻",
        banner: "banner-purple",
        description: "Build innovative solutions and compete with talented developers.",
        date: "15 January 2027",
        location: "Bengaluru",
        fee: "Free",
        deadline: "10 January 2027"
    },
    {
        id: 2,
        name: "AI Innovation Workshop",
        category: "Workshop",
        icon: "🤖",
        banner: "banner-blue",
        description: "Learn about artificial intelligence and its real-world applications.",
        date: "25 January 2027",
        location: "Online",
        fee: "Free",
        deadline: "20 January 2027"
    },
    {
        id: 3,
        name: "Community Volunteering",
        category: "Volunteering",
        icon: "🤝",
        banner: "banner-green",
        description: "Participate in community service and make a positive impact.",
        date: "20 January 2027",
        location: "Bengaluru",
        fee: "Free",
        deadline: "17 January 2027"
    },
    {
        id: 4,
        name: "Inter-College Gaming Event",
        category: "Games",
        icon: "🎮",
        banner: "banner-orange",
        description: "Connect with students through exciting gaming competitions.",
        date: "30 January 2027",
        location: "Bengaluru",
        fee: "₹100",
        deadline: "25 January 2027"
    },
    {
        id: 5,
        name: "Web Development Bootcamp",
        category: "Workshop",
        icon: "🌐",
        banner: "banner-purple",
        description: "Improve your frontend development skills with practical activities.",
        date: "5 February 2027",
        location: "Online",
        fee: "Free",
        deadline: "1 February 2027"
    },
    {
        id: 6,
        name: "Green Campus Initiative",
        category: "Volunteering",
        icon: "🌱",
        banner: "banner-green",
        description: "Join students working towards a cleaner and greener campus.",
        date: "10 February 2027",
        location: "Bengaluru",
        fee: "Free",
        deadline: "7 February 2027"
    }
];

let selectedCategory = "All";

const container = document.getElementById("eventsContainer");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

function displayEvents() {
    const searchText = searchInput.value.toLowerCase();

    let filteredEvents = events.filter(event => {
        const matchesCategory =
            selectedCategory === "All" ||
            event.category === selectedCategory;

        const matchesSearch =
            event.name.toLowerCase().includes(searchText) ||
            event.category.toLowerCase().includes(searchText) ||
            event.location.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    const sortValue = document.getElementById("sortSelect").value;

    if (sortValue === "name") {
        filteredEvents.sort((a, b) => a.name.localeCompare(b.name));
    }

    resultCount.textContent =
        `${filteredEvents.length} opportunities found`;

    noResults.hidden = filteredEvents.length !== 0;

    container.innerHTML = filteredEvents.map(event => `
        <div class="event-card">
            <div class="event-banner ${event.banner}">
                ${event.icon}
            </div>

            <div class="event-content">
                <div class="event-top">
                    <span class="category">${event.category}</span>
                    <span class="open-status">● Open</span>
                </div>

                <h3>${event.name}</h3>
                <p class="event-description">${event.description}</p>

                <div class="event-info">
                    <p>📅 ${event.date}</p>
                    <p>📍 ${event.location}</p>
                    <p>⏰ Deadline: ${event.deadline}</p>
                </div>

                <div class="event-footer">
                    <strong>${event.fee}</strong>
                    <button class="details-btn"
                        onclick="viewEvent(${event.id})">
                        View Details →
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// Category filters
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");
        selectedCategory = button.dataset.category;
        displayEvents();
    });
});

// Search
function searchEvents() {
    displayEvents();
}

searchInput.addEventListener("input", displayEvents);

// Sorting
document.getElementById("sortSelect")
    .addEventListener("change", displayEvents);

// Event details
function viewEvent(id) {
    const selectedEvent = events.find(event => event.id === id);

    localStorage.setItem(
        "selectedEvent",
        JSON.stringify(selectedEvent)
    );

    alert(
        "You selected: " + selectedEvent.name +
        "\n\nWe will create the Event Details page next."
    );
}

// Initial display
displayEvents();
