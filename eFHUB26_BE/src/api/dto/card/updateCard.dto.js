// dtos/updateCard.dto.js
const Joi = require("joi");

const updateCardSchema = Joi.object({
    player: Joi.string().optional(),
    stats: Joi.string().optional(),
    skills: Joi.string().optional(),
    club: Joi.string().optional(),
    boosters: Joi.array().items(Joi.string()).optional(),
    mainPosition: Joi.string().optional(),
    secondaryPositions: Joi.array().items(Joi.string()).optional(),
    category: Joi.string().optional(),
    season: Joi.string().optional(),
    age: Joi.number().integer().min(0).optional(),
    jerseyNumber: Joi.number().integer().min(0).optional(),
    strongerFoot: Joi.string().valid("Left", "Right").optional(),
    height: Joi.number().min(0).optional(),
    weight: Joi.number().min(0).optional(),
    weakFootUsage: Joi.string().valid("Almost Never", "Occasionlly", "Regularly").optional(),
    weakFootAccuracy: Joi.string().valid("Medium", "High", "Very high").optional(),
    form: Joi.string().valid("Inconsistent", "Standard", "Unwavering").optional(),
    injuryResistance: Joi.string().valid("Low", "Medium", "High").optional(),
});

module.exports = updateCardSchema;
