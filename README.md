# 🛒 E-Commerce Storefront (React)

## 📌 Project Overview

The E-Commerce Storefront is a responsive online shopping application built using React. It allows users to browse products, search for items, filter products by category, view product details, and manage their shopping cart.

The application uses the free **Fake Store API** to fetch real product information and display it dynamically.

## 🎯 Project Objectives

- Build a responsive e-commerce application using React.
- Understand reusable components and props.
- Manage application data using React Hooks.
- Fetch product information from an external API.
- Implement navigation using React Router.
- Manage shopping cart functionality using React state.
- Create a user-friendly shopping experience.

## ✨ Features

### Core Features
- **Product Listing:** Display products with images, titles, prices, and ratings.
- **Product Details:** View complete product information.
- **Add to Cart:** Add products to the shopping cart.
- **Cart Management:** Increase, decrease, and remove products.
- **Cart Badge:** Display the current cart item count.
- **Price Calculation:** Automatically calculate item totals and grand total.
- **Responsive Design:** Compatible with mobile, tablet, and desktop screens.
- **Loading & Error Handling:** Display loading indicators and friendly error messages.
- **Navigation:** Navigate between products, product details, and cart pages.
- **404 Page:** Display a not-found page for invalid routes.

### Additional Features
- Product search by title.
- Category-based filtering.
- Sort products by price (low to high and high to low).
- Save cart data using Local Storage.

## 🛠️ Technologies Used

- **React.js** – Frontend library
- **JavaScript (ES6+)** – Application logic
- **HTML5** – Structure
- **CSS3** – Styling and responsive design
- **React Router DOM** – Page navigation
- **Context API / useState** – State management
- **useEffect** – API data fetching and side effects
- **Fake Store API** – Product data source
- **Git & GitHub** – Version control
- **Vercel / Netlify** – Deployment

## 🌐 API Integration

This project uses the Fake Store API.

**Base URL:** https://fakestoreapi.com

| Endpoint | Description |
|---|---|
| `/products` | Fetch all products |
| `/products/:id` | Fetch a single product |
| `/products/categories` | Fetch all categories |
| `/products/category/:categoryName` | Fetch products by category |

## 📂 Project Structure

```text
ecommerce-storefront/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── Cart.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── CartPage.jsx
│   │   └── NotFound.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── App.css
│
├── index.html
├── package.json
├── .gitignore
└── README.md
```

*Note: Update the folder structure above if your actual project uses different filenames or folders.*

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the project folder**

```bash
cd ecommerce-storefront
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```
**GitHub Repository:** YOUR_GITHUB_REPOSITORY_URL

## 📸 Screenshots

### Desktop View
_Add your desktop screenshot here._

### Mobile View
_Add your mobile screenshot here._

## 📚 Learning Outcomes

Through this project, I gained practical experience in:

- Developing reusable React components.
- Passing data through props.
- Managing state using React Hooks.
- Fetching API data using `fetch()` and `useEffect()`.
- Implementing dynamic routing.
- Managing shopping cart operations.
- Creating responsive user interfaces.
- Using Git and GitHub for version control.
- Deploying React applications.

## 🤖 AI Usage Note

AI tools were used for learning assistance, understanding React concepts, debugging errors, and improving the project structure and documentation. The project implementation was reviewed and understood as part of the learning process.

## 👩‍💻 Project Information

**Project Name:** E-Commerce Storefront

**Project Type:** Individual Project

**Milestone:** Milestone Project 2

**Module:** Module 4 – React

⭐ **Thank you for visiting my project!**