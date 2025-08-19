const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Autorise les requêtes de ton app Flutter
app.use(express.json()); // Parse les requêtes JSON

// Route pour vérifier le mot de passe ICF
app.post('/verify-icf', (req, res) => {
  const { uid, password } = req.body;

  // Vérifications
  if (!uid || !password) {
    return res.status(400).json({ ok: false, reason: 'Paramètres manquants' });
  }

  const icfPassword = 'ICF_ISETCOM_MAY';

  if (password === icfPassword) {
    // Simuler la mise à jour Firestore (à faire côté Flutter plus tard)
    return res.json({ ok: true });
  }

  return res.json({ ok: false, reason: 'Mot de passe incorrect' });
  // Pour l'instant, on ne met pas à jour Firestore ici, on le fera dans Flutter
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));