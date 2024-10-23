/*
** EPITECH PROJECT, 2024
** B-DEV-500-LIL-5-1-area-salman.rezki
** File description:
** fichier contenant les fonctions pour spotify
*/

const axios = require('axios');
const { getSpotifyTokenUserEmail } = require('../../DB/script/queriesfonction');
const { setSpotifyToken } = require('../../DB/script/queriesfonction');
const { deleteSpotifyToken } = require('../../DB/script/queriesfonction');
const querystring = require('querystring');

/**
 * Fonction pour rafraîchir le token d'accès de l'utilisateur Spotify.
 * Utilise le refresh token pour obtenir un nouveau token d'accès.
 *
 * @param {Object[]} token - Tableau contenant les informations du token de l'utilisateur.
 * @returns {Promise<boolean>} - Résout à true si le token d'accès est rafraîchi, sinon false.
 * @throws {Error} - En cas d'erreur durant le processus.
 */
async function refreshAccessToken(token) {
    try {
        const response = await axios({
            method: 'post',
            url: 'https://accounts.spotify.com/api/token',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            data: querystring.stringify({
                grant_type: 'refresh_token',
                refresh_token: token[0].refresh_token,
                client_id: token[0].client_id,
                client_secret: token[0].client_secret,
            }),
        });
        const newToken = {
            UserId: token[0].user_id,
            UserEmail: token[0].user_email,
            access_token: response.data.access_token,
            refresh_token: token[0].refresh_token,
            client_id: token[0].client_id,
            client_secret: token[0].client_secret,
        }
        deleteSpotifyToken(newToken);
        setSpotifyToken(newToken);
        return true;
    } catch (error) {
        console.error('Erreur lors de la régénération du token:', error.response?.data || error.message);
        throw error;
    }
}

/**
 * Ajoute un artiste aux favoris de l'utilisateur Spotify.
 *
 * @param {string} artist_name - Nom de l'artiste à ajouter.
 * @param {string} user_email - Email de l'utilisateur.
 * @returns {Promise<boolean>} - Résout à true si l'artiste est ajouté, sinon false.
 * @throws {Error} - En cas d'erreur, comme un token invalide.
 */
async function add_artist_to_favorites(artist_name, user_email) {
    let token;
    try {
        const action = { UserEmail:user_email }
        token = await getSpotifyTokenUserEmail(action);
        if (!token)
            return false;
        const access_token = token[0].access_token;
        const searchResponse = await axios({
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
        });
        const artist = searchResponse.data.artists.items[0];
        if (!artist)
            return false;
        await axios({
            method: 'put',
            url: `https://api.spotify.com/v1/me/following?type=artist&ids=${artist.id}`,
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        });
        return true;
    } catch (error) {
        if (error.response && error.response.data) {
            try {
                token = await refreshAccessToken(token);
            } catch (refreshError) {
                return false;
            }
        }
        return false;
    }
}

/**
 * Ajoute une piste à la bibliothèque de l'utilisateur Spotify.
 *
 * @param {string} track_name - Nom de la piste à ajouter.
 * @param {string} user_email - Email de l'utilisateur.
 * @returns {Promise<boolean>} - Résout à true si la piste est ajoutée, sinon false.
 * @throws {Error} - En cas d'erreur, comme un token invalide.
 */
