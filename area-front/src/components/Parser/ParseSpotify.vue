<template>
    <div>
        <v-container>
            <h1>Send Spotify data</h1>
            <v-text-field label="Spotify data" placeholder="Client_id" type="string" v-model="client_id"></v-text-field>
            <v-text-field label="Spotify data" placeholder="Client_secret" type="string" v-model="client_secret"></v-text-field>
            <v-text-field label="Spotify data" placeholder="Redirect_uri" type="string" v-model="redirect_uri"></v-text-field>
            <div>
                <v-btn @click="sendDataToServer" color="primary">
                    Send Data to Server
                </v-btn>
                <v-icon class="info" @click="showInfo">mdi-information</v-icon>
            </div>
        </v-container>
    </div>
</template>
  
  <script>
  import axios from 'axios';
  
  export default {
    name: 'SpotifyParserPage',
    data() {
      return {
        client_id: '',
        client_secret: '',
        redirect_uri: '',
        serverUrl: import.meta.env.VITE_SERVER_URL,
      };
    },
    methods: {
        showInfo() {
            // redirect to the spotify documentation
            window.open('https://developer.spotify.com/documentation/general/guides/app-settings/', '_blank');
        },
        async sendDataToServer() {
            try {
                const token = sessionStorage.getItem('authToken');
                const url = this.serverUrl + '/components/spotify/connect';
                const data = {
                    client_id: this.client_id,
                    client_secret: this.client_secret,
                    redirect_uri: this.redirect_uri,
                };
                const response = await axios.post(url, data, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                });
                console.log('Sending data to server:', data);
                console.log('Data sent to server:', response.data);
                console.log('Data sent to server url:', response.data.authUrl);
                if (response.data.authUrl) {
                    window.location.href = response.data.authUrl;
                }
            } catch (error) {
                console.error("Error sending data to server:", error);
                this.showPopupMessage('Failed to send data to the server.');
            }
        },

        showPopupMessage(message) {
            alert(message);
        },
    },
};
  </script>
  
  <style scoped>
  ul {
    list-style-type: none;
    padding: 0;
  }
  
  li {
    background-color: #f9f9f9;
    padding: 8px;
    margin: 5px 0;
    border-radius: 5px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
  .info {
    color: #2196F3;
    bottom: -10px;
    left: 5px;
  }
  </style>