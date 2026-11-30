# CRM Desk: MERN Customer Relationship Management App

A CRM application built with MongoDB, Express.js, React and Node.js. Users create an account, log in, and manage their own list of customers.

## Features

- Register and log in, with passwords hashed using bcrypt and sessions handled with JSON Web Tokens
- Add, view, update and delete customers
- Each user can only see and change their own customers
- Search customers, and filter them by status (Lead, Active, Inactive)
- Validation on both the frontend and the backend, with clear error messages
- Responsive Tailwind CSS interface for phones, tablets and desktops

## Tech stack

| Part | Tools |
| --- | --- |
| Frontend | React, React Router, Tailwind CSS, Axios, Vite |
| Backend | Node.js, Express 5, jsonwebtoken, bcryptjs, cors, dotenv |
| Database | MongoDB with Mongoose |
| Testing | Postman |

## Screenshots

| Login | Customers |
| --- | --- |
| ![Login page](screenshots/login.png) | ![Customer list](screenshots/customers.png) |

| Form validation | Phone view |
| --- | --- |
| ![Validation messages](screenshots/validation.png) | <img src="screenshots/mobile.png" alt="Customer list on a phone" width="260"> |

## Folder structure

```
mern-crm/
├── client/                     React frontend
│   ├── public/
│   ├── src/
│   │   ├── api/                Axios instance and interceptors
│   │   ├── components/         Reusable UI components
│   │   ├── context/            Login state (AuthContext)
│   │   ├── hooks/              useForm, useCustomers
│   │   ├── pages/              Register, Login, Userdata, NotFound
│   │   ├── utils/              Form validation rules
│   │   ├── App.jsx             Routes
│   │   └── index.jsx           Entry point
│   ├── index.html
│   └── vite.config.js
├── server/                     Express backend
│   ├── config/db.js            MongoDB connection
│   ├── controllers/            UserController, CustomerController
│   ├── middleware/             Auth, Validate, ErrorHandler
│   ├── models/                 UserModel, CustomerModel
│   ├── routes/                 UserRoutes, CustomerRoutes
│   ├── utils/patterns.js       Email and phone patterns
│   └── app.js                  Server entry point
├── postman/                    Postman collection
├── screenshots/
├── .env.example                Sample environment variables
├── package.json                Scripts to run both apps
└── README.md
```

## Getting started

### Requirements

- Node.js 22 LTS (or 20.19 and later in the 20.x line)
- MongoDB running on your computer, or a MongoDB Atlas connection string

### 1. Clone and install

```bash
git clone https://github.com/ecsurya012-svg/mern-crm.git
cd mern-crm
npm run install-all
```

### 2. Add environment variables

Copy `.env.example` to `.env` in the project root.

```bash
cp .env.example .env        # Windows Command Prompt: copy .env.example .env
```

| Variable | Purpose | Example |
| --- | --- | --- |
| `PORT` | API port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/crmDB` |
| `JWT_SECRET` | Secret used to sign tokens | a long random string |
| `JWT_EXPIRES_IN` | How long a login lasts | `1d` |
| `CLIENT_URL` | Frontend address allowed by CORS | `http://localhost:5173` |

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Run

```bash
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:5000/api

To run them in separate terminals, use `npm run server` and `npm run client`.

## API reference

Base URL: `http://localhost:5000/api`

Protected routes need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| GET | `/health` | No | Check that the API is running |
| POST | `/users/register` | No | Create an account and receive a token |
| POST | `/users/login` | No | Log in and receive a token |
| GET | `/users/me` | Yes | Get the logged-in user |
| GET | `/customers` | Yes | Fetch all customers |
| GET | `/customers/:id` | Yes | Fetch one customer |
| POST | `/customers` | Yes | Add a customer |
| PUT | `/customers/:id` | Yes | Update the fields that are sent |
| DELETE | `/customers/:id` | Yes | Delete a customer |

### Example: register

```json
POST /api/users/register
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "Test1234"
}
```

### Example: add a customer

```json
POST /api/customers
{
  "name": "Priya Raman",
  "email": "priya@example.com",
  "phone": "9876543210",
  "company": "Raman Textiles",
  "status": "Lead",
  "notes": "Asked for a product demo"
}
```

### Error format

```json
{
  "success": false,
  "message": "Please fix the highlighted fields",
  "errors": { "email": "Enter a valid email address" }
}
```

| Status | Meaning |
| --- | --- |
| 400 | Invalid input, invalid id or broken JSON |
| 401 | Missing, invalid or expired token, or wrong login details |
| 404 | Customer or route not found |
| 409 | Email already in use |
| 413 | Request body too large |
| 500 | Unexpected server error |

## Validation rules

| Field | Rule |
| --- | --- |
| Name | Required, 2 to 50 characters |
| Email | Required, valid format |
| Password | At least 6 characters, with a letter and a number |
| Phone | Required, 10 to 15 digits, optional leading `+` |
| Company | Optional, up to 80 characters |
| Status | `Lead`, `Active` or `Inactive` |
| Notes | Optional, up to 500 characters |

## Testing with Postman

1. Start the server.
2. In Postman, choose **Import** and select `postman/CRM.postman_collection.json`.
3. Run the collection, or send the requests from top to bottom.

The collection has 26 requests covering authentication, CRUD, validation and error cases. It saves the token and customer id automatically.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `Missing environment variables` | Create `.env` in the project root (step 2) |
| `MongoDB connection failed` | Start MongoDB, or check `MONGO_URI` |
| "Cannot reach the server" in the app | Make sure the API is running on port 5000 |
| Port 5000 already in use | Change `PORT` in `.env` and the proxy target in `client/vite.config.js` |

## Author

Surya ([ecsurya012-svg](https://github.com/ecsurya012-svg))
