const express = require('express');
const cors = require('cors');
const { AccessToken } = require('livekit-server-sdk');

const app = express();
app.use(cors());
app.use(express.json());

// LiveKit Cloud server URL for reference
// LIVEKIT_URL = wss://talkz-w0mp18nw.livekit.cloud
const LIVEKIT_API_KEY = 'APIRuJbp9Mf8jEk';
const LIVEKIT_API_SECRET = 'KqUOsRjguATzepEzspOShcXFvNLPteB2CtuqO7oqhK9';

// POST /token endpoint to generate a LiveKit token
app.post('/token', async (req, res) => {
  const { room, identity, isHost } = req.body;

  if (!room || !identity) {
    return res.status(400).json({ error: 'room and identity are required' });
  }

  const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
    identity,
  });

  // Add the room as a custom claim for the frontend
  at.metadata = JSON.stringify({ room });

  at.addGrant({
    room,
    roomJoin: true,
    canPublish: !!isHost,
    canPublishData: true,
    canSubscribe: true,
  });

  try {
    const token = await at.toJwt();
    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify({ token }));
  } catch (err) {
    console.error('Error generating token:', err);
    res.status(500).json({ error: 'Failed to generate token' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`LiveKit token server running on port ${PORT}`);
}); 