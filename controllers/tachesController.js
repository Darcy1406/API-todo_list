const pool = require('../config/db');


exports.getTousLesTaches = async (req, res, next) => {
    try{
        const [taches] = await pool.query('SELECT * FROM taches');
        res.json(taches);
    }
    catch(err) {
        next(err);
    }
}


exports.ajouterTache = async (req, res, next) => {
    try{
        const {titre, description, priorite, statut, duree} = req.body;
        if(!titre || !priorite || !statut || !duree){
            const erreur = new Error("Veuillez complétez les champs obligatoires")
            erreur.statusCode = 400;
            return next(erreur);
        }

        const date_creation = new Date().toISOString().split('T')[0];
        const date_echeance = new Date();
        date_echeance.setDate(date_echeance.getDate() + duree);

        const [resultat] = await pool.query("INSERT INTO taches(titre, description, priorite, statut, date_creation, date_echeance) VALUES(?, ?, ?, ?, ?, ?)", [titre, description, priorite, statut,date_creation, date_echeance]);
        res.status(201).json({id: resultat.insertId, titre});

    }
    catch(err){
        next(err);
    }
}


exports.supprimerTache = async (req, res, next) => {
    try{
        const id = req.params.id;
        const [resultat] = await pool.query("DELETE FROM taches WHERE id=?", [id]);
        if(resultat.affectedRows === 0) {
            return res.statusCode(404).json({message: 'Livre non trouvé'})
        }
        res.status(204).send();
    }
    catch(err) {
        next(err);
    }
};