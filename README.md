# Fakestore React Application

This is a simple e-commerce application built with ReactJS that allows users to browse products from the Fake Store API, add them to a shopping cart, and manage the items in the cart.

## Features

- **Product Listing:** Fetches and displays a list of products from the Fake Store API.
- **Product Details:** Each product card shows the product image, title, and price.
- **Add to Cart:** Users can add products to their shopping cart.
- **Shopping Cart Modal:** A modal displays the items in the cart, the total price, and allows users to remove items.
- **Responsive Design:** The application is designed to be responsive and work on both desktop and mobile devices.
- **Toast Notifications:** Provides feedback to the user when items are added or removed from the cart, or if an item is already in the cart.

## Tech Stack

- **ReactJS:** For building the user interface.
- **JavaScript:** For the application logic.
- **Tailwind CSS:** For styling the application.
- **Axios:** For making API requests to the Fake Store API.
- **React Hot Toast:** For displaying notifications.

## Getting Started

### Prerequisites

- Node.js and npm (or yarn) installed on your machine.

### Installation

1.  Clone the repository:
    ```sh
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```sh
    cd Fakestore
    ```
3.  Install the dependencies:
    ```sh
    npm install
    ```

### Running the Application

To start the development server, run:

```sh
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is busy).

## Project Structure

```
Fakestore/
├── public/
├── src/
│   ├── components/
│   │   ├── CartModal.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   └── SkeletonCard.jsx
│   │   └── SkeletonProductList.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
└── README.md
```