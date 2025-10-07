const express = require('express');
const path = require('path');

const app = express();

// Parse JSON request bodies
app.use(express.json());

// Mount user routes
const userRouter = require('./routes/users');
app.use('/api/v1/user', userRouter);

/*
- Create new html file named home.html in the project root
- Return home.html page to client on GET /home
*/
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});

// (Optional) 404 handler for unknown routes
app.use((req, res, next) => {
  return res.status(404).json({ status: false, message: 'Not Found' });
});

/*
Error handling middleware
- Return 500 page with message "Server Error"
*/
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Server Error');
});

const PORT = process.env.port || process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log('Web Server is listening at port ' + PORT);
});