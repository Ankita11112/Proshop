# ProShop

> A React storefront with cart, multi-step checkout, dark mode and an admin panel.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB&style=for-the-badge) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white&style=for-the-badge) ![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?logo=redux&logoColor=white&style=for-the-badge) ![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-41E0FD?logo=reactbootstrap&logoColor=black&style=for-the-badge) ![Material UI](https://img.shields.io/badge/Material_UI-007FFF?logo=mui&logoColor=white&style=for-the-badge)

## Overview

ProShop is the frontend of a MERN e-commerce store. It talks to the [ProShop API](https://github.com/Ankita11112/Proshopapi) for products, cart, orders and users.

## Features

- Home page with product carousel and product grid
- Single product page
- Cart with quantity updates
- Multi-step checkout: personal info, address and payment (card or UPI forms)
- Register, login and profile screens
- Admin panel for orders, products and users
- Dark mode toggle
- State managed with Redux Toolkit slices

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React, Vite, React Router |
| State | Redux Toolkit |
| UI | React Bootstrap, Material UI, styled-components, SweetAlert2 |
| Forms | Formik |

## Getting started

```bash
git clone https://github.com/Ankita11112/Proshop.git
cd Proshop
npm install
npm run dev
```

Start the [ProShop API](https://github.com/Ankita11112/Proshopapi) first so the store has data to load.

## Project structure

```text
src/
  components/   Navbar, Carousel, Product, CartItem, checkout forms
  screens/      Home, SingleProduct, Cart, Checkout, Login, Register, Profile
  screens/adminPanel/   OrderPanel, ProductPanel, UserPanel
  slices/       Cart, Product, SingleProduct, User
  store.js
```

## Author

**Ankita** · MERN Stack Developer  
[GitHub](https://github.com/Ankita11112) · [LinkedIn](https://www.linkedin.com/in/ankita-5a405a218/)

If you found this project useful, consider giving it a star.
