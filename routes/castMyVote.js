var express = require('express');
const { PrismaClient } = require('../generated/prisma')
var { withAccelerate } = require('@prisma/extension-accelerate')

const Prisma = new PrismaClient().$extends(withAccelerate())

var router = express.Router();
var app = express();

app.set('view engine', 'ejs');

router.post("/", async function (req, res) {
	// const socket = io("http://localhost:4000");

	const userID = req.user.userId;
	const pollID = parseInt(req.body.pollId);
	const optionID = parseInt(req.body.optionId);
	const allOptsIDs = req.body.allOptsIDs;
	console.log("::::");
	console.log(req.body);
	console.log("::::");
	console.log(pollID);
	console.log(optionID);



	// const userId = req.body.userId;

	const alreadyVoted = await Prisma.vote.findFirst({
		where: {
			userId: userID,
			optionId: {
				in: allOptsIDs // 🔥 any option of this poll
			}
		}
	});
	if (alreadyVoted) {
		return res.status(400).json({ message: "You already voted in this poll" });
	} else {
		const voteCast = await Prisma.vote.create({
			data: {
				user: {
					connect: {
						id: userID,
					}
				},
				option: {
					connect: {
						id: optionID
					}
				}
			}

		});

		console.log(voteCast);
		
		
		console.log("vote Casted");
		// var updatedOptionID = voteCast.optionId
 const updatedVotes = await Prisma.pollOption.findMany({
    where: {
      id: {
        in: allOptsIDs
      }
    },
    include: {
      _count: {
        select: {
          votes: true
        }
      }
    }
  });




		console.log("Dd");


		req.io.to(`${pollID}`).emit("voteUpdate", {
			updatedVotes
		});

		return res.status(200).json({ success: true });

		console.log("Dd");





		return res.status(200)
	}

})

module.exports = router;