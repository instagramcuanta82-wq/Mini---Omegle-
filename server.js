const express = require("express"); const http = 
require("http"); const { Server } = 
require("socket.io"); const app = express(); const 
server = http.createServer(app); const io = new 
Server(server, {
    cors: { origin: "*",
    }
});
let queue = null; io.on("connection", (socket) => { 
    console.log("Nuevo usuario"); if (!queue) {
        queue = socket; socket.emit("waiting");
    } else {
        const partner = queue; queue = null; 
        socket.emit("connected"); 
        partner.emit("connected"); 
        socket.on("message", (msg) => 
        partner.emit("message", msg)); 
        partner.on("message", (msg) => 
        socket.emit("message", msg)); 
        socket.on("disconnect", () => 
        partner.emit("partner_disconnected")); 
        partner.on("disconnect", () => 
        socket.emit("partner_disconnected"));
    }
});
server.listen(3000, () => { console.log("Servidor 
    Omegle en puerto 3000");
});

