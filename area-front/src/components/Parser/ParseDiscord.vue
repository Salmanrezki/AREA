<template>
    <div>
        <v-container>
            <h1>Send Discord data</h1>
            <v-text-field label="Discord data" placeholder="Discord" type="string" v-model="discordData"></v-text-field>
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
    name: 'DiscordParserPage',
    data() {
      return {
        discordData: '',
        serverUrl: import.meta.env.VITE_SERVER_URL,
      };
    },
    methods: {
        showInfo() {
            // redirect to the discord documentation
            window.open('https://discord.com/developers/docs/intro', '_blank');},
        async sendDataToServer() {
            console.log('Sending data to server:', this.discordData);
            try {
                const token = sessionStorage.getItem('authToken');
                const url = this.serverUrl + '/components/discord/connect';
                const response = await axios.post(url, { data: this.discordData }, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                });
                // console.log('Sending data to server:', data);
                console.log('Response of the server:', response.data);
                console.log('The url of the server:', response.data.authUrl);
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