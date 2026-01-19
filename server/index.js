import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

// Load environment variables FIRST
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint (useful for debugging)
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Boston Bite Planner API is running',
    yelpKeyConfigured: !!process.env.YELP_API_KEY 
  });
});

// Yelp search endpoint
app.get('/api/search', async (req, res) => {
  try {
    const { 
      term = 'restaurants', 
      location = 'Boston, MA', 
      categories, 
      limit = 20 
    } = req.query;

    // Validate required env var
    if (!process.env.YELP_API_KEY) {
      console.error('Missing YELP_API_KEY in environment variables');
      return res.status(500).json({ 
        error: 'Server configuration error: Yelp API key is missing. Please add YELP_API_KEY to your .env file.' 
      });
    }

    const params = {
      term,
      location,
      limit: Number(limit),
      ...(categories && { categories })
    };

    console.log(`[SEARCH] Requesting Yelp: term=${term}, location=${location}, limit=${limit}`);

    const response = await axios.get('https://api.yelp.com/v3/businesses/search', {
      headers: {
        Authorization: `Bearer ${process.env.YELP_API_KEY}`
      },
      params
    });

    res.json(response.data);
  } catch (error) {
    console.error('Yelp API Error:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status
    });

    const status = error.response?.status || 500;
    const message = error.response?.data?.error?.description || 'Failed to fetch restaurants from Yelp';

    res.status(status).json({ 
      error: message,
      details: error.message 
    });
  }
});

// Get single restaurant details
app.get('/api/restaurant/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!process.env.YELP_API_KEY) {
      return res.status(500).json({ 
        error: 'Yelp API key not configured' 
      });
    }

    const response = await axios.get(`https://api.yelp.com/v3/businesses/${id}`, {
      headers: {
        Authorization: `Bearer ${process.env.YELP_API_KEY}`
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Yelp Restaurant Error:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status
    });

    res.status(error.response?.status || 500).json({ 
      error: 'Failed to fetch restaurant details',
      details: error.response?.data?.error?.description || error.message 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Boston Bite Planner Server running on http://localhost:${PORT}`);
  console.log(`📍 Endpoints: /api/health, /api/search, /api/restaurant/:id`);

  if (!process.env.YELP_API_KEY) {
    console.warn('⚠️  WARNING: YELP_API_KEY is missing!');
    console.warn('   Add it to your .env file and restart the server.');
  } else {
    console.log('✅ Yelp API key is configured');
  }
});