# Form App

## Overview
Form App is a full-stack application designed to handle form submissions efficiently. It includes a backend built with Node.js and Prisma, and a frontend powered by Vite and React. The application is containerized using Docker for seamless deployment and scalability.

## Features
- **User Authentication**: Secure login and registration system.
- **Form Management**: Create, update, and delete forms.
- **File Uploads**: Upload and manage files associated with form submissions.
- **Email Notifications**: Notify users upon successful form submissions.
- **Dockerized Setup**: Simplified deployment using Docker Compose.

## Project Structure
```
form-app/
├── backend/
│   ├── prisma/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   ├── public/
│   ├── vite.config.ts
│   └── package.json
└── docker-compose.yml
```

## Setup

### Prerequisites
- Node.js (v16 or later)
- Docker

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/edasevar/form-app.git
   cd form-app
   ```
2. Install dependencies for both backend and frontend:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

### Running the Application
1. Start the services using Docker Compose:
   ```bash
   docker-compose up
   ```
2. Access the frontend at `http://localhost:3000` and the backend at `http://localhost:4000`.

### Environment Variables
Create a `.env` file in the `backend` directory with the following variables:
```
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
EMAIL_SERVICE_API_KEY=your_email_service_api_key
```

## Contributing
Feel free to submit issues and pull requests. For major changes, please open an issue first to discuss what you would like to change.

## License
This project is licensed under the MIT License.
