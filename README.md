# Bloom & Box — Mini Gift Shop

A small, modern, responsive online gift shop where visitors can browse gift
products by category, view product details, sign in with Google, and save
favorites.

## Project Overview

Bloom & Box is a single-page gift shop app built for the "Mini Gift Shop"
brief. It includes:

- A landing page with a navbar, hero section, and featured categories
  (Birthday, Anniversary, Personalized, Gifts for Him, Gifts for Her)
- A product grid of 10 gift-tag styled product cards (image, name,
  description, price, category, favorite button, "View Details")
- A dedicated product details page with a large image, full description,
  price, category, and an "Add to Favorites" action
- Firebase Google Authentication — sign in, view your profile photo and
  name in the navbar, and log out
- A Favorites page listing everything you've saved, synced to your account
  via Firestore (with a local, per-browser fallback for guests)
- A fully responsive layout for mobile, tablet, and laptop screens

## Technologies Used

- **React 19** + **TypeScript**
- **Vite** (build tool / dev server)
- **Tailwind CSS v4** for styling
- **React Router DOM** for routing (`/`, `/product/:productId`, `/favorites`)
- **Firebase Authentication** (Google sign-in)
- **Firebase Firestore** (per-user favorites storage)

## Project Structure

```
src/
  components/     Navbar, HeroSection, CategoryCard, ProductCard,
                   FavoriteButton, LoginButton, UserProfile, Footer
  pages/          Home, ProductDetails, FavoritesPage
  context/        AuthContext, FavoritesContext
  firebase/       config.ts (Firebase initialization)
  data/           products.ts (product + category data)
  types/          product.ts (shared TypeScript types)
```

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Firebase project

1. Go to the [Firebase console](https://console.firebase.google.com/) and
   create a new project.
2. Under **Build → Authentication → Sign-in method**, enable **Google** as
   a sign-in provider.
3. Under **Build → Firestore Database**, create a database (start in
   production mode) and publish the security rules in `firestore.rules`
   (included in this repo) so each signed-in user can only read/write their
   own favorites document.
4. Under **Project settings → General → Your apps**, add a Web app and
   copy the config values.

### 3. Configure environment variables

Copy `.env.example` to `.env` and fill in the values from step 2:

```bash
cp .env.example .env
```

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

### 4. Run the app locally

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

> Note: for Google sign-in to work, add `localhost` (already included by
> default) and your deployed domain to **Authentication → Settings →
> Authorized domains** in the Firebase console.

### 5. Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

### 6. Deploy

The `dist/` folder produced by `npm run build` can be deployed to any
static host, for example:

- **Firebase Hosting**: `firebase init hosting` → set `dist` as the public
  directory → `firebase deploy`
- **Vercel**: `vercel` (framework preset: Vite)
- **Netlify**: drag-and-drop the `dist` folder, or connect the GitHub repo
  with build command `npm run build` and publish directory `dist`

Remember to add the same `VITE_FIREBASE_*` environment variables in your
hosting provider's dashboard, and add your deployed domain to Firebase's
authorized domains list.

## Notes

- Product images use placeholder photography (picsum.photos) — swap the
  `image` field in `src/data/products.ts` for your own product photography
  when you're ready to launch.
- Favorites are stored in Firestore per signed-in user, and fall back to
  `localStorage` for guests or if Firestore is temporarily unreachable, so
  the app stays usable even before Firestore rules are fully configured.
