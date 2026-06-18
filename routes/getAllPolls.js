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

router.post("/", async function(req, res){
	const userId = req.user.userId;
	console.log("User ID:");
	
	console.log(userId);
	
	const allPolls = await Prisma.poll.findMany({
		where: 
		{creatorId : userId},
		include: {options: true}
	});

	
			return res.status(200).json({
				isRegisteredAndLoggedIn: true,
				result: allPolls
			})
})

module.exports = router;