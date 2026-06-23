import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useChat = create(
    persist(
        (set) => ({
            selectedChatType: "",
            selectedChatData: "",
            selectedChatId: "",
            selectedChatMessages: [],
            setSelectedChatType: (type) => set((state) => ({ selectedChatType: type })),
            setSelectedChatData: (data) => set((state) => ({ selectedChatData: data })),
            setSelectedChatId: (id) => set((state) => ({ selectedChatId: id })),
            setSelectedChatMessages: (chatMessages) => set((state) => ({ selectedChatMessages: chatMessages })),
            closeChat: () => set((state) => ({
                selectedChatType: "",
                selectedChatData: "",
                selectedChatMessages: [],
            })),
            addMessage: (message) =>
                set((state) => {
                    const chatType = state.selectedChatType;

                    return {
                        selectedChatMessages: [
                            ...state.selectedChatMessages,
                            {
                                ...message,
                                recipient: chatType === "channel" ? message?.recipient : message?.recipient?._id,
                                sender: chatType === "channel" ? message?.sender : message?.sender?._id,
                            },
                        ],
                    };
                }),

        }))
);

export default useChat;