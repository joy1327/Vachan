const https = require('https');

https.get('https://indiabible.radio/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const urls = data.match(/https?:\/\/[^\s"']+/gi) || [];
    const streams = urls.filter(u => u.includes('stream') || u.includes('audio') || u.includes('mp3') || u.includes('zeno') || u.includes('icecast'));
    console.log('Streams found:', streams.slice(0, 10));
  });
}).on('error', err => console.log('Err:', err.message));
