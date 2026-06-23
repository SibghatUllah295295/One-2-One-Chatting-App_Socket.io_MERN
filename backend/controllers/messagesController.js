import Message from "../models/messageModel.js";

const getSelectedMessages = async (req, res, next) => {

    try {
        const { userId, selectedId } = req.body;

        if (!userId) {
            return res.status(400).json({ success: false, message: "UserId not found" });
        }

        if (!selectedId) {
            return res.status(400).json({ success: false, message: "Selected User Id Not Found" });
        }

        const messages = await Message.find({
            $or: [
                { sender: userId, reciever: selectedId },
                { sender: selectedId, reciever: userId },
            ],
        }).sort({ timestamp: 1 });

        return res.status(200).json({ success: true, messages });

    } catch (error) {
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }

}

export { getSelectedMessages };