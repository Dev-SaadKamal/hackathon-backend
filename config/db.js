const mongoose = require("mongoose")

const connectDB = () => {
    return new Promise((resolve, reject) => {
        mongoose.connect(process.env.MONGO_URI)
            .then(() => {
                console.log("db connect")
                resolve()
            })
            .catch((err) => {
                console.log(err)
                reject(err)
            })
    })
}

module.exports = connectDB