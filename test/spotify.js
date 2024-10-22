const express = require('express');
const axios = require('axios');
const querystring = require('querystring');

const app = express();
app.use(express.urlencoded({ extended: true }));

let client_id, client_secret, redirect_uri;
let access_token = null;
let refresh_token = null;

app.use(express.json());

// Étape 2: Stocke les informations d'authentification
app.post('/set-credentials', (req, res) => {
  client_id = req.body.client_id;
  client_secret = req.body.client_secret;
  redirect_uri = req.body.redirect_uri;

  const scope = 'user-follow-modify user-follow-read user-library-modify playlist-modify-public playlist-modify-private user-read-playback-state user-read-currently-playing';
  const params = querystring.stringify({
    response_type: 'code',
    client_id: client_id,
    scope: scope,
    redirect_uri: redirect_uri,
  });

  // Retourne l'URL d'autorisation à l'utilisateur
  res.send(`Ouvrez ce lien pour vous connecter à Spotify : <a href="https://accounts.spotify.com/authorize?${params}">Se connecter</a>`);
});

app.post('/me', (req, res) => {
  const access_token = req.body.access_token; // Assurez-vous d'obtenir le bon token
  console.log("Access token", access_token);
  axios({
    method: 'get',
    url: 'https://api.spotify.com/v1/me',
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  })
    .then((response) => {
      res.send(response.data); // Affichez les informations sur l'utilisateur
    })
    .catch((error) => {
      console.error('Erreur lors de la récupération des informations utilisateur:', error.response.data);
      res.send('Erreur lors de la récupération des informations utilisateur');
    });
});

function refreshAccessToken() {
  return axios({
    method: 'post',
    url: 'https://accounts.spotify.com/api/token',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    data: querystring.stringify({
      grant_type: 'refresh_token',
      refresh_token: refresh_token,
      client_id: client_id,
      client_secret: client_secret,
    }),
  })
    .then((response) => {
      access_token = response.data.access_token; // Met à jour le token global
      console.log('Access token régénéré:', access_token);
      return access_token;
    })
    .catch((error) => {
      console.error('Erreur lors de la régénération du token:', error.response?.data || error.message);
    });
}

// Étape 3: Spotify redirige vers /callback avec un code pour échanger contre un token
app.get('/callback', (req, res) => {
  const code = req.query.code;

  const authOptions = {
    method: 'post',
    url: 'https://accounts.spotify.com/api/token',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    data: querystring.stringify({
      code: code,
      redirect_uri: redirect_uri,
      grant_type: 'authorization_code',
      client_id: client_id,
      client_secret: client_secret,
    }),
  };

  axios(authOptions)
    .then((response) => {
      access_token = response.data.access_token;
      refresh_token = response.data.refresh_token; // Stocke le refresh_token
      res.send(`Token d'accès : ${access_token}`);
    })
    .catch((error) => {
      console.error('Erreur lors de l\'échange du code d\'autorisation:', error.response.data);
      res.send('Erreur lors de l\'échange du code d\'autorisation');
    });
});


// Étape 4: Formulaire pour saisir l'artiste à mettre en favoris
app.get('/add-favorite', (req, res) => {
  const access_token = req.query.access_token;

  res.send(`
    <form action="/add-artist" method="POST">
      <input type="hidden" name="access_token" value="${access_token}" />
      <label for="artist">Artiste à mettre en favoris: </label>
      <input type="text" name="artist" id="artist" required />
      <button type="submit">Ajouter</button>
    </form>
  `);
});

// Étape 5: Recherche de l'artiste et ajout en favoris
app.post('/add-artist', (req, res) => {
  const access_token = req.body.access_token;
  const artist_name = req.body.artist;

  console.log('Access Token:', access_token); // Afficher le token pour déboguer
  console.log('Artist Name:', artist_name); // Afficher le nom de l'artiste

  // Recherche l'ID de l'artiste
  axios({
    method: 'get',
    url: `https://api.spotify.com/v1/search`,
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
    params: {
      q: artist_name,
      type: 'artist',
      limit: 1,
    },
  })
    .then((response) => {
      console.log('Response:', response.data); // Afficher la réponse de l'API pour déboguer
      const artist = response.data.artists.items[0];

      if (!artist) {
        return res.send('Artiste non trouvé');
      }

      // Ajoute l'artiste aux favoris
      axios({
        method: 'put',
        url: `https://api.spotify.com/v1/me/following?type=artist&ids=${artist.id}`,
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      })
        .then(() => {
          res.send(`${artist.name} a été ajouté à vos favoris !`);
        })
        .catch((error) => {
          console.error('Erreur lors de l\'ajout en favoris:', error);
          res.send('Erreur lors de l\'ajout en favoris');
        });
    })
    .catch((error) => {
      console.error('Erreur lors de la recherche de l\'artiste:', error.response.data); // Afficher les détails de l'erreur
      res.send('Erreur lors de la recherche de l\'artiste');
    });
});