async function add_track(track_name, user_email) {
    let token;
    try {
        const action = { UserEmail:user_email }
        token = await getSpotifyTokenUserEmail(action);
        if (!token)
            return false;
        const access_token = token[0].access_token;
        const searchResponse = await axios({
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
        const track = searchResponse.data.tracks.items[0];
        if (!track)
            return false;
        await axios({
            method: 'put',
            url: `https://api.spotify.com/v1/me/tracks?ids=${track.id}`,
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        });
        return true;
    } catch (error) {
        if (error.response && error.response.data) {
            try {
                token = await refreshAccessToken(token);
            } catch (refreshError) {
                return false;
            }
        }
        return false;
    }
}

/**
 * Crée une nouvelle playlist sur le compte Spotify de l'utilisateur.
 *
 * @param {string} playlist_name - Nom de la playlist à créer.
 * @param {string} user_email - Email de l'utilisateur.
 * @returns {Promise<boolean>} - Résout à true si la playlist est créée, sinon false.
 * @throws {Error} - En cas d'erreur, comme un token invalide.
 */
async function create_playlist(playlist_name, user_email) {
    let token;
    try {
        const action = { UserEmail:user_email }
        token = await getSpotifyTokenUserEmail(action);
        if (!token)
            return false;

        const access_token = token[0].access_token;
        const userResponse = await axios({
            method: 'get',
            url: 'https://api.spotify.com/v1/me',
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        });
        const userId = userResponse.data.id;
        if (!userId)
            return false;
        const playlistResponse = await axios({
            method: 'post',
            url: `https://api.spotify.com/v1/users/${userId}/playlists`,
            headers: {
                Authorization: `Bearer ${access_token}`,
                'Content-Type': 'application/json',
            },
            data: {
                name: playlist_name,
                public: false,
            },
        });
        if (playlistResponse.data && playlistResponse.data.name)
            return true;
        else
            return false;
    } catch (error) {
        if (error.response && error.response.data) {
            try {
                token = await refreshAccessToken(token);
            } catch (refreshError) {
                return false;
            }
        }
        return false;
    }
}

/**
 * Ajoute une piste à une playlist spécifiée dans le compte Spotify de l'utilisateur.
 *
 * @param {string} playlist_name - Nom de la playlist.
 * @param {string} track_name - Nom de la piste à ajouter.
 * @param {string} user_email - Email de l'utilisateur.
 * @returns {Promise<boolean>} - Résout à true si la piste est ajoutée, sinon false.
 * @throws {Error} - En cas d'erreur, comme un token invalide.
 */
async function add_track_in_playlist(playlist_name, track_name, user_email) {
    let token;
    try {
        const action = { UserEmail:user_email }
        token = await getSpotifyTokenUserEmail(action);
        if (!token)
            return false;
        const access_token = token[0].access_token;
        const userResponse = await axios({
            method: 'get',
            url: 'https://api.spotify.com/v1/me',
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        });
        const userId = userResponse.data.id;
        const playlistResponse = await axios({
            method: 'get',
            url: `https://api.spotify.com/v1/users/${userId}/playlists`,
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        });
        const playlists = playlistResponse.data.items;
        const playlist = playlists.find(p => p.name.toLowerCase() === playlist_name.toLowerCase());
        if (!playlist)
            return false;
        const trackResponse = await axios({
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
        const track = trackResponse.data.tracks && trackResponse.data.tracks.items[0];
        if (!track)
            return false;
        await axios({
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
        return true;
    } catch (error) {
        if (error.response && error.response.data) {
            try {
                token = await refreshAccessToken(token);
            } catch (refreshError) {
                return false;
            }
        }
        return false;
    }
}

/**
 * Joue une piste spécifiée sur le compte Spotify de l'utilisateur.
 *
 * @param {string} track_name - Nom de la piste à jouer.
 * @param {string} user_email - Email de l'utilisateur.
 * @returns {Promise<boolean>} - Résout à true si la piste commence à jouer, sinon false.
 * @throws {Error} - En cas d'erreur, comme un token invalide.
 */
async function start_track(track_name, user_email) {
    let token;
    try {
        const action = { UserEmail:user_email }
        token = await getSpotifyTokenUserEmail(action);
        if (!token)
            return false;
        const access_token = token[0].access_token;
        const searchResponse = await axios({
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
        });
        const tracks = searchResponse.data.tracks && searchResponse.data.tracks.items;
        if (!tracks || tracks.length === 0)
            return false;
        const track = tracks[0];
        const trackId = track.id;
        await axios({
            method: 'put',
            url: 'https://api.spotify.com/v1/me/player/play',
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
            data: {
                uris: [`spotify:track:${trackId}`],
            },
        });
        return true;
    } catch (error) {
        if (error.response && error.response.data) {
            try {
                token = await refreshAccessToken(token);
            } catch (refreshError) {
                return false;
            }
        }
        return false;
    }
}


/**
 * Verifie si une piste est lancé sur le compte Spotify de l'utilisateur.
 *
 * @param {string} user_email - Email de l'utilisateur.
 * @returns {Promise<boolean>} - Résout à true si une piste est jouer, sinon false.
 * @throws {Error} - En cas d'erreur, comme un token invalide.
 */
async function checkCurrentlyPlaying(user_email) {
    let token;
    try {
        const action = { UserEmail:user_email }
        token = await getSpotifyTokenUserEmail(action);
        if (!token)
            return false;
        const access_token = token[0].access_token;
        const response = await axios({
            method: 'get',
            url: 'https://api.spotify.com/v1/me/player/currently-playing',
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        });
        if (response.status === 204)
            return false;
        const isPlaying = response.data.is_playing;
        const trackName = response.data.item?.name;
        if (isPlaying)
            return true;
        else
            return false;

    } catch (error) {
        if (error.response && error.response.data) {
            try {
                token = await refreshAccessToken(token);
            } catch (refreshError) {
                return false;
            }
        }
        return false;
    }
}

module.exports = {
    add_artist_to_favorites,
    add_track,
    create_playlist,
    add_track_in_playlist,
    start_track,
    checkCurrentlyPlaying
};
