# useFetch — Custom Hook for API Data Fetching

A React project demonstrating how to build and use a custom hook for fetching data from a REST API.

---

## 🚀 Features

- ✅ Reusable `useFetch` hook that accepts any API URL
- ✅ Handles `loading`, `error`, and `data` states
- ✅ Proper HTTP error handling using `response.ok`
- ✅ Responsive product grid using CSS Grid
- ✅ Clean `ProductCard` component with image, title, and price

---

## 🛠️ Tech Stack

- **React** (Vite)
- **JavaScript**
- **CSS**

---

## 🪝 Hooks Used

| Hook | Purpose |
|---|---|
| `useState` | Manages `data`, `loading`, `error` states |
| `useEffect` | Triggers fetch when component mounts |
| `useCallback` | Prevents unnecessary re-fetches |

---

## 📁 Project Structure

```
src/
├── hooks/
│   └── useFetch.js
├── components/
│   ├── ProductList.jsx
│   └── ProductCard.jsx
└── styles/
    └── ProductCard.css
```

---

## 🔗 API

[Escuela JS Fake Store API](https://api.escuelajs.co/api/v1/products)

---

## ⚙️ Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

---

## 📸 Usage

```js
const { data, loading, error } = useFetch("https://api.escuelajs.co/api/v1/products")
```