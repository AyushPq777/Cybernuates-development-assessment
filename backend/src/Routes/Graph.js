const express = require('express')
const routes = express.Router()
const userModel = require('../models/User')


routes.get('/graph', async (req, res) => {
    try {
        const AllUsers = await userModel.find()

        const nodes = AllUsers.map(items => ({
            id: items._id.toString(),
            username: items.username
        }));

        const links = [];

        AllUsers.forEach(elements => {
            elements.friends.forEach(a1 => {
                links.push({ source: elements._id.toString(), target: a1.toString() });
            })
        })

        res.json({ nodes, links })
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
})

module.exports = routes