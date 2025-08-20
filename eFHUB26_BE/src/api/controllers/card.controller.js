const { CardService } = require("../services");

async function getById(req, res, next) {
    try {
      const card = await CardService.getCardDetail(req.params.cardId);
      res.json(card);
    } catch (error) {
      next(error);
    }
  }

module.exports = {
    getById,
};
