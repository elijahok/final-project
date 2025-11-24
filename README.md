# GreenHubs - Solar Powered Smart Irrigation and Community Climate Hub

A MERN stack application for monitoring and managing solar-powered smart irrigation systems and community climate data.

## Features

- Real-time monitoring of soil moisture levels
- Weather data integration for smart irrigation
- Solar panel performance tracking
- Community climate data visualization
- User authentication and authorization
- Responsive dashboard for all devices

## Tech Stack

- **Frontend**: React.js with TypeScript, Material-UI, Chart.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time Updates**: Socket.io

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/greenhubs.git
   cd greenhubs
   ```

2. Install server dependencies:
   ```bash
   cd server
   npm install
   ```

3. Install client dependencies:
   ```bash
   cd ../client
   npm install
   ```

4. Set up environment variables:
   - Create a `.env` file in the `server` directory
   - Add your configuration (see `.env.example`)

### Running the Application

1. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```

2. Start the frontend development server:
   ```bash
   cd ../client
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
greenhubs/
├── client/               # Frontend React application
│   ├── public/          # Static files
│   └── src/             # React components, pages, etc.
├── server/              # Backend Express application
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   └── server.js        # Express server
├── .gitignore
└── README.md
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
