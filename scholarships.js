const scholarships = [
    {
        id: 1,
        name: "National Scholarship Programme",
        provider: "Government of India",
        category: "Government",
        icon: "🏛️",
        iconClass: "icon-purple",
        amount: 20000,
        amountText: "₹20,000",
        eligibility: "Eligible college students based on scheme criteria.",
        deadline: "15 February 2027",
        type: "Free"
    },
    {
        id: 2,
        name: "Merit Education Scholarship",
        provider: "Private Education Foundation",
        category: "Private",
        icon: "🏆",
        iconClass: "icon-orange",
        amount: 50000,
        amountText: "₹50,000",
        eligibility: "Students meeting academic and income criteria.",
        deadline: "20 February 2027",
        type: "Free"
    },
    {
        id: 3,
        name: "Student Support Grant",
        provider: "Education Support Trust",
        category: "Free",
        icon: "🎓",
        iconClass: "icon-green",
        amount: 15000,
        amountText: "₹15,000",
        eligibility: "Students requiring financial assistance.",
        deadline: "28 February 2027",
        type: "Free"
    },
    {
        id: 4,
        name: "Higher Education Financial Aid",
        provider: "National Financial Institution",
        category: "Loan",
        icon: "🏦",
        iconClass: "icon-blue",
        amount: 500000,
        amountText: "Up to ₹5,00,000",
        eligibility: "Eligible students pursuing higher education.",
        deadline: "Applications available year-round",
        type: "Loan"
    },
    {
        id: 5,
        name: "Young Innovators Scholarship",
        provider: "Innovation Foundation",
        category: "Private",
        icon: "💡",
        iconClass: "icon-purple",
        amount: 30000,
        amountText: "₹30,000",
        eligibility: "Students interested in technology and innovation.",
        deadline: "10 March 2027",
        type: "Free"
    },
    {
        id: 6,
        name: "National Student Assistance",
        provider: "Government Education Department",
        category: "Government",
        icon: "📚",
        iconClass: "icon-blue",
        amount: 25000,
        amountText: "₹25,000",
        eligibility: "Students meeting the official scheme requirements.",
        deadline: "15 March 2027",
        type: "Free"
    }
];

let selectedCategory = "All";

const container = document.getElementById("scholarshipContainer");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

// Get saved scholarships
function getSavedScholarships() {
    return JSON.parse(
        localStorage.getItem("savedScholarshipIds") || "[]"
    );
}

// Display scholarships
function displayScholarships() {
    const searchText = searchInput.value.toLowerCase();

    let filtered = scholarships.filter(item => {
        const categoryMatch =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const searchMatch =
            item.name.toLowerCase().includes(searchText) ||
            item.provider.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;
    });

    // Calculate relevance for each scholarship
    filtered = filtered.map(item => ({
        ...item,
        relevance: calculateRelevance(item, "scholarship")
    }));

    // Sort scholarships
    const sortValue = document.getElementById("sortSelect").value;

    if (sortValue === "amount") {
        filtered.sort((a, b) => b.amount - a.amount);
    } else if (sortValue === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else {
        // Default: show most relevant scholarships first
        filtered.sort(
            (a, b) => b.relevance.score - a.relevance.score
        );
    }

    const savedIds = getSavedScholarships();

    resultCount.textContent =
        `${filtered.length} opportunities found`;

    noResults.hidden = filtered.length !== 0;

    // Display scholarship cards
    container.innerHTML = filtered.map(item => `
        <div class="scholarship-card">

            <div class="card-top">
                <div class="card-icon ${item.iconClass}">
                    ${item.icon}
                </div>

                <span class="type-label">
                    ${item.category}
                </span>
            </div>

            <h3>${item.name}</h3>
            <p class="provider">${item.provider}</p>

            <div class="relevance-badge relevance-${item.relevance.color}">
                ${item.relevance.level} Relevance · ${item.relevance.score}%
            </div>

            <p class="relevance-reason">
                ${item.relevance.reasons.join(" • ")}
            </p>

            <div class="amount">
                ${item.amountText}
                <small>
                    ${item.type === "Loan"
                        ? "loan facility"
                        : "scholarship support"}
                </small>
            </div>

            <div class="eligibility">
                <strong>Eligibility</strong><br>
                ${item.eligibility}
            </div>

            <p class="deadline">
                📅 Deadline: ${item.deadline}
            </p>

            <div class="card-actions">
                <button class="details-btn"
                    onclick="viewScholarship(${item.id})">
                    View Details →
                </button>

                <button class="save-btn ${savedIds.includes(item.id) ? "saved" : ""}"
                    onclick="toggleSave(${item.id})">
                    ${savedIds.includes(item.id) ? "♥ Saved" : "♡ Save"}
                </button>
            </div>

        </div>
    `).join("");
}

// Category filter
document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".category-btn").forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        displayScholarships();
    });
});

// Search
document.getElementById("searchBtn")
    .addEventListener("click", displayScholarships);

searchInput.addEventListener("input", displayScholarships);

// Sorting
document.getElementById("sortSelect")
    .addEventListener("change", displayScholarships);

// Save and unsave scholarships
function toggleSave(id) {
    let saved = getSavedScholarships();

    if (saved.includes(id)) {
        saved = saved.filter(item => item !== id);
    } else {
        saved.push(id);
    }

    localStorage.setItem(
        "savedScholarshipIds",
        JSON.stringify(saved)
    );

    localStorage.setItem("savedScholarships", saved.length);

    displayScholarships();
}

// View scholarship details
function viewScholarship(id) {
    const selected = scholarships.find(item => item.id === id);

    localStorage.setItem(
        "selectedScholarship",
        JSON.stringify(selected)
    );

    alert(
        "Selected: " + selected.name +
        "\n\nWe will build the Scholarship Details page next."
    );
}

// Initial display
displayScholarships();