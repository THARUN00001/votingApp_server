var express = require('express');
const { PrismaClient } = require('../generated/prisma')
var { withAccelerate } = require('@prisma/extension-accelerate')

const Prisma = new PrismaClient().$extends(withAccelerate())

const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
var router = express.Router();
const ejs = require("ejs");
const { text } = require('body-parser');
const { connect } = require('mongoose');
var app = express();

app.set('view engine', 'ejs');



router.post("/", async function (req, res) {
	// const response = Object.entries(req.body)
	// console.log(response);
	// console.log(JSON.stringify(req.body));
	
	console.log(req.body);

	var UserId = req.body[0].UserID;
	var question = Object.values(req.body[1])[0];
	var options = Object.values(req.body[2])

	console.log(UserId);

	var finalOptions = []





	const pollQuestion = await Prisma.poll.create({
		data: {
			isPublished: true, question: question,
			creator: {
				connect: { id: UserId },
			},
		},

	})



	
	var pollID = pollQuestion.id 
console.log(pollID);
	options.forEach((option) => {
		finalOptions.push(
			{
				text: option,pollId: pollQuestion.id
			
			}
		)
	})

	// console.log(JSON.stringify());
	

	const pollOptions = await Prisma.pollOption.createManyAndReturn({
		data: finalOptions

	})





	res.sendStatus(200)
})

module.exports = router;