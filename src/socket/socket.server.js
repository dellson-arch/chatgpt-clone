const {Server} = require('socket.io')
const aiService = require('../services/ai.service')

  function setupSocketServer(httpServer){
    const io = new Server(httpServer,{})

   io.on('connection', (socket)=>{
    console.log("A user connected")

    socket.on('ai-message' , async(messages)=>{
      const result = await aiService.generateContent(messages)
       
      socket.emit("ai-message-response", result)
    })
    socket.on('disconnect',()=>{
      console.log("a user disconnected")
    })
   })

    }


module.exports = setupSocketServer;




//1:21:50