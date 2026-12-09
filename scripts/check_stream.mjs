import https from 'https';

function fetchFollow(url) {
  https.get(url, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      console.log('Redirecting to:', res.headers.location);
      fetchFollow(res.headers.location);
      return;
    }
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('Final Status:', res.statusCode);
      const scripts = data.match(/https?:\/\/[^\s"']+/gi) || [];
      const interesting = scripts.filter(u => u.includes('.mp3') || u.includes('.m3u8') || u.includes('zeno') || u.includes('stream') || u.includes('live'));
      console.log('Matches:', interesting);
    });
  });
}

fetchFollow('https://indiabible.radio/gujarati');
