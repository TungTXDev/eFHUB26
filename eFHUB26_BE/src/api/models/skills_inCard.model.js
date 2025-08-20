const mongoose = require("mongoose");

const skillInCardSchema = new mongoose.Schema({
    skills:  [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "skill",  
        default: []
    }]
}, {
    timestamps: true
});

const SkillInCard = mongoose.model("skill_inCard", skillInCardSchema);

module.exports = SkillInCard;
