const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB қосылу
console.log('🔍 MONGODB_URI =', process.env.MONGODB_URI);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      family: 4
    });
    console.log('✅ MongoDB қосылды');
    console.log('📊 Database:', mongoose.connection.name);
  } catch (error) {
    console.error('❌ MongoDB қосылмады:', error.message);
  }
};
connectDB();

// Маршруттарды импорттау
const authRoutes = require('./routes/auth');

// Маршруттарды қолдану
app.use('/api/auth', authRoutes);

// ===== МАТЧ МАРШРУТТАРЫ =====

// Барлық матчтарды алу
app.get('/api/matches', (req, res) => {
  const { city } = req.query;
  
  // Уақытша мысал матчтар
  const matches = [
    {
      _id: '1',
      title: '⚽ Динамо',
      sport: 'football',
      sportType: 'sport',
      city: 'taraz',
      location: 'Орталық стадион',
      time: '20:00',
      maxPlayers: 8,
      currentPlayers: [
        { name: 'Дінмұхаммед' },
        { name: 'Марат' },
        { name: 'Айбек' },
        { name: 'Ерболат' },
        { name: 'Серік' },
        { name: 'Асқар' }
      ],
      price: 0,
      coordinates: { lat: 42.9, lng: 71.37 },
      mapLink: 'https://www.google.com/maps?q=42.9,71.37'
    },
    {
      _id: '2',
      title: '🏀 Almaty Tigers',
      sport: 'basketball',
      sportType: 'sport',
      city: 'almaty',
      location: 'Спорт сарайы',
      time: '19:30',
      maxPlayers: 6,
      currentPlayers: [
        { name: 'Марат' },
        { name: 'Арман' },
        { name: 'Дастан' },
        { name: 'Нұрлан' }
      ],
      price: 500,
      coordinates: { lat: 43.222, lng: 76.851 },
      mapLink: 'https://www.google.com/maps?q=43.222,76.851'
    },
    {
      _id: '3',
      title: '🔥 FF KZ CHAMPIONS',
      sport: 'freefire',
      sportType: 'esport',
      city: 'online',
      location: 'Asia Server',
      time: '21:00',
      maxPlayers: 4,
      currentPlayers: [
        { name: 'Дінмұхаммед' },
        { name: 'Ерасыл' }
      ],
      price: 400,
      coordinates: { lat: 42.9, lng: 71.37 },
      mapLink: 'https://www.google.com/maps?q=42.9,71.37'
    }
  ];
  
  // Қала бойынша сүзгілеу
  if (city && city !== 'all') {
    const filteredMatches = matches.filter(m => m.city === city);
    res.json(filteredMatches);
  } else {
    res.json(matches);
  }
});

// Жаңа матч құру (ОСЫ КОДТЫ ҚОСЫҢЫЗ)
app.post('/api/matches', (req, res) => {
    const { title, sport, city, location, date, time, maxPlayers, price, coordinates, mapLink } = req.body;
    
    const newMatch = {
        _id: Date.now().toString(),
        title: title || 'Жаңа матч',
        sport: sport || 'football',
        sportType: city === 'online' ? 'esport' : 'sport',
        city: city || 'taraz',
        location: location || 'Орталық стадион',
        date: date || new Date().toISOString(),
        time: time || '20:00',
        maxPlayers: parseInt(maxPlayers) || 8,
        currentPlayers: [{ name: 'Дінмұхаммед' }],
        price: parseInt(price) || 0,
        coordinates: coordinates || { lat: 42.9, lng: 71.37 },
        mapLink: mapLink || `https://www.google.com/maps?q=42.9,71.37`
    };
    
    res.status(201).json(newMatch);
});

// Матчқа қосылу
app.post('/api/matches/:id/join', (req, res) => {
  res.json({ message: 'Матчқа қосылдыңыз' });
});

// Тест маршруты
app.get('/', (req, res) => {
  res.json({ 
    message: 'FASTTEAM API жұмыс істеп тұр',
    status: 'online'
  });
});

// API күйін тексеру
app.get('/api/status', (req, res) => {
  res.json({
    server: 'online',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    version: '1.0.0'
  });
});

// 404 қатесі
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Маршрут табылмады' });
});

// Серверді іске қосу
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер http://localhost:${PORT} портында іске қосылды`);
  console.log(`📝 API тестілеу: http://localhost:${PORT}/api/status`);
});