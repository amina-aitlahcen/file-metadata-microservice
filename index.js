var express = require('express');
var cors = require('cors');
var multer = require('multer'); // ajouter multer pour gérer l'upload
require('dotenv').config();

var app = express();

// Middleware
app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

// Page d'accueil
app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// --------------------------
// Configurer multer
// --------------------------
const storage = multer.memoryStorage(); // stockage en mémoire
const upload = multer({ storage: storage });

// --------------------------
// Endpoint pour upload de fichier
// --------------------------
app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const fileInfo = {
    name: req.file.originalname,  // nom du fichier
    type: req.file.mimetype,      // type MIME
    size: req.file.size           // taille en bytes
  };

  res.json(fileInfo);
});

// --------------------------
// Démarrer le serveur
// --------------------------
const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port);
});
