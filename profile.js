
// ======================================
// TALENTTRAIL - STUDENT PROFILE
// Frontend JavaScript
// ======================================

const STORAGE_KEY = "talenttrail_student_profile";

const defaultProfile = {
    name: "Student Name",
    username: "student_username",
    email: "student@example.com",
    phone: "",
    dob: "",
    address: "",
    about: "I am a passionate student interested in technology, programming and learning new skills.",
    technicalSkills: ["HTML", "CSS", "JavaScript", "Python"],
    softSkills: ["Communication", "Teamwork", "Leadership"],
    certificates: [],
    achievements: [],
    interests: ["Reading", "Technology", "Learning new skills"],
    social: {
        LinkedIn: "",
        GitHub: "",
        LeetCode: "",
        Instagram: "",
        Portfolio: ""
    },
    privacy: {
        public: true,
        academic: true,
        skills: true,
        achievements: true
    }
};

let profile;

try {
    profile = {
        ...defaultProfile,
        ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
    };

    profile.privacy = {
        ...defaultProfile.privacy,
        ...(profile.privacy || {})
    };

    profile.social = {
        ...defaultProfile.social,
        ...(profile.social || {})
    };
} catch {
    profile = structuredClone(defaultProfile);
}

// SAVE PROFILE

function saveProfile() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

// DISPLAY PROFILE

function displayProfile() {

    document.getElementById("displayName").textContent = profile.name;
    document.getElementById("displayUsername").textContent = "@" + profile.username;
    document.getElementById("personalName").textContent = profile.name;
    document.getElementById("email").textContent = profile.email || "Not added";
    document.getElementById("phone").textContent = profile.phone || "Not added";
    document.getElementById("dob").textContent = profile.dob || "Not added";
    document.getElementById("address").textContent = profile.address || "Not added";
    document.getElementById("username").textContent = "@" + profile.username;
    document.getElementById("about").textContent = profile.about || "No introduction added.";

    const initial = profile.name.charAt(0).toUpperCase() || "S";

    document.getElementById("avatar").textContent = initial;
    document.querySelector(".top-avatar").textContent = initial;

    displayTags("technicalSkills", profile.technicalSkills);
    displayTags("softSkills", profile.softSkills);
    displayTags("interestList", profile.interests);

    displayCertificates();
    displayAchievements();
    displaySocial();

    updatePrivacy();
    updateCompletion();
}

// DISPLAY TAGS

function displayTags(elementId, items) {

    const container = document.getElementById(elementId);

    container.innerHTML = "";

    if (!items.length) {
        container.innerHTML = '<p class="empty-message">No information added yet.</p>';
        return;
    }

    items.forEach((item, index) => {

        const tag = document.createElement("span");
        tag.textContent = item;

        tag.title = "Click to remove";

        tag.style.cursor = "pointer";

        tag.addEventListener("click", () => {

            if (confirm("Remove " + item + "?")) {

                items.splice(index, 1);

                saveProfile();
                displayProfile();
                showToast("Item removed");

            }

        });

        container.appendChild(tag);

    });
}

// EDIT PROFILE MODAL

function openEdit() {

    document.getElementById("editName").value = profile.name;
    document.getElementById("editUsername").value = profile.username;
    document.getElementById("editEmail").value = profile.email;
    document.getElementById("editPhone").value = profile.phone;
    document.getElementById("editDob").value = profile.dob;
    document.getElementById("editAddress").value = profile.address;
    document.getElementById("editAbout").value = profile.about;

    document.getElementById("editModal").classList.add("show");
}

function closeEdit() {
    document.getElementById("editModal").classList.remove("show");
}

document.getElementById("editBtn").addEventListener("click", openEdit);

