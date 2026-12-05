const PROFILE_KEY = "talenttrail_student_profile";

// Read the student's saved profile safely
function getStudentProfile() {
    try {
        return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {};
    } catch (error) {
        console.error("Profile could not be read:", error);
        return {};
    }
}

// Convert profile values into text
function toText(value) {
    if (value === null || value === undefined) return "";

    if (typeof value === "string" || typeof value === "number") {
        return String(value);
    }

    if (Array.isArray(value)) {
        return value.map(toText).join(" ");
    }

    if (typeof value === "object") {
        return Object.values(value).map(toText).join(" ");
    }

    return "";
}

// Common words that should not affect relevance
const stopWords = new Set([
    "the", "and", "for", "with", "from", "this", "that",
    "are", "you", "your", "our", "their", "have", "has",
    "will", "can", "who", "all", "any", "student",
    "students", "eligible", "based", "official", "scheme",
    "criteria", "requirements", "available", "programme",
    "program", "scholarship", "grant", "education",
    "financial", "assistance", "support", "apply",
    "application", "must", "should", "under", "into"
]);

// Related words use a shared concept
const wordGroups = [
    ["coding", "programming", "developer", "software"],
    ["artificial", "intelligence", "ai", "machine", "learning", "ml"],
    ["web", "website", "frontend", "backend"],
    ["development", "develop", "developer"],
    ["design", "ui", "ux", "creative"],
    ["leadership", "teamwork", "management"],
    ["volunteering", "community", "social", "service"],
    ["innovation", "innovative", "technology", "tech"],
    ["data", "analytics"],
    ["science", "research", "scientific"],
    ["business", "entrepreneur", "startup"],
    ["environment", "sustainability", "climate"],
    ["sports", "athletics", "athlete"],
    ["writing", "content", "communication"],
    ["math", "mathematics"],
    ["engineering", "engineer"],
    ["academic", "academics", "grades", "merit"],
    ["income", "economically", "need"],
    ["rural", "village"],
    ["women", "female", "girls"]
];

// Map a word to its matching concept
function getConcept(word) {
    for (const group of wordGroups) {
        if (group.includes(word)) {
            return group[0];
        }
    }

    return word;
}

// Convert text into a set of meaningful concepts
function getConcepts(text) {
    const words = String(text || "")
        .toLowerCase()
        .replace(/[^a-z0-9+#.]+/g, " ")
        .split(/\s+/)
        .filter(word =>
            word.length > 2 &&
            !stopWords.has(word)
        );

    return new Set(words.map(getConcept));
}

// Read profile fields
function getProfileText(profile, fields) {
    return fields
        .map(field => toText(profile[field]))
        .filter(Boolean)
        .join(" ");
}

// Main relevance calculation
function calculateRelevance(opportunity, kind = "event") {
    const profile = getStudentProfile();

    const skillsText = getProfileText(profile, [
        "technicalSkills",
        "softSkills"
    ]);

    const interestsText = getProfileText(profile, [
        "interests"
    ]);

    const achievementText = getProfileText(profile, [
        "achievements",
        "certificates"
    ]);

    const aboutText = getProfileText(profile, [
        "about"
    ]);

    const opportunityText = [
        toText(opportunity.name),
        toText(opportunity.category),
        toText(opportunity.description),
        toText(opportunity.eligibility),
        toText(opportunity.provider)
    ].join(" ");

    const opportunityConcepts = getConcepts(opportunityText);

    const skillConcepts = getConcepts(skillsText);
    const interestConcepts = getConcepts(interestsText);
    const achievementConcepts = getConcepts(achievementText);
    const aboutConcepts = getConcepts(aboutText);

    // Find matching concepts without counting duplicates
    function findMatches(profileConcepts) {
        return [...profileConcepts].filter(concept =>
            opportunityConcepts.has(concept)
        );
    }

    const matchedSkills = findMatches(skillConcepts);
    const matchedInterests = findMatches(interestConcepts);
    const matchedAchievements = findMatches(achievementConcepts);
    const matchedAbout = findMatches(aboutConcepts);

    // Calculate a weighted match percentage
    let totalWeight = 0;
    let matchedWeight = 0;

    function addCategory(concepts, matches, weight) {
        if (concepts.size === 0) return;

        totalWeight += weight;
        matchedWeight += weight * (matches.length / concepts.size);
    }

    addCategory(skillConcepts, matchedSkills, 40);
    addCategory(interestConcepts, matchedInterests, 40);
    addCategory(achievementConcepts, matchedAchievements, 10);
    addCategory(aboutConcepts, matchedAbout, 10);

    let score = 0;

    if (totalWeight > 0) {
        score = Math.round(
            (matchedWeight / totalWeight) * 100
        );
    }

    // Small bonus for a match in the opportunity title
    const titleConcepts = getConcepts(
        toText(opportunity.name) +
        " " +
        toText(opportunity.category)
    );

    const titleMatches = [
        ...matchedSkills,
        ...matchedInterests
    ].filter(concept => titleConcepts.has(concept));

    if (titleMatches.length > 0) {
        score += 5;
    }

    score = Math.min(score, 100);

    // Set relevance level
    let level;
    let color;

    if (score >= 60) {
        level = "High";
        color = "green";
    } else if (score >= 30) {
        level = "Medium";
        color = "yellow";
    } else {
        level = "Low";
        color = "red";
    }

    // Explain the result
    const reasons = [];

    if (matchedSkills.length > 0) {
        reasons.push(
            "Matches your skills: " +
            matchedSkills.slice(0, 4).join(", ")
        );
    }

    if (matchedInterests.length > 0) {
        reasons.push(
            "Matches your interests: " +
            matchedInterests.slice(0, 4).join(", ")
        );
    }

    if (matchedAchievements.length > 0) {
        reasons.push(
            "Related to your achievements or certificates"
        );
    }

    if (reasons.length === 0) {
        reasons.push(
            "No strong profile match found. Add more skills or interests."
        );
    }

    return {
        score,
        level,
        color,
        reasons,
        matchedWords: [
            ...new Set([
                ...matchedSkills,
                ...matchedInterests,
                ...matchedAchievements,
                ...matchedAbout
            ])
        ]
    };
}