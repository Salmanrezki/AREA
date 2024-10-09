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
      <div v-if="parsedContent.length">
        <h3>Parsed Content:</h3>
        <ul>
          <li v-for="(item, index) in parsedContent" :key="index">
            {{ item.key }}: {{ item.value }}
          </li>
        </ul>
        <v-btn @click="sendDataToServer(parsedJsonContent)" color="primary" :disabled="!parsedContent.length">
          Send Data to Server
        </v-btn>
      </div>
    </v-container>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'FileParserPage',
  data() {
    return {
      selectedFile: null,
      parsedContent: [],
      parsedJsonContent: null,
    };
  },
  methods: {
    readFile() {
      if (!this.selectedFile) {
        this.parsedContent = [{ key: 'Error', value: 'Please select a file.' }];
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target.result;

        try {
          const jsonContent = JSON.parse(content);
          this.parseContent(jsonContent);
          this.parsedJsonContent = jsonContent;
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
    },

    async sendDataToServer(jsonContent) {
      if (!jsonContent) {
        this.showPopupMessage('No data to send.');
        return;
      }

      try {
        const token = sessionStorage.getItem('authToken');
        const url = 'http://localhost:4242/components/gmail/connect';

        const data = {
          client_id: jsonContent.web.client_id,
          project_id: jsonContent.web.project_id,
          auth_uri: jsonContent.web.auth_uri,
          token_uri: jsonContent.web.token_uri,
          auth_provider_x509_cert_url: jsonContent.web.auth_provider_x509_cert_url,
          client_secret: jsonContent.web.client_secret,
          redirect_uris: jsonContent.web.redirect_uris,
        };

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
</style>
