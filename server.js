const http = require('http')
const app = require('./src/app')
const connnectToDB = require('./src/db/db')
const setupSocketServer = require('./src/socket/socket.server')

const httpServer = http.createServer(app)

setupSocketServer(httpServer)
connnectToDB()
httpServer.listen(3000 , ()=>{
    console.log('Server is running on port 3000')
}) 

