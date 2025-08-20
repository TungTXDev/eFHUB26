const mongoose = require("mongoose");

const clubSchema = new mongoose.Schema({
    clubName: {
        type: String,
        required: [true, "clubName is required"]
    },
    stadiumName: {
        type: String,
        required: [true, "stadiumName is required"]
    },
    logoImg: {
        type: String,
    },
}, {
    timestamps: true
});

const Club = mongoose.model("club", clubSchema);

module.exports = Club;
