# Todo App with User Authentication

A full-stack Todo application with user authentication, profile management, todo list management, and Cloudinary image upload built with React, Node.js, Express, and MongoDB.

## Features

### 🔐 Authentication
- **User Registration**: Create new accounts with email and password
- **User Login**: Secure authentication with JWT tokens
- **Password Security**: Bcrypt hashing for password protection
- **Session Management**: Persistent login sessions

### 👤 User Profile Management
- **Profile Viewing**: Display user information and account details
- **Profile Editing**: Update name, email, and avatar URL
- **Avatar Support**: Custom profile pictures via URL or file upload
- **Cloudinary Integration**: Direct image upload to Cloudinary
- **Account Information**: Member since and last updated timestamps

### 📝 Todo List Management
- **CRUD Operations**: Create, Read, Update, Delete todos
- **Status Toggle**: Mark todos as complete/incomplete
- **Search Functionality**: Search todos by title
- **Filtering**: Filter by All, Active, Completed, or Overdue todos
- **Date Support**: Add due dates to todos with overdue detection
- **Real-time Updates**: Immediate UI updates after operations
- **Responsive Design**: Works on desktop and mobile devices

### 🎨 User Interface
- **Modern Design**: Material-UI components with custom theme
- **Responsive Layout**: Mobile-first design approach
- **Navigation**: Easy switching between todos and profile
- **Error Handling**: User-friendly error messages
- **Loading States**: Visual feedback during operations

## Backend API Structure

### Authentication Endpoints
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/upload-avatar` - Upload profile image to Cloudinary

### Todo Endpoints
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

## Project Structure

```
Todo/
├── Backend/
│   ├── config/
│   │   └── cloudinary.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   └── upload.js
│   ├── models/
│   │   ├── user.js
│   │   └── task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── package.json
│   └── server.js
├── Frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── auth.js
│   │   │   └── todos.js
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Navigation.jsx
│   │   │   ├── TodoList.jsx
│   │   │   └── UserProfile.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Cloudinary account (for image uploads)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the Backend directory with:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

4. **Start the backend server:**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd Frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app will run on `http://localhost:5173`

### Cloudinary Setup

1. **Create a Cloudinary account:**
   - Go to [cloudinary.com](https://cloudinary.com)
   - Sign up for a free account

2. **Get your credentials:**
   - Go to your Cloudinary Dashboard
   - Copy your Cloud Name, API Key, and API Secret

3. **Add to environment variables:**
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

## Usage

1. **Open the application** in your browser at `http://localhost:5173`

2. **Create an account** or **login** with existing credentials

3. **Manage your profile:**
   - View account information
   - Edit profile details
   - Upload profile image by clicking the camera icon
   - Update avatar URL manually
   - Logout when done

4. **Manage your todos:**
   - Add new todos with optional due dates
   - Mark todos as complete/incomplete
   - Edit todo titles and dates
   - Delete todos
   - Search and filter todos
   - View overdue todos

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Cloudinary** - Image upload and storage
- **Multer** - File upload handling

### Frontend
- **React** - UI library
- **Material-UI** - Component library
- **Axios** - HTTP client
- **Vite** - Build tool
- **React Hooks** - State management

## API Documentation

### Authentication

#### Register User
```http
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "avatar": "https://example.com/avatar.jpg"
}
```

#### Upload Profile Image
```http
POST /api/auth/upload-avatar
Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
- image: [image file]
```

### Todos

#### Get All Todos
```http
GET /api/todos
```

#### Create Todo
```http
POST /api/todos
Content-Type: application/json

{
  "title": "Buy groceries",
  "dueDate": "2024-12-31"
}
```

#### Update Todo
```http
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Buy groceries",
  "completed": true,
  "dueDate": "2024-12-31"
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
```

## Security Features

- **Password Hashing**: All passwords are hashed using bcrypt
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for secure cross-origin requests
- **File Upload Security**: Image type and size validation
- **Error Handling**: Comprehensive error handling and user feedback

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE). 