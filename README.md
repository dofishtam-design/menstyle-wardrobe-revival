# MENSTYLE – Men's Fashion E-commerce Website

**MENSTYLE** is a demo e-commerce website for men's fashion, featuring a minimalist shopping interface and essential online shopping workflows.

- **Live Demo:** https://menstyle-wardrobe-revival.lovable.app/
- **GitHub Repository:** https://github.com/dofishtam-design/menstyle-wardrobe-revival

---

## 1. Project Overview

MENSTYLE is a frontend web application designed to simulate an online men's fashion store.

The project focuses on building a responsive user interface and implementing essential e-commerce features, including product browsing, searching, filtering, shopping cart management, checkout validation, and order history.

**Project objectives:**
- Practice modern frontend development with React and TypeScript.
- Build reusable UI components and organize application code.
- Implement product search, filtering, and sorting logic.
- Manage shopping cart state and browser-based data persistence.
- Understand the basic workflow of an e-commerce application.

## 2. Main Features

### 2.1. Product Catalog
- Browse men's clothing, shoes, and accessories.
- View product details, descriptions, prices, sizes, and colors.
- Search products by keyword.
- Filter products by category, size, and price range.
- Sort products by release date and price.

### 2.2. Shopping Cart
- Add products with selected sizes and colors.
- Increase or decrease product quantities.
- Remove individual products.
- Calculate subtotal and shipping fees.
- Persist cart information using browser localStorage.

### 2.3. Checkout
- Enter customer and shipping information.
- Validate required fields and phone number format.
- Calculate shipping fees automatically.
- Create simulated orders.
- Clear the shopping cart after successful order creation.

### 2.4. Account and Order History
- Access the demo account page.
- View previously created orders.
- Review order details, customer information, and totals.
- Persist order history in browser localStorage.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| TypeScript | Static typing and maintainable code |
| TanStack Start | Application framework |
| TanStack Router | File-based routing and navigation |
| Vite 8 | Development server and build tooling |
| Tailwind CSS 4 | Styling and responsive layouts |
| TanStack Query | Data and query state management |
| Radix UI | Accessible UI primitives |
| Lucide React | Icons |
| Vitest | Unit and component testing |
| React Testing Library | Testing React components |
| Oxlint | Code linting |

## 4. Project Structure

```text
menstyle-wardrobe-revival/
├── public/                  # Static files and public assets
├── src/
│   ├── assets/              # Product and category image references
│   ├── components/
│   │   ├── product/         # Product-related components
│   │   ├── site/             # Shared website components
│   │   └── ui/               # Reusable UI components
│   ├── context/
│   │   └── cart-context.tsx  # Shopping cart state management
│   ├── data/
│   │   └── products.ts       # Product and category data
│   ├── hooks/                # Custom React hooks
│   ├── lib/
│   │   ├── cart.ts           # Shopping cart operations
│   │   ├── cart-catalog.ts   # Cart data validation
│   │   ├── catalog.ts        # Product search and filtering logic
│   │   ├── orders.ts         # Checkout and order logic
│   │   └── format.ts         # Formatting utilities
│   ├── routes/
│   │   ├── __root.tsx        # Root application layout
│   │   ├── index.tsx         # Home page
│   │   ├── products.index.tsx # Product listing page
│   │   ├── products.$slug.tsx # Product detail page
│   │   ├── cart.tsx          # Shopping cart page
│   │   ├── checkout.tsx      # Checkout page
│   │   └── account.tsx       # Account and order history
│   ├── test/                 # Automated tests
│   ├── router.tsx            # Router configuration
│   ├── routeTree.gen.ts      # Generated route tree
│   ├── server.ts             # Server entry point
│   └── styles.css            # Global styles
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 5. Application Workflow

The main shopping workflow is:

1. Browse products on the home page or product listing page.
2. Search, filter, or sort products.
3. Select a product and choose available size and color options.
4. Add the selected product to the shopping cart.
5. Review products and quantities in the cart.
6. Enter customer information on the checkout page.
7. Validate information and create a simulated order.
8. View order history on the account page.

### Data Persistence

The application currently uses browser `localStorage` for:
- Shopping cart data (`menstyle:cart`).
- Order history (`menstyle:orders`).

Cart data is validated against the product catalog when loaded, helping prevent invalid or outdated product information from being used.

## 6. Testing

The project includes automated tests using Vitest and React Testing Library.

To run the test suite:

```bash
npm run test
```

To run code linting:

```bash
npm run lint
```

To create a production build:

```bash
npm run build
```

## 7. Installation and Local Development

### Prerequisites

- Node.js
- npm

### Step 1: Clone the repository

```bash
git clone https://github.com/dofishtam-design/menstyle-wardrobe-revival.git
cd menstyle-wardrobe-revival
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## 8. Limitations and Future Improvements

MENSTYLE is currently a frontend demonstration project, not a production-ready e-commerce platform.

**Current limitations:**
- No real user authentication.
- No backend API or centralized database.
- No real payment gateway.
- Shopping cart and order history are stored locally in the browser.
- Checkout creates simulated orders only.

**Potential future improvements:**
- Integrate a backend API and database.
- Implement secure user authentication.
- Integrate online payment services.
- Build an order management system.
- Improve product recommendation and personalization features.

## 9. Deployment

The application is deployed using Lovable.

**Live Website:**  
https://menstyle-wardrobe-revival.lovable.app/

---

## 10. Project Purpose

MENSTYLE was developed as a personal portfolio project to practice frontend engineering, application architecture, state management, data validation, and automated testing.

It demonstrates the implementation of essential e-commerce workflows through a modern React and TypeScript application.
