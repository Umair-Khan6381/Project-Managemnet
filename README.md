# ShopZone - E-Commerce Platform

A production-ready, full-stack e-commerce web application built with React.js (frontend) and Node.js + Express (backend).

## 🚀 Features

### User Features
- User Registration & Login (JWT-based authentication)
- View product listings with filtering and search
- Product details page
- Add to cart with quantity management
- Checkout functionality with shipping/payment steps
- Order history
- User profile management

### Admin Features
- Admin dashboard with analytics
- Add/Edit/Delete products
- Manage users
- View all orders
- Update order status

### Technical Features
- RESTful API architecture
- JWT Authentication with role-based access
- MongoDB database
- Docker containerization
- Production deployment configuration
- Responsive design (mobile-first)
- Modern UI/UX with Material UI

## 🛠 Tech Stack

### Frontend
- React.js (latest stable version)
- React Router v6
- Material UI (MUI)
- Axios for API integration
- React Toastify for notifications

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

### DevOps
- Docker (separate containers for frontend & backend)
- Docker Compose
- Nginx (optional reverse proxy)
- Environment variable configuration

## 📁 Project Structure

```
shopzone/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Header.js
│   │   │   │   └── Footer.js
│   │   │   └── admin/
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Products.js
│   │   │   ├── ProductDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Profile.js
│   │   │   ├── Orders.js
│   │   │   ├── OrderDetail.js
│   │   │   ├── About.js
│   │   │   ├── Contact.js
│   │   │   └── admin/
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── theme.js
│   └── package.json
├── docker-compose.yml
├── Dockerfile.backend
├── Dockerfile.frontend
└── README.md
```

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- Docker (optional)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd shopzone
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd frontend
npm install
```

4. **Configure environment variables**

Create `.env` file in backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shopzone
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
```

5. **Start the development servers**

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend
npm start
```

### Using Docker

```bash
docker-compose up --build
```

## 📱 Pages

| Route | Description | Auth Required |
|-------|-------------|---------------|
| `/` | Home page | No |
| `/products` | Product listing | No |
| `/products/:slug` | Product details | No |
| `/about` | About us | No |
| `/contact` | Contact us | No |
| `/cart` | Shopping cart | No |
| `/login` | User login | No |
| `/register` | User registration | No |
| `/checkout` | Checkout | Yes |
| `/profile` | User profile | Yes |
| `/orders` | Order history | Yes |
| `/orders/:id` | Order details | Yes |
| `/admin` | Admin dashboard | Admin |
| `/admin/products` | Manage products | Admin |
| `/admin/orders` | Manage orders | Admin |
| `/admin/users` | Manage users | Admin |

## 🔐 User Roles

- **User**: Can browse products, add to cart, checkout, view orders
- **Admin**: Full access to all features including admin dashboard

Default admin credentials:
- Email: admin@shopzone.com
- Password: admin123

## 🎨 UI/UX Features

- Modern, responsive design (mobile-first)
- Consistent color theme
- Clean typography
- Proper spacing and layout
- Smooth navigation
- Loading states & error handling
- Toast notifications
- SEO-friendly structure

## 🚀 Deployment

### AWS EC2 Deployment

1. **Launch EC2 instance**
   - Choose Ubuntu Server 20.04 LTS
   - Configure security groups (HTTP, HTTPS, SSH)

2. **Install Docker**
```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose
sudo usermod -aG docker $USER
```

3. **Clone and build**
```bash
git clone <repository-url>
cd shopzone
docker-compose up -d
```

4. **Configure Nginx (optional)**
```bash
sudo apt-get install nginx
sudo nano /etc/nginx/sites-available/default
```

5. **Set up SSL with Let's Encrypt**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

## 📦 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:productId` - Update quantity
- `DELETE /api/cart/:productId` - Remove item

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (admin)

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@shopzone.com or open an issue in the repository.
