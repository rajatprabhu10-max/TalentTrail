
// TalentTrail - Settings JavaScript

// Switch between settings sections

const tabs = document.querySelectorAll(".settings-tab");
const panels = document.querySelectorAll(".settings-panel");

tabs.forEach(tab => {
    tab.addEventListener("click", function () {

        tabs.forEach(item => item.classList.remove("active"));
        panels.forEach(panel => panel.classList.remove("active"));

        this.classList.add("active");

        const section = document.getElementById(this.dataset.section);
        section.classList.add("active");
    });
});

// Account Information

const accountForm = document.getElementById("accountForm");

function loadAccountDetails() {
    const savedAccount = JSON.parse(
        localStorage.getItem("talentTrailAccount")
    );

    if (savedAccount) {
        document.getElementById("fullName").value =
            savedAccount.fullName || "";

        document.getElementById("email").value =
            savedAccount.email || "";

        document.getElementById("phone").value =
            savedAccount.phone || "";

        document.getElementById("college").value =
            savedAccount.college || "";
    }
}

accountForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const account = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        college: document.getElementById("college").value.trim()
    };

    if (!account.fullName || !account.email) {
        showSaveMessage("Please enter your name and email.", true);
        return;
    }

    localStorage.setItem(
        "talentTrailAccount",
        JSON.stringify(account)
    );

    showSaveMessage("Account information saved successfully!");
});

// Password validation

const passwordForm = document.getElementById("passwordForm");

passwordForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const currentPassword =
        document.getElementById("currentPassword").value;

    const newPassword =
        document.getElementById("newPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message = document.getElementById("passwordMessage");

    message.style.color = "#d44f4f";

    if (!currentPassword || !newPassword || !confirmPassword) {
        message.textContent = "Please fill in all password fields.";
        return;
    }

    if (newPassword.length < 8) {
        message.textContent =
            "New password must contain at least 8 characters.";
        return;
    }

    if (newPassword !== confirmPassword) {
        message.textContent = "New passwords do not match.";
        return;
    }

    if (currentPassword === newPassword) {
        message.textContent =
            "New password must be different from the current password.";
        return;
    }

    // Demo validation only. No password is stored or changed here.
    message.style.color = "#26966b";
    message.textContent =
        "Password validation successful. Connect authentication to update your real password.";

    passwordForm.reset();
});

// Notification preferences

const notificationIds = [
    "eventNotifications",
    "scholarshipNotifications",
    "deadlineNotifications",
    "applicationNotifications"
];

function loadNotificationSettings() {
    const saved = JSON.parse(
        localStorage.getItem("talentTrailNotifications")
    ) || {};

    notificationIds.forEach(id => {
        const checkbox = document.getElementById(id);

        checkbox.checked = saved[id] !== undefined
            ? saved[id]
            : true;
    });
}

document.getElementById("saveNotifications")
    .addEventListener("click", function () {

        const preferences = {};

        notificationIds.forEach(id => {
            preferences[id] =
                document.getElementById(id).checked;
        });

        localStorage.setItem(
            "talentTrailNotifications",
            JSON.stringify(preferences)
        );

        showSaveMessage("Notification preferences saved!");
    });

// Privacy settings

const privacyIds = [
    "publicProfile",
    "showSkills",
    "showAchievements"
];

function loadPrivacySettings() {
    const saved = JSON.parse(
        localStorage.getItem("talentTrailPrivacy")
    ) || {};

    privacyIds.forEach(id => {
        const checkbox = document.getElementById(id);

        checkbox.checked = saved[id] !== undefined
            ? saved[id]
            : true;
    });
}

document.getElementById("savePrivacy")
    .addEventListener("click", function () {

        const preferences = {};

        privacyIds.forEach(id => {
            preferences[id] =
                document.getElementById(id).checked;
        });

        localStorage.setItem(
            "talentTrailPrivacy",
            JSON.stringify(preferences)
        );

        showSaveMessage("Privacy settings saved successfully!");
    });

// Display save messages

function showSaveMessage(message, isError = false) {
    const saveMessage = document.getElementById("saveMessage");

    saveMessage.textContent = message;
    saveMessage.style.color = isError ? "#d44f4f" : "#26966b";

    setTimeout(() => {
        saveMessage.textContent = "";
    }, 4000);
}

// Logout

document.getElementById("logoutBtn")
    .addEventListener("click", function () {

        const confirmLogout = confirm(
            "Are you sure you want to logout from TalentTrail?"
        );

        if (confirmLogout) {
            alert(
                "Logout is currently a demo action. Connect your authentication system to end a real user session."
            );
        }
    });

// Initialize settings

loadAccountDetails();
loadNotificationSettings();
loadPrivacySettings();
