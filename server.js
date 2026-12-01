import http from "http"
import {WebSocketServer} from "ws"
import fs from "fs/promises"
import path from "path"

const PORT = process.env.PORT || 3000

const httpServer = http.createServer(async (req, res) => {
    const indexHtml = await fs.readFile(path.resolve("./index.html"))
    res.setHeader("Content-Type", "text/html")
    res.end(indexHtml)
})

const wsServer = new WebSocketServer({server: httpServer})

wsServer.on("connection", (websocket) => {
    console.log(`Websocket connected....`);

    websocket.on('message', (data) => {
        console.log(`Websocket message received: ${data.toString()}`);
        wsServer.clients.forEach((client) => {
            client.send(data.toString())
        })
    })
})

httpServer.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    
})