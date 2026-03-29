# StudySync — Profile Feature

## File Structure

```
src/
├── api/
│   └── profileApi.js          # GET /profile/me  +  PUT /profile/me (+ mocks)
│
└── components/
    └── profile/
        ├── ProfilePage.jsx    # Main page — fetches data, owns state, renders layout
        ├── ProfileCard.jsx    # Top card: avatar, name, university, year, major
        ├── EditProfileModal.jsx  # Full-screen modal with all edit fields + privacy toggles
        ├── TagsInput.jsx      # Add/remove tag chips (used inside modal)
        ├── TagsDisplay.jsx    # Read-only chip display (used on profile page)
        └── StatsCard.jsx      # Three stats tiles: study time, sessions, streak
```

---

## How It Works

### 1. Data flow
```
ProfilePage  →  GET /profile/me  →  setProfile(data)
     │
     ▼
[ProfileCard] [About] [Tags] [Privacy] [StatsCard]   ← read from profile state
     │
  onEdit() → opens EditProfileModal
                    │
                 onSave(updatedData)
                    │
              PUT /profile/me  →  setProfile(saved)  →  modal closes
```

### 2. State lives in ProfilePage
- `profile` — the full data object
- `isEditOpen` — controls modal visibility
- `saving` — shows spinner on save button

### 3. Editing
- Modal copies profile into local `form` state on open
- All fields update `form` independently
- On submit: calls `onSave(form)` → API → updates parent state

### 4. Tags
- `TagsInput` (modal): Enter/comma to add, × or Backspace to remove
- `TagsDisplay` (page): read-only chips

### 5. API
- `getProfile()` → `GET /profile/me`
- `updateProfile(data)` → `PUT /profile/me`
- If the API fails, `ProfilePage` falls back to `DEFAULT_PROFILE` so the UI always renders
- Set `VITE_API_URL` in `.env` to point at your backend

---

## Quick Start

```bash
# 1. Copy files into your project
# 2. Install Tailwind CSS if not already set up
# 3. Set your API base URL
echo "VITE_API_URL=http://localhost:3001" >> .env

# 4. Render the page
# In App.jsx or your router:
import ProfilePage from "./components/profile/ProfilePage";
<ProfilePage />
```

## Switching to mock API (no backend)

In `ProfilePage.jsx`, swap the imports:
```js
// Replace:
import { getProfile, updateProfile } from "../../api/profileApi";
// With:
import { getMockProfile as getProfile, updateMockProfile as updateProfile } from "../../api/profileApi";
```

---

## Data Shape
```json
{
  "name": "Alex Rivera",
  "university": "UC Berkeley",
  "year": "Junior",
  "major": "Computer Science",
  "aboutMe": "...",
  "tags": ["#cs", "#algorithms"],
  "goal": "exam prep",
  "sessionStyle": "focus",
  "visibility": {
    "profile": "public",
    "history": "private"
  },
  "stats": {
    "totalStudyTime": 142,
    "sessionsJoined": 38,
    "longestStreak": 14
  }
}
```
