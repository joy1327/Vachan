import http from 'http';

http.get('http://gains.reviveradio.net:8000/gujaratibible', (res) => {
  console.log('HTTP 8000 Status:', res.statusCode, res.headers['content-type']);
  res.on('data', chunk => {
    console.log('Stream chunk length:', chunk.length);
    process.exit(0);
  });
}).on('error', e => console.log('HTTP 8000 Err:', e.message));
