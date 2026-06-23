

import ContactPage from "./components/ContactPage"
import ChatPage from "./components/ChatPage"
import EmptyChatPage from "./components/EmptyChatPage"
import useChat from "../../hooks/useChat"

const Chat = () => {
    const chat = useChat();
    return (
        <div className="flex flex-row overflow-hidden">
            <ContactPage />
            {
                chat && chat.selectedChatType.length > 0 && chat.selectedChatType == "contact" && <ChatPage />
            }
            {
                chat && chat.selectedChatType.length == 0 && <EmptyChatPage />
            }
        </div>
    )
}

export default Chat