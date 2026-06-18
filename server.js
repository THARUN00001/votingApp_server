var express = require('express');
const { PrismaClient } = require('./generated/prisma')
var { withAccelerate } = require('@prisma/extension-accelerate')
const cookieParser = require('cookie-parser');
const verifyToken = require('./middleware/auth');


const Prisma = new PrismaClient().$extends(withAccelerate())

const env = require('dotenv')
env.config();
var cors = require('cors')
var http = require('http');
var { Server } = require('socket.io');

var registerRoute = require("./routes/registerRoute");
var loginRoute = require("./routes/loginRoute");
var logout = require("./routes/logout");

var createPoll = require("./routes/createPoll");
var getAllPolls = require("./routes/getAllPolls");
var discoverPolls = require("./routes/discoverPolls");
var castMyVote = require("./routes/castMyVote"); // <-- needs io
var getPollInsights = require("./routes/getPollInsights");
var choosePoll = require("./routes/choosePoll")

const port = process.env.PORT;
var app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// create HTTP server
const server = http.createServer(app);

// attach socket.io to server
const io = new Server(server, {
  // cors for socket.io realtime connection
  cors: {
    origin: "http://localhost:3000", // React
    //   methods: ["GET", "POST"],
    // credentials: true
  }
});


//  // cors for POST and GET routes
const corsOptions = {
  origin: "http://localhost:3000", // Must match your React origin exactly
  credentials: true,               // Required to allow cookies/JWT in cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

// middleware: make io available in routes
app.use((req, res, next) => {
  req.io = io;
  next();
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  console.log("11");

  socket.on("joinPoll", (pollID) => {
    console.log("Join Poll:", socket.id);
    socket.join(`${pollID}`);
    console.log("1111");
    console.log(
      `Room poll:${pollID} size:`,
      io.sockets.adapter.rooms.get(`${pollID}`)
    );
  });


    socket.on("voteUpdate", (payload) => {
    console.log("Vote Updated by:", socket.id);
    console.log(`${payload.pollId}`);
    
    socket.join(`${payload.pollId}`);
    console.log("2222");
    console.log(
      `Room poll:${payload.pollId} size:`,
      io.sockets.adapter.rooms.get(`${payload.pollId}`)
    );
  
    

    io.to(payload.pollId).emit(payload);
socket.leave(`${payload.pollId}`)


  });




});



// Auth verification route for the frontend
app.get('/verifyToken', verifyToken, (req, res) => {
  // If the verifyToken middleware passes, req.user will be populated
  res.status(200).json({
    authenticated: true,
    user: req.user
  });
});

// routes
app.use('/registerRoute', registerRoute);
app.use('/loginRoute', loginRoute);
app.use('/logout', logout);

app.use('/createPoll', verifyToken, createPoll);
app.use('/castMyVote', verifyToken, castMyVote);
app.use('/choosePoll', verifyToken, choosePoll);
app.use('/getAllPolls', verifyToken, getAllPolls);
app.use('/discoverPolls', verifyToken, discoverPolls);
app.use('/getPollInsights', verifyToken, getPollInsights);

// start server
server.listen(port, () => {
  console.log(` Server is running on http://localhost:${port}`);
});
