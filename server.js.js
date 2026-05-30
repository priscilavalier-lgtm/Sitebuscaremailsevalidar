const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const app = express();
app.use(express.json());

app.post('/api/varrer', async (req, res) => {
  const { url } = req.body;
  try {
    const { data } = await axios.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const $ = cheerio.load(data);
    const regexEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const emails = $('body').text().match(regexEmail) || [];
    res.json({ email: emails.length > 0 ? [...new Set(emails)].join(', ') : 'Não encontrado' });
  } catch (error) {
    res.json({ email: 'Erro ao acessar site' });
  }
});

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));