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


	
	console.log("///////////////");
	

// const allVotes = await Prisma.vote.findMany({
//   where: {
//     option: {
//       id: {in : req.body}
//     }
//   },
//   include: {
//     user: true,
//     option: {
//       include: {
//         poll: {
//           include: {
//             options: {
//               include: {
//                 votes: true
//               }
//             }
//           }
//         }
//       }
//     }
//   }
// });
	
var PID = req.body;
console.log(
  PID
 );
 console.log("PIDDDDDDDDDDDDDDDD");
 

	const allPolls = await Prisma.pollOption.findMany({
		where:{id:{in : req.body}}, 
		include: {
        _count: {
      select: { votes: true }
    }
    }
	});

console.log("==========================");

console.log(allPolls);
console.log("===========================");
// console.log(allVotes.user.option.poll);
	


  // console.log("ZZZ");
  
  // console.log(allPolls);
  // console.log("LLLL");
  
	// console.log(allVotes[0].option.poll);
	
			return res.status(200).json({
				pollInsights: allPolls
			})
})

module.exports = router;