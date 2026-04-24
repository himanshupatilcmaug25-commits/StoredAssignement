# Store Rating Assessment System

A full-stack web application for store rating and assessment with user authentication and role-based access control.

## Features

- **User Authentication**: Secure login and registration system
- **Role-based Access Control**: Admin, Store Owner, and Regular User roles
- **Store Management**: Store owners can manage their stores
- **Rating System**: Users can rate and review stores
- **Admin Dashboard**: Administrative controls and oversight
- **Responsive Design**: Modern UI built with React and Tailwind CSS

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS 4
- React Router DOM
- Axios for API calls
- Lucide React for icons

### Backend
- Node.js
- Express.js
- MySQL with Sequelize ORM
- JWT Authentication
- bcryptjs for password hashing
- CORS support

## Project Structure

```
store-rating-assessment/
├── backend/                 # Node.js/Express backend
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middlewares/        # Authentication middleware
│   ├── models/            # Sequelize models
│   ├── routes/            # API routes
│   ├── server.js          # Main server file
│   └── seed.js            # Database seeding
├── frontend/               # React frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context
│   │   ├── pages/         # Page components
│   │   └── assets/        # Images and icons
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MySQL Server
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with your database credentials:
   ```
   DB_NAME=store_rating_db
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_HOST=127.0.0.1
   PORT=5000
   JWT_SECRET=your_jwt_secret_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:5000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Stores
- `GET /api/stores` - Get all stores
- `POST /api/stores` - Create new store (Store Owner only)
- `PUT /api/stores/:id` - Update store (Store Owner only)
- `DELETE /api/stores/:id` - Delete store (Store Owner only)

### Ratings
- `GET /api/ratings/store/:storeId` - Get ratings for a store
- `POST /api/ratings` - Submit rating (Authenticated users)
- `PUT /api/ratings/:id` - Update rating (Rating owner only)

### Admin
- `GET /api/admin/users` - Get all users (Admin only)
- `GET /api/admin/stores` - Get all stores (Admin only)
- `DELETE /api/admin/users/:id` - Delete user (Admin only)

## Database Schema

The application uses MySQL with the following main tables:
- `Users` - User accounts with roles
- `Stores` - Store information
- `Ratings` - User ratings and reviews

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.