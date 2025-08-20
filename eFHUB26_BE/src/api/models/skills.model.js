const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
    skillName: {
        type: String,
        required: [true, "skillName is required"]
    },
}, {
    timestamps: true
});

const Skill = mongoose.model("skill", skillSchema);

module.exports = Skill;
