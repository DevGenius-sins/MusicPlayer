const express = require('express');
const ytmusic = require('ytmusic-api').default;
const app = express();
const PORT = 3001;

app.use(express.json());

// Initialize YTMusic instance
const yt = new ytmusic();
await yt.initialize();

// Search endpoint
app.get('/search', async (req, res) => {
  try {
    const results = await yt.search(req.query.q);
    res.json(results.filter(item => item.type === 'song'));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get streaming URL
app.get('/stream/:videoId', async (req, res) => {
  try {
    const url = await yt.getStreamUrl(req.params.videoId);
    res.json({ url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));