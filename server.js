const express = require("express");
const morgan = require("morgan");
const travelRoutes = require('./routes/travelRoutes');
const app = express();

app.use(morgan('dev'));
app.use(travelRoutes);

app.listen(3000, () => console.log("Running on port 3000"));   