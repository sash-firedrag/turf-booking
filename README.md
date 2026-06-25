# 🏟️ TurfSpace - Multi-Vendor Turf Booking Platform

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

TurfSpace is a responsive, full-stack, multi-vendor platform designed to bridge the gap between sports enthusiasts and turf owners. Players can seamlessly discover, book, and pay for sports venues, while turf owners can manage their listings, track live availability, and monitor revenue through a dedicated dashboard.

## 🚀 Features

### For Players (End Users)
* **Smart Discovery:** Search turfs by location, sport (Football, Cricket, Tennis), price, and ratings.
* **Live Slot Booking:** Interactive calendar to view real-time availability and prevent double-booking.
* **Direct Checkout:** Instant booking confirmation with integrated payment gateways (Razorpay).
* **Booking Management:** View upcoming matches, past booking history, and download invoices.
* **Mobile-First UI:** A seamless experience on both mobile devices and laptop screens.

### For Turf Owners
* **Listing Management:** Add and edit turf details, upload images, and set custom pricing.
* **Availability Control:** Block slots for maintenance, open slots, and manage holiday schedules.
* **Dashboard & Analytics:** Track today's earnings, monthly revenue trends, and most booked hours.

### For Admins
* **Platform Control:** Verify new turf listings, manage users, and handle disputes.
* **Global Analytics:** Monitor total platform revenue, active users, and popular venues.

---

## 🛠️ Tech Stack

**Frontend:**
* React.js (Functional Components, Hooks)
* React Router v6
* Tailwind CSS (Styling & Responsive Design)
* Axios / TanStack Query (Data Fetching)

**Backend:**
* Node.js & Express.js
* MongoDB & Mongoose
* JSON Web Tokens (JWT) for Authentication

**Integrations & Deployment:**
* **Payments:** Razorpay / Stripe
* **Storage:** Cloudinary (Turf images)
* **Frontend Hosting:** Vercel
* **Backend Hosting:** Render

---

## 💻 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites
* Node.js (v16 or higher)
* MongoDB (Local instance or MongoDB Atlas cluster)
* Git

### Installation

**1. Clone the repository:**
```bash
git clone [https://github.com/your-username/turfspace.git](https://github.com/your-username/turfspace.git)
cd turfspace
