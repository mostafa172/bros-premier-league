import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Players API
export const getPlayers = async () => {
  const response = await api.get('/api/players');
  return response.data;
};

export const addPlayer = async (name) => {
  const response = await api.post('/api/players', { name });
  return response.data;
};

// Fixtures API
export const getFixtures = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.playerId) params.append('playerId', filters.playerId);
  if (filters.status) params.append('status', filters.status);
  
  const response = await api.get(`/api/fixtures?${params.toString()}`);
  return response.data;
};

export const updateFixtureScore = async (fixtureId, homeScore, awayScore) => {
  const response = await api.put(`/api/fixtures/${fixtureId}/score`, {
    home_score: homeScore,
    away_score: awayScore,
  });
  return response.data;
};

export const generateFixtures = async () => {
  const response = await api.post('/api/fixtures/generate');
  return response.data;
};

// Table API
export const getLeagueTable = async () => {
  const response = await api.get('/api/table');
  return response.data;
};

export default api;
