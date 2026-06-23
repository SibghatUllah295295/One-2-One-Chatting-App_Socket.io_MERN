import { useState, useEffect, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { MdEmojiEmotions } from "react-icons/md";
import EmojiPicker from 'emoji-picker-react';

import useChat from "../../../../../../hooks/useChat";
import useInfo from "../../../../../../hooks/useInfo";
import { useSocket } from "../../../../../../context/SocketContext";
const Footer = () => {
    const [msg, setMsg] = useState("");
    const [isEmojiOpen, setIsEmojiOpen] = useState(false);
    const { selectedChatType, selectedChatData, selectedChatId } = useChat();
    const { info } = useInfo();
    const boxRef = useRef(null);
    const socket = useSocket();
    const handleMsg = () => {
        try {
            if (selectedChatType == "contact") {
                console.log('emit starting');
                socket.emit("sendMessage", {
                    sender: info?._id,
                    reciever: selectedChatId,
                    messageType: "text",
                    content: msg,
                });
            }
            setMsg("");
        } catch (error) {
            console.log('error caught while emit: ', error.message);
        }

    }

    const handleEmoji = (emoji) => {
        setMsg((prev) => prev + emoji.emoji);
    }

    useEffect(() => {
        function handleClickOutside(event) {
            // If clicked outside of "You Clicked" div -> close it
            if (boxRef.current && !boxRef.current.contains(event.target)) {
                setIsEmojiOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className=' '>
            <div className="w-full flex flex-row gap-2 p-2">
                <input
                    type="text"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder='Enter Message'
                    className='w-full p-3 border border-slate-400 rounded-lg'
                />
                <MdEmojiEmotions
                    onClick={() => setIsEmojiOpen(!isEmojiOpen)}
                    className="text-5xl p-2 bg-yellow-700 rounded-md
                hover:bg-yellow-800 cursor-pointer active:scale-95
                " />
                <IoSend
                    onClick={handleMsg}
                    className="text-5xl p-2 bg-blue-500 rounded-md
                hover:bg-blue-300 cursor-pointer active:scale-95
                " />
            </div>
            <div
                ref={boxRef}
                className="fixed right-0 bottom-20">
                <EmojiPicker
                    open={isEmojiOpen}
                    onEmojiClick={handleEmoji}
                    autoFocusSearch={false}
                    theme="dark"
                />
            </div>
        </div>
    )
}

export default Footer