# Star Wars Character Explorer

A modern, responsive React application that fetches and displays Star Wars characters using the [SWAPI](https://swapi.info/).

## 🚀 Features

- **Character Grid:** Displays characters with random pictures and elegant CSS3 image loading animations.
- **Pagination:** Handles fetching and paginating results seamlessly.
- **Premium UI/UX:** Awwwards-style shimmering skeletons for data fetching and image loading.
- **Character Modal:** Click any character to view detailed stats (Height, Mass, Birth Year) along with their **Homeworld** data (Terrain, Climate, Residents).
- **Species Styling:** Cards are dynamically colored based on the character's species.
- **Search:** Real-time search to filter characters by name.
- **JWT Authentication UI:** Fake JWT authentication mock-up with a sleek login modal.

## 🛠 Tech Stack

- **React 18** (Vite)
- **TypeScript**
- **Tailwind CSS** (for styling)
- **React Query** (for data fetching and caching)
- **React Loading Skeleton** (for premium shimmer states)
- **React Icons**

## 📸 Screenshots

*(Replace these placeholders with your actual screenshots)*

![Homepage / Character Grid](./screenshot1.png)
![Character Details Modal](./screenshot2.png)
![Login Modal](./screenshot3.png)

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📝 Assignment Requirements Checklist

- [x] Fetch characters from `/people`
- [x] Implement pagination
- [x] Add a simple loader and error state
- [x] Display a card with name and random picture
- [x] Color cards based on species
- [x] Add hover animations to cards
- [x] Character details modal (Name, Height, Mass, Created Date, Films, Birth Year)
- [x] Fetch and display Homeworld info in the modal
- [x] Search filter by name (Brownie Point)
- [x] Fake JWT Authentication UI (Brownie Point)
- [ ] Integration Tests (Optional)
- [ ] Filtering by Homeworld/Film/Species (Optional)
