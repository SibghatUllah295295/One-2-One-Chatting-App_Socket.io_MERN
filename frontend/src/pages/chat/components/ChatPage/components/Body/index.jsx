'use client';

import { useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

import useChat from "../../../../../../hooks/useChat";

const Body = () => {
    const { selectedChatMessages, selectedChatId } = useChat();
    const messageRef = useRef();
    const scrollToBottom = () => {
        messageRef?.current?.scrollIntoView({ behavior: "smooth" });
    }
    useEffect(() => {
        scrollToBottom();
    }, [selectedChatMessages])

    return (
        <ScrollArea className="h-[80vh] w-full p-2">

            {
                selectedChatMessages && selectedChatMessages.length > 0
                    ?
                    selectedChatMessages.map((message, index) => {
                        console.log('selectedChatId: ', selectedChatId);
                        console.log('message: ', message);
                        console.log('messageSender: ', message.sender);
                        return (
                            <div className={`w-full flex ${selectedChatId === message.sender ? 'justify-start' : 'justify-end'} `}>
                                <p className={`border ${selectedChatId === message.sender ? 'border-green-300' : 'border-purple-400'} rounded-md mb-2 p-2 relative w-[50%]`}>{message.content}</p>
                            </div>
                        )
                    })
                    :
                    <h3 className='w-full h-[100%] flex justify-center items-center font-semibold'>
                        No Messages Yet
                    </h3>
            }
            <div ref={messageRef} />



        </ScrollArea>
    )
}

export default Body