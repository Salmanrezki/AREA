<template>
    <div>
      <v-container>
        <h1>Parsed JSON File</h1>
        <v-file-input
          v-model="selectedFile"
          label="Upload File"
          prepend-icon="mdi-paperclip"
          accept="application/json"
          show-size
          @change="readFile"
        ></v-file-input>
        <div>
          <v-btn @click="sendDataToServer(parsedJsonContent)" color="primary" :disabled="!parsedContent.length">
            Send Data to Server
          </v-btn>
        </div>
        <v-icon class="info" @click="showInfo">mdi-information</v-icon>
      </v-container>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    name: 'CalendarParserPage',
    data() {
      return {
        selectedFile: null,
        parsedContent: [],
        parsedJsonContent: null,
        serverUrl: import.meta.env.VITE_SERVER_URL,
      };
    },
    methods: {
      showInfo() {
        // redirect to the google documentation
        window.open('https://developers.google.com/identity/protocols/oauth2', '_blank');
      },
      readFile() {
        if (!this.selectedFile) {
          this.parsedContent = [{ key: 'Error', value: 'Please select a file.' }];
          return;
        }
  
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target.result;
  
          try {
            let jsonContent = JSON.parse(content);
            this.parseContent(jsonContent);
            this.parsedJsonContent = this.parsedContent;
            console.log('parsedJsonContent:', this.parsedJsonContent);
          } catch (error) {
            this.parsedContent = [{ key: 'Error', value: 'Failed to parse JSON file.' }];
          }
        };
  
        reader.readAsText(this.selectedFile);
      },
  
      parseContent(jsonContent) {
        // Trouver la première clé dont la valeur est un objet
        const firstValidKey = Object.keys(jsonContent).find(key => typeof jsonContent[key] === 'object');
  
        // Utiliser la valeur de la première clé valide trouvée, sinon traiter jsonContent directement
        let Content;
        if (firstValidKey) {
          Content = jsonContent[firstValidKey];
        } else {
          Content = jsonContent;
        }
        // Effacer le contenu analysé existant
        this.parsedContent = [];
  
        // Pousser les paires clé-valeur de l'objet Content dans le tableau parsedContent
        for (const key in Content) {
          if (Content.hasOwnProperty(key)) {
            this.parsedContent.push({ key, value: Content[key] });
          }
        }
  
        // Si aucun contenu valide n'a été trouvé, afficher un message
        if (this.parsedContent.length === 0) {
          this.parsedContent = [{ key: 'Error', value: 'No valid key-value pairs found.' }];
        }
        console.log('parsedContent:', this.parsedContent);
      },
  
      async sendDataToServer(jsonContent) {
        if (!jsonContent) {
          this.showPopupMessage('No data to send.');
          return;
        }
        try {
          const token = sessionStorage.getItem('authToken');
          const url = this.serverUrl + '/components/gmail/connect';
          console.log('Sending data to server:', jsonContent);
          const data = {
            client_id: jsonContent.find(item => item.key === "client_id").value,
            project_id: jsonContent.find(item => item.key === "project_id").value,
            auth_uri: jsonContent.find(item => item.key === "auth_uri").value,
            token_uri: jsonContent.find(item => item.key === "token_uri").value,
            auth_provider_x509_cert_url:jsonContent.find(item => item.key === "auth_provider_x509_cert_url").value,
            client_secret: jsonContent.find(item => item.key === "client_secret").value,
            redirect_uris: [ this.serverUrl + '/oauth2callback' ],
            urlfront: window.location.href,
          };
          console.log('Data to send:', data);
  
          const response = await axios.post(url, data, {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          });
  
          console.log(response.data);
          this.showPopupMessage('Data sent successfully!');
  
          if (response.data.authUrl) {
            window.location.href = response.data.authUrl;
          }
        } catch (error) {
          console.error('Error sending data to server:', error);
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