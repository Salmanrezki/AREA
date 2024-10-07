<template>
    <div>
      <HeaderPage />
      <v-container>
        <h1>Parsed JSON File</h1>
  
        <!-- File input field -->
        <v-file-input
          v-model="selectedFile"
          label="Upload File"
          prepend-icon="mdi-paperclip"
          accept="application/json"
          show-size
          @change="readFile"
        ></v-file-input>
  
        <!-- Display parsed file content -->
        <div v-if="parsedContent.length">
          <h3>Parsed Content:</h3>
          <ul>
            <li v-for="(item, index) in parsedContent" :key="index">
              {{ item.key }}: {{ item.value }}
            </li>
          </ul>
        </div>
      </v-container>
    </div>
  </template>
  
  <script>
  import HeaderPage from '../header.vue';
  
  export default {
    name: 'FileParserPage',
    components: {
      HeaderPage,
    },
    data() {
      return {
        selectedFile: null, // Variable to hold the selected file
        parsedContent: [], // Array to hold parsed key-value pairs
      };
    },
    methods: {
      readFile() {
        if (!this.selectedFile) {
          this.parsedContent = [{ key: 'Error', value: 'Please select a file.' }];
          return;
        }
  
        const reader = new FileReader();
  
        // Read the file as text
        reader.onload = (e) => {
          const content = e.target.result;
  
          try {
            // Parse JSON content
            const jsonContent = JSON.parse(content);
            this.parseContent(jsonContent);
          } catch (error) {
            this.parsedContent = [{ key: 'Error', value: 'Failed to parse JSON file.' }];
          }
        };
  
        reader.readAsText(this.selectedFile);
      },
      parseContent(jsonContent) {
        // Extract the "web" object from the JSON content
        const webContent = jsonContent.web;
  
        // Clear the existing parsed content
        this.parsedContent = [];
  
        // Push key-value pairs from the web object into the parsedContent array
        for (const key in webContent) {
          if (webContent.hasOwnProperty(key)) {
            this.parsedContent.push({ key, value: webContent[key] });
          }
        }
  
        // If no valid content was found, show a message
        if (this.parsedContent.length === 0) {
          this.parsedContent = [{ key: 'Error', value: 'No valid key-value pairs found.' }];
        }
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