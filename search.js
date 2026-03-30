const https = require('https');

https.get('https://html.duckduckgo.com/html/?q=Google+TurboQuant', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const matches = data.match(/<a class="result__url" href="([^"]+)">([^<]+)<\/a>/g);
    if (matches) {
      matches.slice(0, 5).forEach(m => console.log(m));
    } else {
      console.log('No results found or blocked.');
    }
  });
}).on('error', (e) => {
  console.error(e);
});
