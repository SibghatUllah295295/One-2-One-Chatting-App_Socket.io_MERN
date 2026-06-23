import mongoose from 'mongoose';

import User from '../models/userModel.js';
import Message from '../models/messageModel.js';


const searchContact = async (req, res, next) => {
    const { user } = req.body;
    if (user.length == 0) {
        return res.status(400).json({ success: false, message: "Username is required" });
    }

    const contacts = await User.find(
        {
            $or: [
                {
                    firstName: { $regex: user, $options: "i" },
                },
                {
                    lastName: { $regex: user, $options: "i" },
                },
            ],
        },
    );

    return res.status(200).json({ success: true, contacts });


}

const getFrontContact = async (req, res, next) => {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).json({ success: false, message: "UserId Not Found" });
    }

    const contacts = await Message.aggregate([
        {
            $facet: {
                recievers: [
                    { $match: { sender: new mongoose.Types.ObjectId(userId) } },
                    { $sort: { createdAt: -1 } },
                    {
                        $group: {
                            _id: "$reciever",
                            message: { $first: "$$ROOT" },
                        },
                    },
                    {
                        $lookup: {
                            from: "users",
                            localField: "message.reciever",
                            foreignField: "_id",
                            as: "reciever",
                        },
                    },
                    { $unwind: "$reciever" },
                    {
                        $replaceRoot: {
                            newRoot: {
                                $mergeObjects: ["$message", { contact: "$reciever" }],
                            },
                        },
                    },
                    {
                        $project: {
                            _id: 1,
                            contact: 1,
                            createdAt: 1,
                            message: 1,
                        },
                    },
                ],
                senders: [
                    { $match: { reciever: new mongoose.Types.ObjectId(userId) } },
                    { $sort: { createdAt: -1 } },
                    {
                        $group: {
                            _id: "$sender",
                            message: { $first: "$$ROOT" },
                        },
                    },
                    {
                        $lookup: {
                            from: "users",
                            localField: "message.sender",
                            foreignField: "_id",
                            as: "sender",
                        },
                    },
                    { $unwind: "$sender" },
                    {
                        $replaceRoot: {
                            newRoot: {
                                $mergeObjects: ["$message", { contact: "$sender" }],
                            },
                        },
                    },
                    {
                        $project: {
                            _id: 1,
                            contact: 1,
                            createdAt: 1,
                            message: 1,
                        },
                    },
                ],
            },
        },
        {
            $project: {
                contacts: { $concatArrays: ["$recievers", "$senders"] },
            },
        },
        { $unwind: "$contacts" },
        { $replaceRoot: { newRoot: "$contacts" } },

        // 👇 deduplication happens here
        {
            $group: {
                _id: "$contact._id", // unique contact ID
                latest: { $first: "$$ROOT" }, // keep the latest message for this contact
            },
        },
        { $replaceRoot: { newRoot: "$latest" } },

        { $sort: { createdAt: -1 } }, // final sorting
    ]);

    if (!contacts) {
        return res.status(200).json({ success: true, contacts: [] });
    }

    return res.status(200).json({ success: true, contacts });

}

export { searchContact, getFrontContact };