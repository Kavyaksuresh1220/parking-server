// import jsonserver
const jsonServer = require('json-server')

// server for ticket gern

const ticketServer =jsonServer.create()

// route
const router = jsonServer.router('db.json')

// middleware

const middleware=jsonServer.defaults()

// port

const PORT=3000 || process.env.PORT

// 
ticketServer.use(middleware)
ticketServer.use(router)

ticketServer.listen(PORT,()=>{
    console.log("TicketGenerator-server started running and waitiong for the client request");
    
})