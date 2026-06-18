var express = require('express');
const { PrismaClient } = require('../generated/prisma')
var { withAccelerate } = require('@prisma/extension-accelerate');
const { route } = require('./discoverPolls');

const Prisma = new PrismaClient().$extends(withAccelerate())


var router = express.Router();
var app = express();

app.set('view engine', 'ejs');

//NO USE OF THIS PAGE

//  router.get("/:pollID", async (req, res)=>{
// 	const pollID = parseInt(req.params.pollID);


// 	const pollDetails= await Prisma.poll.findUnique({
// 		where: {
// 			id: pollID
// 		},			include:{
// 				options:true
// 			}
// 	});
	
// 	console.log(pollDetails);
	



// })


module.exports = router;