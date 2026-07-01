const mongoose = require("mongoose")

const scheduleSchema = mongoose.Schema({
    days: {
        type: [String],
        enum: [
            "Saturday",
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
        ],
        required: true
    },
    time: {
        type: String,
        required: true
    }

})

const scheduleModel = mongoose.model("schedules", scheduleSchema)
module.exports = scheduleModel