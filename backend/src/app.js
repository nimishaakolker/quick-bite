const express = require('express');

const app = express();
const authRoutes = require("./routes/auth.routes");

const cookieParser = require('cookie-parser');

app.use(express.json());
app.use(cookieParser);

app.get('/', ()=>{
    console.log("Hello World ");
} )

app.use('/api/auth', authRoutes);

module.exports = app;