document.getElementById("profileForm").addEventListener("submit", function(e) {

    e.preventDefault();

    profile.name = document.getElementById("editName").value.trim();
    profile.username = document.getElementById("editUsername").value.trim().replace(/^@/, "");
    profile.email = document.getElementById("editEmail").value.trim();
    profile.phone = document.getElementById("editPhone").value.trim();
    profile.dob = document.getElementById("editDob").value;
    profile.address = document.getElementById("editAddress").value.trim();
    profile.about = document.getElementById("editAbout").value.trim();

    if (!profile.name || !profile.username) {
        showToast("Name and username are required");
        return;
    }

    saveProfile();
    displayProfile();
    closeEdit();

    showToast("Profile updated successfully!");

});

// ADD SKILLS

function addSkill() {

    const skill = prompt("Enter your technical skill:");

    if (!skill || !skill.trim()) return;

    profile.technicalSkills.push(skill.trim());

    saveProfile();
    displayProfile();

    showToast("Skill added successfully!");
}

// ADD ACHIEVEMENT

function addAchievement() {

    const name = prompt("Enter event or achievement name:");

    if (!name || !name.trim()) return;

    const organization = prompt("Enter organization name:") || "Not specified";

    const role = prompt("Enter your role (Participant / Organizer / Host / Volunteer):") || "Participant";

    const description = prompt("Enter a short description:") || "";

    profile.achievements.push({
        name: name.trim(),
        organization: organization.trim(),
        role: role.trim(),
        description: description.trim(),
        date: new Date().toLocaleDateString()
    });

    saveProfile();
    displayProfile();

    showToast("Achievement added!");
}

// DISPLAY ACHIEVEMENTS

function displayAchievements() {

    const container = document.getElementById("achievementList");

    container.innerHTML = "";

    if (!profile.achievements.length) {

        container.innerHTML = '<div class="empty-message">No achievements added yet.</div>';
        return;

    }

    profile.achievements.forEach((item, index) => {

        const div = document.createElement("div");

        div.className = "achievement-item";

        const heading = document.createElement("h4");
        heading.textContent = "🏆 " + item.name;

        const details = document.createElement("p");
        details.textContent = item.organization + " · " + item.role + " · " + item.date;

        const description = document.createElement("p");
        description.textContent = item.description;

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Remove";

        remove.onclick = () => {

            profile.achievements.splice(index, 1);

            saveProfile();
            displayProfile();

            showToast("Achievement removed");

        };

        div.append(heading, details, description, remove);

        container.appendChild(div);

    });

}

// CERTIFICATE UPLOAD

document.getElementById("certificateUpload").addEventListener("change", function(e) {

    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
        "application/pdf",
        "image/png",
        "image/jpeg"
    ];

    if (!allowedTypes.includes(file.type)) {
        showToast("Only PDF, PNG and JPG files are supported");
        e.target.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        showToast("File size must be below 5 MB");
        e.target.value = "";
        return;
    }

    profile.certificates.push({
        name: file.name,
        type: file.type,
        size: (file.size / 1024).toFixed(1) + " KB",
        date: new Date().toLocaleDateString()
    });

    saveProfile();
    displayCertificates();
    updateCompletion();

    showToast("Certificate details added!");

    e.target.value = "";

});

// DISPLAY CERTIFICATES

function displayCertificates() {

    const container = document.getElementById("certificateList");

    container.innerHTML = "";

    if (!profile.certificates.length) {

        container.innerHTML = '<p class="empty-message">No certificates added yet.</p>';
        return;

    }

    profile.certificates.forEach((item, index) => {

        const div = document.createElement("div");

        div.className = "certificate-item";

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = "📄 " + item.name;

        const info = document.createElement("p");
        info.textContent = item.size + " · " + item.date;
        info.style.color = "#999dad";
        info.style.fontSize = "10px";
        info.style.marginTop = "5px";

        details.append(name, info);

        const remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.onclick = () => {

            profile.certificates.splice(index, 1);

            saveProfile();
            displayCertificates();
            updateCompletion();

            showToast("Certificate removed");

        };

        div.append(details, remove);

        container.appendChild(div);

    });

}

// SOCIAL LINKS

