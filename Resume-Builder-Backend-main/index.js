// import json-server
const jsonServer = require("json-server");


// creating a server
const server = jsonServer.create();

// middlewares
const middlewares = jsonServer.defaults();

// setup file
const route = jsonServer.router('db.json');

// implementing use
server.use(middlewares);
server.use(route);

// create a port
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server is listening to ${PORT}`);
});