// Route pour ajouter une musique aux favoris
app.post('/add-track', (req, res) => {
  const access_token = req.body.access_token; // Token d'accès de l'utilisateur
  const track_name = req.body.track_name; // Nom de la musique à rechercher

  console.log('Access Token:', access_token); // Afficher le token pour déboguer
  console.log('Track Name:', track_name); // Afficher le nom de la musique

  // Recherche l'ID de la musique
  axios({
    method: 'get',
    url: `https://api.spotify.com/v1/search`,
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
    params: {
      q: track_name,
      type: 'track',
      limit: 1,
    },
  })
    .then((response) => {
      const track = response.data.tracks.items[0]; // Récupérer la première musique

      if (!track) {
        return res.send('Musique non trouvée');
      }

      console.log('Track ID:', track.id); // Afficher l'ID de la musique

      // Ajoute la musique aux favoris
      axios({
        method: 'put',
        url: `https://api.spotify.com/v1/me/tracks?ids=${track.id}`,
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      })
        .then(() => {
          res.send(`La musique "${track.name}" a été ajoutée à vos favoris !`);
        })
        .catch((error) => {
          console.error('Erreur lors de l\'ajout en favoris:', error.response.data);
          res.send('Erreur lors de l\'ajout en favoris');
        });
    })
    .catch((error) => {
      console.error('Erreur lors de la recherche de la musique:', error.response.data);
      res.send('Erreur lors de la recherche de la musique');
    });
});

app.post('/create-playlist', (req, res) => {
  const access_token = req.body.access_token;
  const playlist_name = req.body.playlist_name;

  // Vérifie que le token est valide et récupère l'ID de l'utilisateur
  axios({
    method: 'get',
    url: 'https://api.spotify.com/v1/me',
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  })
    .then((response) => {
      const userId = response.data.id; // Récupère l'ID de l'utilisateur

      // Créer la playlist pour l'utilisateur
      return axios({
        method: 'post',
        url: `https://api.spotify.com/v1/users/${userId}/playlists`, // Utilise l'ID de l'utilisateur
        headers: {
          Authorization: `Bearer ${access_token}`,
          'Content-Type': 'application/json',
        },
        data: {
          name: playlist_name,
          public: false, // true si tu veux que la playlist soit publique
        },
      });
    })
    .then((response) => {
      res.send(`La playlist "${response.data.name}" a été créée avec succès !`);
    })
    .catch((error) => {
      console.error('Erreur lors de la création de la playlist:', error.response.data);
      res.send(`Erreur lors de la création de la playlist: ${error.response.data.error.message}`);
    });
});

