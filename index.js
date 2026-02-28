require('dotenv').config();
const express = require("express")

const App = express()
const DBConnection = require("./config/db")

App.get('/', (req, res) => {
    res.send("server started")
})


DBConnection().then(
    App.listen(5000, () => {
        console.log("server port number is 5000")
    })
).catch((err) => {
    console.log(err)

})
