
let express = require('express');
let app = express();
let port = 3000;
let dotenv = require('dotenv');
let  mongoose = require('mongoose');
let connectDB = require('./src/db/db.js');
let userRoutes = require('./src/routes/authroutes.js');


app.use(express.json());
 dotenv.config();


    port = process.env.PORT || 3000;






app.get('/', (req, res) => {
  res.send('Hello, World!');
});



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});