app.post('/add-song-to-playlist', (req, res) => {
  const access_token = req.body.access_token;
  const playlist_name = req.body.playlist_name;
  const track_name = req.body.track_name;
  let playlist;

  // Vérifie que le token est valide et récupère l'ID de l'utilisateur
  axios({
    method: 'get',
    url: 'https://api.spotify.com/v1/me',
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  })
    .then((response) => {
      const userId = response.data.id;

      // Recherche l'ID de la playlist par son nom
      return axios({
        method: 'get',
        url: `https://api.spotify.com/v1/users/${userId}/playlists`,
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      });
    })
    .then((response) => {
      const playlists = response.data.items;
      playlist = playlists.find(p => p.name.toLowerCase() === playlist_name.toLowerCase());

      if (!playlist) {
        return res.send(`Playlist "${playlist_name}" non trouvée.`);
      }

      // Recherche l'ID de la chanson par son nom
      return axios({
        method: 'get',
        url: `https://api.spotify.com/v1/search`,
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
        params: {
          q: track_name,
          type: 'track',
          limit: 1,
        },
      });
    })
    .then((response) => {
      // Vérifie si des morceaux ont été trouvés
      const track = response.data.tracks && response.data.tracks.items[0];


      if (!track) {
        return res.send(`Chanson "${track_name}" non trouvée.`);
      }

      // Ajoute la chanson à la playlist
      return axios({
        method: 'post',
        url: `https://api.spotify.com/v1/playlists/${playlist.id}/tracks`,
        headers: {
          Authorization: `Bearer ${access_token}`,
          'Content-Type': 'application/json',
        },
        data: {
          uris: [track.uri],
        },
      });
    })
    .then(() => {
      // Envoie la réponse au client
      res.send(`La chanson "${track_name}" a été ajoutée à la playlist "${playlist_name}".`);
    })
    .catch((error) => {
      if (error.response) {
        // Vérifie si une réponse a déjà été envoyée
        if (!res.headersSent) {
          res.send(`Erreur lors de l'ajout de la chanson à la playlist: ${error.response.data.error.message}`);
        }
      } else {
        // Vérifie si une réponse a déjà été envoyée
        if (!res.headersSent) {
          res.send(`Erreur lors de l'ajout de la chanson à la playlist: ${error.message}`);
        }
      }
    });
});

app.post('/start-musique', (req, res) => {
  const access_token = req.body.access_token;
  const track_name = req.body.track_name;

  // Étape 1 : Recherche l'ID de la chanson
  axios({
    method: 'get',
    url: 'https://api.spotify.com/v1/search',
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
    params: {
      q: track_name,
      type: 'track',
      limit: 1,
    },
  })
    .then((response) => {
      if (!response.data.tracks || response.data.tracks.items.length === 0) {
        return res.status(404).send('Chanson non trouvée');
      }

      const track = response.data.tracks.items[0];
      const trackId = track.id;

      // Étape 2 : Lancer la lecture de la chanson
      axios({
        method: 'put',
        url: 'https://api.spotify.com/v1/me/player/play',
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
        data: {
          uris: [`spotify:track:${trackId}`],
        },
      })
        .then(() => {
          res.send(`La musique ${track.name} a été lancée.`);
        })
        .catch((error) => {
          console.error('Erreur lors de la lecture de la musique:', error.response?.data || error.message);
          res.status(500).send('Erreur lors de la lecture de la musique');
        });
    })
    .catch((error) => {
      console.error('Erreur lors de la recherche de la chanson:', error.response?.data || error.message);
      res.status(500).send('Erreur lors de la recherche de la chanson');
    });
});

// Serveur écoute sur le port 8888
app.listen(8888, () => {
  console.log('Serveur en cours d\'exécution sur http://localhost:8888');
});


const intervalPolling = 5000; // Vérifie toutes les 5 secondes
let isMusicPlaying = false;

// Fonction pour vérifier l'état de lecture
function checkCurrentlyPlaying() {
  axios({
    method: 'get',
    url: 'https://api.spotify.com/v1/me/player/currently-playing',
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  })
    .then((response) => {
      if (response.status === 204) {
        if (isMusicPlaying) {
          console.log("La musique s'est arrêtée.");
          isMusicPlaying = false;
        }
        return;
      }

      const isPlaying = response.data.is_playing;
      const trackName = response.data.item.name;

      if (isPlaying && !isMusicPlaying) {
        console.log(`Musique lancée: ${trackName}`);
        isMusicPlaying = true;
      } else if (!isPlaying && isMusicPlaying) {
        console.log("La musique s'est arrêtée.");
        isMusicPlaying = false;
      }
    })
    .catch((error) => {
      if (error.response && error.response.status === 401) {
        // Token expiré, régénérer un nouveau token
        console.log('Token expiré, régénération en cours...');
        refreshAccessToken().then(() => {
          // Relance la requête après la régénération du token
          checkCurrentlyPlaying();
        });
      } else {
        console.error('Erreur lors de la vérification de l\'état de lecture:', error.message);
      }
    });
}

app.post('/start-music-check', (req, res) => {
  access_token = req.body.access_token; // Stocker le token
  startMusicCheckPolling();
  res.send('Surveillance de la musique démarrée.');
});

function startMusicCheckPolling() {
  console.log("Démarrage de la surveillance de la lecture musicale...");
  setInterval(() => {
    checkCurrentlyPlaying();
  }, intervalPolling);
}
