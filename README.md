# SocialApp — a Facebook-style social feed, built entirely with React + localStorage

A frontend-only social media app: sign up, post updates, like, comment, and manage a profile —
no backend, no database, everything persists in the browser's `localStorage`.

## Live demo

https://drive.google.com/file/d/1x-oNOTRFDVjQS-QqRS4SeP8vmoyUXbb9/view?usp=drivesdk


## Screenshots

![alt text](<Screenshot 2026-07-18 023407.png>)

![alt text](<Screenshot 2026-07-18 023535.png>)

![alt text](<Screenshot 2026-07-18 091814.png>)

## Tech stack

- **React (Vite)** — frontend framework and build tool
- **React Router v6** — multi-page navigation, dynamic routes, protected routes
- **Tailwind CSS** — utility-first styling, dark mode, responsive design
- **React Hook Form** — login, signup, post creation/editing, profile settings forms
- **Context API** — global auth state (`AuthContext`)
- **localStorage** — all persistence: users, posts, comments, likes
- **clsx** — conditional className composition
- **React.lazy + Suspense** — code-split pages that load on demand

## Features

- Email/password signup and login with validation (React Hook Form), session persists on refresh
- Public feed of all published posts, newest first, with a live search filter
- Create posts with an image upload + live preview, description, and public/private visibility
- Save posts as drafts or publish immediately; publish a draft later from the dashboard
- Edit and delete your own posts; toggle a post's visibility instantly
- Like/unlike posts; guests are redirected to `/login` with a contextual message
- Comment on any post; delete your own comments with an inline (non-native) confirmation
- Public profile pages with cover image, avatar, bio, location, and joined date
- Profile settings: update name, bio (with live character counter), location, and avatar —
  changes reflect immediately in the navbar and profile without a refresh
- Protected `/dashboard/*` routes that redirect guests to `/login`
- Dark mode toggle, persisted across reloads
- Fully responsive, mobile-first Tailwind layout

## How to run locally

```bash
git clone https://github.com/your-username/social-app-your-name.git
cd social-app-your-name
npm install
npm run dev
# open http://localhost:5173
```

To build for production:

```bash
npm run build
npm run preview
```

## Folder structure

```
social-app/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── post/
│   │   │   ├── PostCard.jsx
│   │   │   ├── PostForm.jsx
│   │   │   ├── PostActions.jsx
│   │   │   └── CommentSection.jsx
│   │   ├── profile/
│   │   │   └── ProfileHeader.jsx
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Avatar.jsx
│   │   │   └── Badge.jsx
│   │   └── RequireAuth.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── usePosts.js
│   │   └── useAuth.js
│   ├── pages/
│   │   ├── FeedPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── PostDetailPage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── dashboard/
│   │       ├── DashboardLayout.jsx
│   │       ├── PostsDashboard.jsx
│   │       ├── CreatePost.jsx
│   │       ├── EditPost.jsx
│   │       └── ProfileSettings.jsx
│   ├── utils/
│   │   ├── storage.js
│   │   └── helpers.js
│   ├── App.jsx
│   └── main.jsx
```

## localStorage data structure

```js
// Key: 'users'
[
  {
    id: 'usr_1703001234_abc',
    name: 'Asad Khan',
    email: 'asad@test.com',
    password: 'Password123',
    bio: 'React developer from Lahore',
    location: 'Lahore, Pakistan',
    avatar: 'data:image/jpeg;base64,...',
    coverImage: 'data:image/jpeg;base64,...',
    joinedAt: '2025-01-15T10:00:00Z',
  }
]

// Key: 'posts'
[
  {
    id: 'post_1703001234_xyz',
    authorId: 'usr_1703001234_abc',
    description: 'Hello everyone! This is my first post.',
    image: 'data:image/jpeg;base64,...',
    isPublic: true,
    isDraft: false,
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z',
  }
]

// Key: 'comments'
[
  {
    id: 'cmt_1703001234',
    postId: 'post_1703001234_xyz',
    authorId: 'usr_1703001234_abc',
    text: 'Great post!',
    createdAt: '2025-01-15T10:05:00Z',
  }
]

// Key: 'likes'
[
  {
    id: 'like_1703001234',
    postId: 'post_1703001234_xyz',
    userId: 'usr_1703001234_abc',
    createdAt: '2025-01-15T10:03:00Z',
  }
]

// Key: 'currentUser' — the logged-in user's safe object (no password), or absent if logged out
```

## What I learned

> Replace this with your own honest reflection (5+ sentences) before submitting — talk about
> what React Router, Context API, React Hook Form, and structuring localStorage as a fake
> database taught you, and where you had to rethink your first approach.

## Known limitations

- No real backend means data only lives in one browser — it won't sync across devices, and
  clearing browser storage wipes everything.
- Passwords are stored in plain text in localStorage, which is fine for a learning project but
  would need real hashing and a server in production.
- No pagination — the feed loads every public post at once, which wouldn't scale past a few
  hundred posts.
- With a real backend (e.g. Node/Express + MongoDB), this would add real authentication (JWT),
  image storage in a bucket instead of base64 strings, and real-time updates via WebSockets.
