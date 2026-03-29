const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

// ─── GET /profile/me ─────────────────────────────────────────────────────────
export async function getProfile() {
  const res = await fetch(`${BASE_URL}/profile/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      // Authorization: `Bearer ${getToken()}`,  // uncomment when auth is ready
    },
  });
  if (!res.ok) throw new Error(`Failed to fetch profile: ${res.status}`);
  return res.json();
}

// ─── PUT /profile/me ─────────────────────────────────────────────────────────
export async function updateProfile(data) {
  const res = await fetch(`${BASE_URL}/profile/me`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      // Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Failed to update profile: ${res.status}`);
  return res.json();
}

// ─── Mock (for local dev / hackathon demo without a backend) ─────────────────
const MOCK_PROFILE = {
  name: "Alex Rivera",
  university: "UC Berkeley",
  year: "Junior",
  major: "Computer Science",
  aboutMe: "I love building things and studying with others.",
  tags: ["#cs", "#algorithms", "#coffee"],
  goal: "exam prep",
  sessionStyle: "focus",
  visibility: { profile: "public", history: "private" },
  stats: { totalStudyTime: 142, sessionsJoined: 38, longestStreak: 14 },
};

export async function getMockProfile() {
  await delay(400);
  return structuredClone(MOCK_PROFILE);
}

export async function updateMockProfile(data) {
  await delay(600);
  Object.assign(MOCK_PROFILE, data); // persist in-memory for session
  return structuredClone(MOCK_PROFILE);
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
