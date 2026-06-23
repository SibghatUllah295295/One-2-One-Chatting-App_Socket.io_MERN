import User from "../models/userModel.js";

const updateProfile = async (req, res, next) => {

    const { firstName, lastName } = req.body;
    const userId = req.userId;
    if (!firstName || !lastName) {
        return res.status(400).json({ success: false, message: "All Fields are Required" });
    }

    const updatedUser = await User.findByIdAndUpdate(userId, {
        firstName: firstName,
        lastName: lastName,
        profileSetup: true,
    },
        {
            new: true,
            runValidators: true,
        }
    );
    if (!updatedUser) {
        return res.status(400).json({ success: false, message: "Unauthorized! Kindly Login" });
    }

    return res.status(200).json({ success: true, message: "Profile Updated Successfully" });

}

export { updateProfile };