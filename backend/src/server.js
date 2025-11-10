const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const userRoute = require('./Routes/userroutes')
const graphRoute = require('./Routes/Graph')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log("DB is connected"))
    .catch((err) => console.log(err))


app.use('/api/users', userRoute)
app.use('/api/graph', graphRoute)

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`the server is running on ${PORT} Port`)
})
