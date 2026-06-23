// SocketContext.jsx
import { useRef, useState, createContext, useContext, useEffect } from "react";
import { io } from "socket.io-client";
import useInfo from "../hooks/useInfo";
import useChat from "../hooks/useChat"; // assumed Zustand hook (see notes)

const SocketContext = createContext(null);
export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
    const socketRef = useRef(null);            // keep ref for internal use
    const [socket, setSocket] = useState(null); // the value we provide to consumers
    const { info } = useInfo();
    const HOST = import.meta.env.VITE_SERVER;

    useEffect(() => {
        if (!info?._id) return;

        const s = io(HOST, {
            withCredentials: true,
            query: { userId: info._id },
        });

        socketRef.current = s;
        setSocket(s);

        s.on("connect", () => {
            console.log("Client connected to Socket Server, socket id:", s.id);
        });

        // prefer using Zustand getState() outside React render:
        const handleMessage = (message) => {
            console.log('message: ', message);
            // if useChat is a Zustand hook, call getState() to read current state here
            if (useChat.getState) {
                const { selectedChatType, selectedChatId, addMessage, selectedChatMessages } = useChat.getState();
                if (
                    selectedChatType !== undefined &&
                    (selectedChatId === message.sender._id || selectedChatId === message.reciever._id)
                ) {
                    console.log('message recieved: ', message);
                    addMessage(message);
                }
            } else {
                // fallback if not using zustand
                console.warn("useChat.getState() not available; update handler accordingly.");
            }
        };

        s.on("recieveMessage", handleMessage);

        return () => {
            s.off("recieveMessage", handleMessage);
            s.disconnect();
            socketRef.current = null;
            setSocket(null);
        };
    }, [info?._id, HOST]);

    return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};