function editSocial() {

    const platforms = Object.keys(profile.social);

    platforms.forEach(platform => {

        const value = prompt(
            "Enter your " + platform + " profile URL:",
            profile.social[platform]
        );

        if (value !== null) {

            profile.social[platform] = value.trim();

        }

    });

    saveProfile();
    displaySocial();

    showToast("Social links updated!");

}

function displaySocial() {

    const container = document.getElementById("socialList");

    container.innerHTML = "";

    const icons = {
        LinkedIn: "in",
        GitHub: "GH",
        LeetCode: "LC",
        Instagram: "IG",
        Portfolio: "WEB"
    };

    Object.entries(profile.social).forEach(([platform, url]) => {

        const div = document.createElement("div");

        div.className = "social-item";

        const icon = document.createElement("span");
        icon.textContent = icons[platform];

        const details = document.createElement("div");

        const heading = document.createElement("strong");
        heading.textContent = platform;

        const link = document.createElement("p");

        if (url) {

            try {

                const parsed = new URL(url);

                if (parsed.protocol === "https:" || parsed.protocol === "http:") {

                    const anchor = document.createElement("a");

                    anchor.href = parsed.href;
                    anchor.target = "_blank";
                    anchor.rel = "noopener noreferrer";
                    anchor.textContent = "Visit profile ↗";

                    link.appendChild(anchor);

                } else {

                    link.textContent = "Invalid link";

                }

            } catch {

                link.textContent = "Invalid link";

            }

        } else {

            link.textContent = "Not added";

        }

        details.append(heading, link);
        div.append(icon, details);

        container.appendChild(div);

    });

}

// HOBBIES AND INTERESTS

function editInterests() {

    const interest = prompt("Enter a hobby or interest:");

    if (!interest || !interest.trim()) return;

    profile.interests.push(interest.trim());

    saveProfile();
    displayProfile();

    showToast("Interest added!");

}

// PRIVACY SETTINGS

function updatePrivacy() {

    document.getElementById("publicToggle").checked = profile.privacy.public;
    document.getElementById("academicToggle").checked = profile.privacy.academic;
    document.getElementById("skillsToggle").checked = profile.privacy.skills;
    document.getElementById("achievementToggle").checked = profile.privacy.achievements;

    const publicStatus = document.querySelector(".profile-bottom span:first-child");

    publicStatus.textContent = profile.privacy.public
        ? "◉ Public Profile"
        : "🔒 Private Profile";

    document.getElementById("academic").style.display =
        profile.privacy.academic ? "" : "none";

    document.getElementById("skills").style.display =
        profile.privacy.skills ? "" : "none";

    document.getElementById("achievements").style.display =
        profile.privacy.achievements ? "" : "none";

}

function setupPrivacyToggle(id, property) {

    document.getElementById(id).addEventListener("change", function() {

        profile.privacy[property] = this.checked;

        saveProfile();
        updatePrivacy();

        showToast("Privacy preference updated!");

    });

}

setupPrivacyToggle("publicToggle", "public");
setupPrivacyToggle("academicToggle", "academic");
setupPrivacyToggle("skillsToggle", "skills");
setupPrivacyToggle("achievementToggle", "achievements");

// PROFILE COMPLETION

function updateCompletion() {

    const checks = [
        profile.name,
        profile.username,
        profile.email,
        profile.phone,
        profile.dob,
        profile.address,
        profile.about,
        profile.technicalSkills.length,
        profile.certificates.length,
        profile.achievements.length,
        profile.social.LinkedIn,
        profile.interests.length
    ];

    const completed = checks.filter(value => value && String(value).trim()).length;

    const percentage = Math.round((completed / checks.length) * 100);

    document.getElementById("completionPercent").textContent = percentage + "%";

    document.getElementById("progressFill").style.width = percentage + "%";

}

// TOAST NOTIFICATION

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}

// CLOSE MODAL WHEN CLICKING OUTSIDE

document.getElementById("editModal").addEventListener("click", function(e) {

    if (e.target === this) {
        closeEdit();
    }

});

// INITIALIZE

displayProfile();
