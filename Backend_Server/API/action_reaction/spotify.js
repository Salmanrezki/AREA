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

async function add_artist_to_favorites(artist_name, user_email) {
    try {
        const token = await getSpotifyTokenUserEmail(user_email);
        if (!token || !token.access_token)
            return false;

        const access_token = token.access_token;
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
        // if (error.response && error.response.data)
        //     console.error('Erreur Spotify:', error.response.data);
        // else
        //     console.error('Erreur inconnue:', error.message);
        return false;
    }
}

async function add_track(track_name, user_email) {
    try {
        const token = await getSpotifyTokenUserEmail(user_email);
        if (!token || !token.access_token)
            return false;
        const access_token = token.access_token;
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
        // if (error.response && error.response.data) {
        //     console.error('Erreur Spotify:', error.response.data);
        // } else {
        //     console.error('Erreur inconnue:', error.message);
        // }
        return false;
    }
}

async function create_playlist(playlist_name, user_email) {
    try {
        const token = await getSpotifyTokenUserEmail(user_email);
        if (!token || !token.access_token)
            return false;

        const access_token = token.access_token;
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
        if (playlistResponse.data && playlistResponse.data.name) {
            // console.log(`La playlist "${playlistResponse.data.name}" a été créée avec succès`);
            return true;
        } else {
            // console.error('Erreur lors de la création de la playlist');
            return false;
        }
    } catch (error) {
        // if (error.response && error.response.data) {
        //     console.error('Erreur Spotify:', error.response.data);
        // } else {
        //     console.error('Erreur inconnue:', error.message);
        // }
        return false;
    }
}

async function add_track_in_playlist(playlist_name, track_name, user_email) {
    try {
        const token = await getSpotifyTokenUserEmail(user_email);
        if (!token || !token.access_token)
            return false;
        const access_token = token.access_token;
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
        // if (error.response && error.response.data) {
        //     console.error('Erreur Spotify:', error.response.data);
        // } else {
        //     console.error('Erreur inconnue:', error.message);
        // }
        return false;
    }
}

async function start_track(track_name, user_email) {
    try {
        const token = await getSpotifyTokenUserEmail(user_email);
        if (!token || !token.access_token)
            return false;
        const access_token = token.access_token;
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
        // if (error.response && error.response.data) {
        //     console.error('Erreur Spotify:', error.response.data);
        // } else {
        //     console.error('Erreur inconnue:', error.message);
        // }
        return false;
    }
}

async function checkCurrentlyPlaying(user_email) {
    try {
        const token = await getSpotifyTokenUserEmail(user_email);
        if (!token || !token.access_token)
            return false;
        const access_token = token.access_token;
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
        // if (error.response && error.response.status === 401) {
        //     console.log('Token expiré, régénération en cours...');
        // } else {
        //     console.error('Erreur lors de la vérification de l\'état de lecture:', error.message);
        // }
        return false;
    }
}

module.exports = { add_artist_to_favorites, add_track, create_playlist, add_track_in_playlist, start_track, checkCurrentlyPlaying };
