require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const cors = require('cors');
const {Server} = require('socket.io');

const pollRoutes = require('./routes/poll.js');

const Poll = require('./models/poll');
//DB CONNECTION
const connectDB = require('./db.js');

(async () => {
  try {
    await connectDB();

    const app = express();
    // One way communication server
    const httpserver = http.createServer(app);

    const isProduction = process.env.NODE_ENV === 'production';

    // Socket -- Two way communication server
    //Socket Cors
    const io = new Server(httpserver, {
        cors: {
            origin: isProduction ? false : "http://localhost:3000",
            methods: ["GET", "POST"],
        },
    });   




    //Middlewares
    app.use(express.json());

    app.use(cors({ origin: isProduction ? false : "http://localhost:3000" }));


    //Routes created
    app.use('/api/polls', pollRoutes);

    if(isProduction)
    {
      const buildPath = path.join(__dirname, '../client/build');
      app.use(express.static(buildPath));

      // Catch all route and serve the index.html file for React Router

      app.get('*', (req, res) => {
        res.sendFile(path.join(buildPath, 'index.html'));
      });
    }
    else{
      //  
    }

    app.get('/', (req, res) => {
        res.send('Server running');
    });


    //Socket Events

    io.on('connection', (socket)=>{
      console.log(`Client Connected with id: ${socket.id}`);
         
        //Client Join the room 
        socket.on('joinPoll',(pollId)=>{
            socket.join(pollId);
            console.log(`Client with id: ${socket.id} joined poll Room: ${pollId}`)
        })
 
        socket.on('submitVote',async ({pollId,optionIndex})=>{
         try{
            const poll = await Poll.findById(pollId);

            if(!poll)
                 return ;

            if(optionIndex < 0 && optionIndex >= poll.options.length)
               return;
            
            poll.options[optionIndex].votes += 1;
            poll.totalVotes += 1;
            await poll.save();

            //Broadcast
            io.to(pollId).emit('pollUpdated',poll);

            }

          catch(error)
          {
            console.log('Error submitting vote',error.message);
          }
       })
          
          

        //Client disconnects from the room
        socket.on('disconnect',()=>{
            console.log(`Client with id: ${socket.id} disconnected`);
        })


       })

     




    const PORT = process.env.PORT || 5000;
    httpserver.listen(PORT, () => {
      console.log(`Http Server is running on port ${PORT}`);
    });
  } 
  
  
  catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }


})();
