const express  = require('express');
const router = express.Router();
const Poll = require('../models/poll.js');

//GET /api/polls   -- aceess all polls - new first
router.get('/', async (req,res) => {
    try
    {
        const polls = await Poll.find().sort({createdAt:-1});
        res.status(200).json(polls);
    }

    catch(error)
    {
        res.status(500).json({message:'Server Error',error:error.message})
    }
})



//POST /api/polls  -- create a new poll
router.post('/',async (req,res)=>{
    try{
        console.log('POST /api/polls body:', req.body);
        const {question,options} = req.body;
        if( !question ||  !options || options.length < 2 || options.length > 6)
        {
            res.status(400).json({message:'questions and atleast 2 options required'});
        }

        const formattedoptions = options.map((opt) => {
            if (typeof opt === 'string') return { text: opt, votes: 0 };
            if (opt && typeof opt.text === 'string') return { text: opt.text, votes: 0 };
            return { text: String(opt), votes: 0 };
        });

        const poll = await Poll.create({question , options:formattedoptions});
        await poll.save();
        res.status(201).json(poll);
    }
    catch(error)
    {
        console.error('Error in POST /api/polls:', error.stack || error);
        res.status(500).json({message:'Server Error creating poll',error:error.message})
    }
})


//GET /api/polls/:id  -- access a specific poll

router.get('/:id' , async (req,res)=>{
   try
   { 
      const poll = await Poll.findById(req.params.id);
      if(!poll)
      {
        return res.status(404).json({message:'Poll not found on this id'});
      }
      res.status(200).json(poll);
       
   }
   catch(error)
   {
       res.status(500).json({message:'Server Error getting Single Poll',error:error.message})
   }
})

//POST /api/polls/:id/vote  -- vote on a specific poll


router.post('/:id/vote',async (req,res)=>{
    try{

        const { optionIndex } = req.body;

        const poll = await Poll.findById(req.params.id);
        if(!poll)
        {
            return res.status(404).json({message:'Poll not found on this id'});
        }
        if(optionIndex < 0 || optionIndex >= poll.options.length)
        {
            return res.status(400).json({message:'Invalid option index'});
        }
        poll.options[optionIndex].votes += 1;
        poll.totalVotes += 1;
        await poll.save();
        res.status(200).json(poll);
        
    }
    catch(error)
    {
        res.status(500).json({message:'Server Error while voting',error:error.message})
    }
})


module.exports = router;