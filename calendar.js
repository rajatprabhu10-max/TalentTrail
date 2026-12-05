
const calendarDays = document.getElementById("calendarDays");
const monthYear = document.getElementById("monthYear");
const selectedDateText = document.getElementById("selectedDate");
const activityList = document.getElementById("activityList");
const upcomingList = document.getElementById("upcomingList");

const today = new Date();

let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

let selectedDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
);

// Sample activities for demonstration
const activities = [
    {
        title: "National Coding Hackathon",
        date: "2027-01-15",
        type: "Event",
        description: "Hackathon registration and participation",
        location: "Bengaluru"
    },
    {
        title: "AI Innovation Workshop",
        date: "2027-01-25",
        type: "Event",
        description: "Learn artificial intelligence",
        location: "Online"
    },
    {
        title: "Community Volunteering",
        date: "2027-01-20",
        type: "Event",
        description: "Community service activity",
        location: "Bengaluru"
    },
    {
        title: "Scholarship Application Deadline",
        date: "2027-02-15",
        type: "Scholarship",
        description: "Last date to submit scholarship application",
        location: "Online"
    },
    {
        title: "Education Support Application",
        date: "2027-02-20",
        type: "Application",
        description: "Complete and submit required documents",
        location: "Online"
    },
    {
        title: "Web Development Bootcamp",
        date: "2027-02-05",
        type: "Event",
        description: "Frontend development workshop",
        location: "Online"
    }
];

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function renderCalendar() {
    calendarDays.innerHTML = "";

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();

    const totalDays = new Date(
        currentYear,
        currentMonth + 1,
        0
    ).getDate();

    monthYear.textContent = new Date(
        currentYear,
        currentMonth
    ).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric"
    });

    // Empty spaces before first day
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "day empty";
        calendarDays.appendChild(empty);
    }

    // Calendar dates
    for (let day = 1; day <= totalDays; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const dateString = formatDate(date);

        const hasActivity = activities.some(
            activity => activity.date === dateString
        );

        const isToday =
            dateString === formatDate(today);

        const isSelected =
            dateString === formatDate(selectedDate);

        const dayElement = document.createElement("div");

        dayElement.className = "day";
        dayElement.textContent = day;

        if (hasActivity) dayElement.classList.add("has-activity");
        if (isToday) dayElement.classList.add("today");
        if (isSelected) dayElement.classList.add("selected");

        dayElement.addEventListener("click", () => {
            selectedDate = date;
            renderCalendar();
            showActivities(dateString);
        });

        calendarDays.appendChild(dayElement);
    }
}

// Show activities for selected date
function showActivities(dateString) {
    const selectedActivities = activities.filter(
        activity => activity.date === dateString
    );

    const date = new Date(dateString + "T00:00:00");

    selectedDateText.textContent =
        date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    if (selectedActivities.length === 0) {
        activityList.innerHTML = `
            <div class="empty-state">
                <span>🌿</span>
                <p>No activities scheduled for this date.</p>
            </div>
        `;
        return;
    }

    activityList.innerHTML = selectedActivities.map(activity => {
        const typeClass =
            activity.type === "Event"
                ? "type-event"
                : activity.type === "Scholarship"
                ? "type-scholarship"
                : "type-application";

        return `
            <div class="activity-item">
                <h3>${activity.title}</h3>
                <p>${activity.description}</p>
                <p>📍 ${activity.location}</p>
                <span class="activity-type ${typeClass}">
                    ${activity.type}
                </span>
            </div>
        `;
    }).join("");
}

// Show upcoming activities
function showUpcomingActivities() {
    const todayString = formatDate(today);

    const upcoming = activities
        .filter(activity => activity.date >= todayString)
        .sort((a, b) => a.date.localeCompare(b.date));

    if (upcoming.length === 0) {
        upcomingList.innerHTML = "<p>No upcoming activities.</p>";
        return;
    }

    upcomingList.innerHTML = upcoming.map(activity => {
        const date = new Date(activity.date + "T00:00:00");

        return `
            <div class="upcoming-item">
                <div class="upcoming-date">
                    <strong>${date.getDate()}</strong>
                    <small>${date.toLocaleDateString("en-IN", {
                        month: "short"
                    }).toUpperCase()}</small>
                </div>

                <div>
                    <h3>${activity.title}</h3>
                    <p>${activity.type} · ${activity.location}</p>
                </div>
            </div>
        `;
    }).join("");
}

// Previous month
document.getElementById("prevMonth").addEventListener("click", () => {
    currentMonth--;

    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    renderCalendar();
});

// Next month
document.getElementById("nextMonth").addEventListener("click", () => {
    currentMonth++;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }

    renderCalendar();
});

// Initial display
renderCalendar();
showActivities(formatDate(selectedDate));
showUpcomingActivities();
