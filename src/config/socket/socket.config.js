
import { Server } from "socket.io";

let io;

export function socketConfig(server, socketMessages, socketListeningDB) {
    io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST", "PATCH", "DELETE"]
        }
    });

    if(socketMessages) {
        io.on("connection", (socket) => {
            console.log("🟢 Usuário conectado:", socket.id);
            
            socket.on("disconnect", () => {
                console.log("🔴 Usuário desconectado:", socket.id);
            });
        });
    }

    if(socketListeningDB) {
        setInterval(async () => {
            io.emit("personagens");
            console.log("Ouvindo tabela de personagens.")
        }, 5000);
    }

    return io

}

export function getIO() {
    if (!io) {
        throw new Error("Socket.IO não inicializado!");
    }
    return io;
};