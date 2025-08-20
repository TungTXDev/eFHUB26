const { PlayerService } = require("../services");

async function getById(req, res, next) {
    try {
      const card = await PlayerService.getPlayerDetail(req.params.playerId);
      res.json(card);
    } catch (error) {
      next(error);
    }
  }

module.exports = {
    getById,
};
