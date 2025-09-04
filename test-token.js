const { AccessToken } = require('livekit-server-sdk');

const LIVEKIT_API_KEY = 'APIRuJbp9Mf8jEk';
const LIVEKIT_API_SECRET = 'KqUOsRjguATzepEzspOShcXFvNLPteB2CtuqO7oqhK9';

async function main() {
  const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
    identity: 'testuser',
  });
  at.addGrant({
    room: 'quickstart-room',
    roomJoin: true,
    canPublish: true,
    canPublishData: true,
    canSubscribe: true,
  });
  try {
    const token = await at.toJwt();
    console.log('Generated token:', token);
  } catch (err) {
    console.error('Error generating token:', err);
  }
}

main(); 