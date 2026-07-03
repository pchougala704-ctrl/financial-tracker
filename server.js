const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const transactionsRouter = require('./routes/transactions');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/transactions', transactionsRouter);

app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
