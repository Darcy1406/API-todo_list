const express = require('express');
const router = express.Router();
const tachesController = require('../controllers/tachesController');


router.get('/', tachesController.getTousLesTaches);
router.post('/creer', tachesController.ajouterTache);
router.delete('/supprimer/:id', tachesController.supprimerTache);

module.exports = router;