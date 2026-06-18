const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    // This tells the browser to delete the 'auth_token' cookie
	console.log("Logout1");
	
  res.clearCookie('token', {
        path: '/',                     // Ensure this matches your login setting
        httpOnly: true,                // MUST be present if set during login
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    });
    
    return res.status(200).json({ message: "Logged out successfully" });
});

module.exports = router;