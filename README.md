# Boston Bite Planner MVP

A modern web application for discovering restaurants in Boston and planning your meals. Built with React, Vite, and Express, powered by the Yelp API.

## Features

- 🔍 **Restaurant Search**: Search for restaurants by name, cuisine, or location
- ⭐ **Favorites**: Save your favorite restaurants for quick access
- 📅 **Meal Planning**: Plan your breakfast, lunch, and dinner
- 🗺️ **Location-Based**: Find restaurants near you in Boston
- 💡 **Modern UI**: Beautiful, responsive interface with smooth animations

## Tech Stack

- **Frontend**: React 18, Vite
- **Backend**: Express.js, Node.js
- **API**: Yelp Fusion API
- **Styling**: Custom CSS with modern design
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Yelp API Key ([Get one here](https://www.yelp.com/developers/v3/manage_app))

### Installation

1. Clone the repository or extract the files

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

4. Add your Yelp API key to the `.env` file:
```
YELP_API_KEY=your_yelp_api_key_here
PORT=3001
```

### Running the Application

#### Development Mode

Run both the client and server concurrently:
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

#### Production Mode

Build the frontend:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## Project Structure

```
boston-bite-planner/
├── src/
│   ├── App.jsx          # Main React component
│   ├── App.css          # Styling
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── server/
│   └── index.js         # Express backend server
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies
├── .env.example         # Environment variables template
└── README.md           # This file
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/search?term=pizza&location=Boston,MA` - Search restaurants
- `GET /api/restaurant/:id` - Get restaurant details

## How to Use

1. **Search Restaurants**: 
   - Enter a search term (e.g., "pizza", "sushi")
   - Select a location (default: Boston, MA)
   - Choose a cuisine type (optional)
   - Click "Search"

2. **Add to Favorites**:
   - Click the heart icon on any restaurant card
   - View all favorites in the sidebar

3. **Plan Your Meals**:
   - Click "Breakfast", "Lunch", or "Dinner" buttons
   - View your meal plan in the sidebar
   - Remove meals by clicking the × button

## Development

### Available Scripts

- `npm run dev` - Run both frontend and backend in development mode
- `npm run dev:client` - Run only the frontend
- `npm run dev:server` - Run only the backend
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `YELP_API_KEY` | Your Yelp Fusion API key | Yes |
| `PORT` | Backend server port (default: 3001) | No |

## Getting a Yelp API Key

1. Visit [Yelp Developers](https://www.yelp.com/developers/v3/manage_app)
2. Create an account or log in
3. Create a new app
4. Copy your API Key
5. Add it to your `.env` file

## Troubleshooting

### "Yelp API key not configured" error
- Make sure you've created a `.env` file
- Verify your API key is correct
- Restart the server after adding the API key

### Port already in use
- Change the `PORT` in your `.env` file
- Or kill the process using the port:
  ```bash
  # On Mac/Linux
  lsof -ti:3001 | xargs kill -9
  
  # On Windows
  netstat -ano | findstr :3001
  taskkill /PID <PID> /F
  ```

## Future Enhancements

- [ ] User authentication
- [ ] Save meal plans to database
- [ ] Share meal plans with friends
- [ ] Restaurant reviews and ratings
- [ ] Map integration
- [ ] Mobile app version

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions, please open an issue in the repository.

---

Made with ❤️ for Boston food lovers
