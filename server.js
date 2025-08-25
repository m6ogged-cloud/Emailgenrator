require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

const twilioClient = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Remember to change this to your deployed frontend domain!
app.use(cors({ origin: 'https://emailgen-nishal-1000.netlify.app' })); 
app.use(express.json());

const TO_NUMBER = process.env.TO_NUMBER; 
const FROM_NUMBER = process.env.FROM_NUMBER;

// This new route handles the "Cannot GET /" error.
// It simply confirms the backend is running when you visit the URL in a browser.
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// This route handles help requests from your frontend.
app.post('/api/help', async (req, res) => {
  const {name, email, message} = req.body;
  if (!name || !email || !message) return res.status(400).json({error:"Missing fields"});
  const smsText = `EmailGen Help Request:\nFrom: ${name}\nEmail: ${email}\nMessage:\n${message}`;
  try {
    await twilioClient.messages.create({
      body: smsText,
      from: FROM_NUMBER,
      to: TO_NUMBER
    });
    res.json({ok:true});
  } catch (err) {
    res.status(500).json({error:"SMS sending failed"});
  }
});

// This route will handle requests for new emails, based on the `emailgen-app_Version5.html` file.
app.post('/api/new-email', async (req, res) => {
    // You would add your logic for generating new emails here.
    // For now, it's set up to return a simple response.
    res.json({
        ok: true,
        message: 'This is the endpoint for new emails. Add your logic here!'
    });
});


app.listen(process.env.PORT || 3000, () => {
    console.log(`Server running on port ${process.env.PORT || 3000}`);
});