const Player = require("./players.model");
const Stats = require("./stats.model");
const Skill = require("./skills.model");
const Card = require("./cards.model");
const Booster = require("./boosters.model");
const Category = require("./categories.model");
const Club = require("./clubs.model");
const Position = require("./positions.model");
const SkillInCard = require("./skills_inCard.model");
const Style = require("./styles.model");

const db = {};

db.Player = Player;
db.Stats = Stats;
db.Skill = Skill;
db.Card = Card;
db.Booster = Booster;
db.Category = Category;
db.Club = Club;
db.Position = Position;
db.SkillInCard = SkillInCard;
db.Style = Style;

module.exports = db;
