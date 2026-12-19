const express = require('express');
const app = express();
const PORT = 3000;

const tachesRouter = require('./routes/taches');

app.use(express.json());

app.use('/taches', tachesRouter);

app.get('/', (req, res) => {
    res.send('Hello depuis Express !');
});


app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});