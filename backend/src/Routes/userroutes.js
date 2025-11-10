const express = require('express')
const routes = express.Router()
const userModel = require('../models/User')
const calculatePopularity = require('../utils/calculatePopularity')

routes.post('/', async (req, res) => {
    const { username, age, hobbies } = req.body
    if (!username || !age || !hobbies) return res.status(400).json({ msg: "Info does not provided" })

    try {
        const checkingUser = await userModel.findOne({ username })
        if (checkingUser) return res.status(400).json({ msg: "user already exist" })

        const user = new userModel({ username, age, hobbies })
        await user.save()

        // updating popularity
        await calculatePopularity(user._id)

        const latestUser = await userModel.findById(user._id)
        res.json(latestUser)
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error: error.message })
    }
})

routes.get('/', async (req, res) => {
    try {
        const fetchingUsers = await userModel.find()
        res.json(fetchingUsers)
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error: error.message })
    }
})

routes.put('/:id', async (req, res) => {
    const { username, age, hobbies } = req.body;
    if (!username || !age || !hobbies) return res.status(400).json({ msg: "Info does not provided" })
    try {
        await userModel.findByIdAndUpdate(req.params.id, { username, age, hobbies }, { new: true })
        await calculatePopularity(req.params.id);

        const updatedUser = await userModel.findById(req.params.id);
        res.json(updatedUser)
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error: error.message })
    }
})

routes.delete('/:id', async (req, res) => {
    try {
        const user = await userModel.findById(req.params.id)
        if (!user) return res.status(404).json({ msg: "user not found" })
        if (user.friends.length > 0) {
            return res.status(409).json({ msg: "Unlink all friends before deleting" });
        }
        const deleteUser = await userModel.findByIdAndDelete(req.params.id)
        if (!deleteUser) return res.status(404).json({ msg: "user not found" })

        res.json({ msg: "User Deleted Succesfully" })
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error: error.message })
    }
})


// Link,unlinks and graph

routes.post('/:id/link', async (req, res) => {
    const userId = req.body.userId
    const friendId = req.params.id;

    try {
        const user = await userModel.findById(userId)
        const friend = await userModel.findById(friendId)

        if (!user || !friend) return res.status(404).json({ msg: "user not found" })

        if (user.friends.some(elements => elements.toString() === friendId)) return res.status(409).json({ msg: "Already friends" })
        if (friend.friends.some(elements => elements.toString() === userId))
            return res.status(409).json({ msg: "Already Mutual Friends" });

        user.friends.push(friendId)
        friend.friends.push(userId)

        await user.save()
        await friend.save()

        // Update popularity for both users
        await calculatePopularity(user._id);
        await calculatePopularity(friend._id);
        res.json({ msg: "Friendship Created Succesfully" })
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error: error.message })
    }
});

routes.delete('/:id/unlink', async (req, res) => {
    const userId = req.body.userId
    const friendId = req.params.id;

    try {
        const user = await userModel.findById(userId)
        const friend = await userModel.findById(friendId)

        if (!user || !friend) return res.status(404).json({ msg: "user not found" })

        user.friends = user.friends.filter(id => id.toString() !== friendId)
        friend.friends = friend.friends.filter(id => id.toString() !== userId)

        await user.save()
        await friend.save()

        // Update popularity for both users
        await calculatePopularity(user._id);
        await calculatePopularity(friend._id);
        res.json({ msg: "Friendship Removed Succesfully" })
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error: error.message })
    }
});

module.exports = routes