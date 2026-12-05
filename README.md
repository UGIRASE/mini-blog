# Miniblog

A React, Vite, Firebase Authentication, and Cloud Firestore blog.

## Run locally

1. Copy `.env.example` to `.env.local`.
2. Fill in the Firebase Web app settings from **Firebase Console → Project settings → Your apps**. The local example configuration is for project `blog-a0408`.
3. In Firebase Console, enable **Authentication → Sign-in method → Email/Password**.
4. Create the project's `(default)` Cloud Firestore database. No service-account key or paid billing is needed for this browser app.
5. Publish the contents of `firestore.rules` in **Firestore Database → Rules**.
6. Run `npm install`, `npm run dev`, then open the URL Vite prints.

The web app configuration belongs in environment variables. `.env.local` is ignored by Git. These values identify the Firebase web app; they are not server credentials. Never put a service-account key in this frontend.

## Build checks

- `npm run lint`
- `npm run build`

## Data model

Posts are stored in the `posts` collection with `title`, `content`, `author`, `authorId`, and server-generated `createdAt` fields. Updates add `updatedAt`. User profile documents are stored at `users/{uid}`. Firestore rules require authentication to read posts and permit edits/deletes only for the post owner.

If a write remains pending, confirm that the selected Firebase project ID matches `.env.local`, that the `(default)` database exists in that project, that the browser can reach `firestore.googleapis.com`, and that the published rules allow the operation. Successful publishing waits for Firestore's `addDoc` acknowledgement; the UI does not claim success before it arrives.
