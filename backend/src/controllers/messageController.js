import Message from '../model/messageModel.js';
import User from '../model/userModel.js'
import cloudinary from '../lib/cloudinary.js';

export const getAllContacts = async(req, res) => {
try {
    const loggedInUserId = req.user.id;
    const filteredUsers = await User.find({_id: { $ne: loggedInUserId } }).select('-password');
    res.status(200).json(filteredUsers);
} catch (error) {
    console.error("Error in getAllContacts:", error);
    res.status(500).json({msg: 'Internal server error'});
}
}

export const getMessagesByUserId = async(req, res) => {
    try {
        const myId = req.user.id;
        const {id} = req.params;

        const messages = await Message.find({
            $or: [
                {senderId:myId, receiverId: id},
                {senderId:id, receiverId: myId},
             ]
        });

        res.status(200).json(messages)
    } catch (error) {
        console.error('Error in controller:', error);
         res.status(500).json({msg: "Internal server error"})
    }
};

export const sendMessage = async(req,res) => {
    try {
        const {text, image} = req.body;
        const {id: receiverId} = req.params;
        const senderId = req.user._id;

        let imageUrl;
        if(image){
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image: imageUrl,
        });
        const savedMessage = await newMessage.save();
        res.status(201).json(savedMessage)
    } catch (error) {
        console.error('Error in controller:', error)
        res.status(500).json({msg: "internal server error"})
    }
}

