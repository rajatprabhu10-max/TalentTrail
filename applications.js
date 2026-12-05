
const applications = [
    {
        id: 1,
        title: "National Coding Hackathon",
        type: "Event",
        submitted: "02 December 2026",
        deadline: "15 December 2026",
        status: "Approved",
        description: "Your registration for the National Coding Hackathon has been approved.",
        reference: "EVT-2026-001"
    },
    {
        id: 2,
        title: "AI Innovation Workshop",
        type: "Event",
        submitted: "03 December 2026",
        deadline: "20 December 2026",
        status: "Pending",
        description: "Your workshop registration is waiting for confirmation.",
        reference: "EVT-2026-002"
    },
    {
        id: 3,
        title: "National Merit Scholarship",
        type: "Scholarship",
        submitted: "28 November 2026",
        deadline: "15 January 2027",
        status: "Pending",
        description: "Your scholarship application is currently under review.",
        reference: "SCH-2026-001"
    },
    {
        id: 4,
        title: "Private Education Support Scholarship",
        type: "Scholarship",
        submitted: "20 November 2026",
        deadline: "10 December 2026",
        status: "Rejected",
        description: "This sample application has been marked as rejected.",
        reference: "SCH-2026-002"
    },
    {
        id: 5,
        title: "Web Development Bootcamp",
        type: "Event",
        submitted: "01 December 2026",
        deadline: "25 December 2026",
        status: "Approved",
        description: "Your registration for the Web Development Bootcamp is confirmed.",
        reference: "EVT-2026-003"
    }
];

// Display application statistics

function updateStatistics(data) {
    document.getElementById("totalCount").textContent = data.length;

    document.getElementById("pendingCount").textContent =
        data.filter(app => app.status === "Pending").length;

    document.getElementById("approvedCount").textContent =
        data.filter(app => app.status === "Approved").length;

    document.getElementById("rejectedCount").textContent =
        data.filter(app => app.status === "Rejected").length;
}

// Display application cards

function displayApplications(data) {
    const list = document.getElementById("applicationList");
    const emptyMessage = document.getElementById("emptyMessage");

    list.innerHTML = "";

    if (data.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    data.forEach(app => {
        const card = document.createElement("div");
        card.className = "application-card";

        const info = document.createElement("div");
        info.className = "card-top";

        const applicationInfo = document.createElement("div");
        applicationInfo.className = "application-info";

        const title = document.createElement("h3");
        title.textContent = app.title;

        const type = document.createElement("span");
        type.className = "application-type";
        type.textContent = app.type;

        const submitted = document.createElement("p");
        submitted.textContent = "Submitted: " + app.submitted;

        const deadline = document.createElement("p");
        deadline.textContent = "Deadline: " + app.deadline;

        const status = document.createElement("span");
        status.className = "status " + app.status;
        status.textContent = app.status;

        applicationInfo.append(title, type, submitted, deadline);
        info.append(applicationInfo, status);

        const bottom = document.createElement("div");
        bottom.className = "card-bottom";

        const reference = document.createElement("p");
        reference.textContent = "Reference: " + app.reference;

        const button = document.createElement("button");
        button.className = "view-btn";
        button.textContent = "View Details";

        const details = document.createElement("div");
        details.className = "details";
        details.textContent = app.description +
            " Reference ID: " + app.reference;

        button.addEventListener("click", () => {
            details.classList.toggle("show");
            button.textContent = details.classList.contains("show")
                ? "Hide Details"
                : "View Details";
        });

        bottom.append(reference, button);

        card.append(info, bottom, details);
        list.appendChild(card);
    });
}

// Search and filter applications

function filterApplications() {
    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const typeValue = document.getElementById("typeFilter").value;
    const statusValue = document.getElementById("statusFilter").value;

    const filtered = applications.filter(app => {

        const matchesSearch =
            app.title.toLowerCase().includes(searchValue);

        const matchesType =
            typeValue === "all" || app.type === typeValue;

        const matchesStatus =
            statusValue === "all" || app.status === statusValue;

        return matchesSearch && matchesType && matchesStatus;
    });

    displayApplications(filtered);
    updateStatistics(filtered);
}

// Event listeners

document.getElementById("searchInput")
    .addEventListener("input", filterApplications);

document.getElementById("typeFilter")
    .addEventListener("change", filterApplications);

document.getElementById("statusFilter")
    .addEventListener("change", filterApplications);

// Initial display

updateStatistics(applications);
displayApplications(applications);
