
var express = require('express');
const { PrismaClient } = require('../generated/prisma')
var { withAccelerate } = require('@prisma/extension-accelerate')

const Prisma = new PrismaClient().$extends(withAccelerate())

const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
var router = express.Router();
const ejs = require("ejs");
var app = express();

app.set('view engine', 'ejs');



router.post('/', async function (req, res, next) {
	const { Name, email, password } = req.body;
	console.log(req.body);
	try {
		console.log("1")
		const userExisting = await Prisma.user.findUnique({ where: { email } })
		console.log("2");

		if (userExisting) {
			console.log("3");

			return res.status(400).json({ error: "User Already Exists" });
		} else {
			console.log("4")
			const hashedPassword = await bcrypt.hash(password, 9)
			const user = await Prisma.user.create({
				data: { name: req.body.name, email: email, passwordHash: hashedPassword }
			});


			// CREATING A JWT

			const token = jwt.sign({ userEmail: user.email, userId: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
			res.cookie('token', token, {
				httpOnly: true,
				secure: process.env.NODE_ENV === 'production', // Only sends over HTTPS in production
				sameSite: 'strict',            // Prevents CSRF
				maxAge: 60 * 60 * 1000         // Matches JWT expiry (1 hour in milliseconds)
			});



			//SEND response along with JWT to user

			return res.status(201).json({
				isRegisteredAndLoggedIn: true,
				token: token,
				User: { id: user.id, email: user.email }
			})


		}

	} catch (err) {
		console.log("5" + err)
		res.status(500).json({ error: "Registration Failed" });
	}


	console.log(req.body);

});







module.exports = router;
