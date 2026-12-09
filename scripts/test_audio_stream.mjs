import https from 'https';

const req = https.get('https://gains.reviveradio.net/proxy/gujaratibible?mp=/stream', (res) => {
  console.log('Audio Stream Status:', res.statusCode);
  console.log('Content-Type:', res.headers['content-type']);
  res.on('data', (chunk) => {
    console.log('Received audio stream chunk of bytes:', chunk.length);
    req.destroy(); // Got stream, close
  });
});
req.on('error', (e) => console.log('Err:', e.message));
