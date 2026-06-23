import { Server as socketServer } from 'socket.io';
import dotenv from 'dotenv';

import Message from './models/messageModel.js';

dotenv.config();


const setupSocketServer = (server) => {
    const ORIGIN = process.env.ORIGIN;
    const io = new socketServer(server, {
        cors: {
            origin: ORIGIN,
            methods: ["GET", "POST"],
            credentials: true,
        },
    });

    const socketMap = new Map();


    io.on("connection", (socket) => {
        const userId = socket?.handshake?.query?.userId;
        console.log('userId: ', userId);
        if (userId) {
            console.log(`${userId} is connected to Socket Server Backend`)
            socketMap.set(userId, socket.id);
        } else {
            console.log("User Id is required");
        }

        socket.on("sendMessage", sendMessage)

        socket.on("disconnect", () => disconnect(socket))
    })

    const disconnect = (socket) => {
        for (const [userId, socketId] of socketMap) {
            if (socketId == socket.id) {
                socketMap.delete(userId);
                break;
            }
        }
    }

    const sendMessage = async (message) => {
        try {
            const senderSocketId = socketMap.get(message.sender);
            const recieverSocketId = socketMap.get(message.reciever);
            const messageTable = await Message.create(message);
            const messageData = await Message.findById(messageTable?._id)
                .populate("sender", "id email firstName lastName profileSetup")
                .populate("reciever", "id email firstName lastName profileSetup");
            if (senderSocketId) {
                console.log('sending message to sender');
                try {
                    io.to(senderSocketId).emit("recieveMessage", messageData);
                } catch (error) {
                    console.log('error caught: ', error.message);
                }
            };
            if (recieverSocketId) {
                console.log('sending message to reciever');
                try {
                    io.to(recieverSocketId).emit("recieveMessage", messageData);
                } catch (error) {
                    console.log('error caught: ', error.message);
                }
            };
        } catch (error) {
            console.log('Error at sendMessage: ', error.message);
        }

    }

}

export default setupSocketServer;