<template>
  <div class="d-block modules-menu">
    <div v-for="(moduleData, moduleName) in modules_data_dict" :key="moduleName">
      <v-btn class="mr-2">
        <v-icon class="menu-status"
          :color="moduleData.status === 'connected' ? 'green' : '#a11'"
        >
          mdi-circle
        </v-icon>
        {{ moduleName }}
      </v-btn>
      <v-if v-show="moduleData.status === 'connected'">
        <div v-for="node in moduleData.data" :key="node.id" class="module-block"
        @click="rectangles.push({
          id: rectangles.length + 1,
          name: node.name,
          style: {
            width: '80px',
            height: '80px',
            backgroundColor: '#42a5f5',
            position: 'absolute',
            top: '100px',
            left: '100px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
            textAlign: 'center',
            borderRadius: '8px',  // Bordures arrondies
            boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',  // Ombre légère
          },
        })">
          {{ node.name }}
        </div>
      </v-if>
    </div>
  </div>
  <div>
    <HeaderPage />  
    <v-container class="mt-5">
      <!-- Titre principal -->
      <v-row justify="center">
        <v-col cols="12" class="text-center">
          <h1>Actions & Reactions</h1>
        </v-col>
      </v-row>

      <!-- Conteneur des rectangles et du canvas -->
      <v-row justify="center">
        <v-col cols="12" md="8" class="rectangle-container-wrapper">
          <v-sheet
            elevation="2"
            rounded="lg"
            class="rectangle-container"
            @mousemove="dragRectangle"
            @mouseup="stopDragging"
            @mouseleave="stopDragging"
          >
            <!-- Canvas pour dessiner les lignes -->
            <canvas ref="canvas" class="connection-canvas"></canvas>

            <!-- Rectangles générés dynamiquement -->
            <div 
              v-for="rect in rectangles" 
              :key="rect.id"
              :style="rect.style"
              class="rectangle"
              @mousedown.left="startDragging(rect.id, $event)"
              @contextmenu.prevent="selectRectangle(rect.id, $event)"
            >
              <span class="rectangle-name">{{ rect.name }}</span>
            </div>
          </v-sheet>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import HeaderPage from '../header.vue';
import axios from 'axios';

export default {
  name: 'ActionReactionPage',
  components: {
    HeaderPage,
  },
  data() {
    return {
      modules: [],
      modules_data_dict: {},
      nodes: [
        [
          { id: 1, name: 'Instagram', x: 100, y: 100 },
          { id: 2, name: 'Facebook', x: 200, y: 200 }
        ],
        [
          { id: 3, name: 'Google', x: 300, y: 300 },
          { id: 4, name: 'Discord', x: 400, y: 50 },
          { id: 5, name: 'YouTube', x: 60, y: 190 }
        ]
      ],
      rectangles: [],
      dragging: false,
      draggedRectangleId: null,
      offsetX: 0,
      offsetY: 0,
      selectedRectangles: [],  // Rectangles sélectionnés pour créer une connexion
      connections: [],  // Liste des connexions (lignes) entre rectangles
      dashOffset: 0,  // Décalage pour l'animation des pointillés
      serverUrl: import.meta.env.VITE_SERVER_URL
    };
  },
  mounted() {
    this.updateData();
    this.getProfile();
    this.createRectangles();
    this.resizeCanvas();
    window.addEventListener('resize', this.resizeCanvas);
    this.animate();  // Démarrer l'animation
  },
  methods: {

    
    async getModuleAssets(module) {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/components/' + module;
        const response = await axios.get(url, {
            headers: {
                'Authorization': `Bearer ${token}`
              },
            });
          console.log(response.data);
          return response.data;
      } catch (error) {
        console.error('Error during password update:', error);
          return;
      }
    },

    async updateData() {
      this.modules = await this.getComponents();
      for (let component of this.modules) {
        this.modules_data_dict[component] = {
          data: this.modules[component],
          status: await this.getComponentStatus(component)
        };
        this.modules_data_dict[component].data = [];
        if (this.modules_data_dict[component].status === 'connected')
          for (let node of await this.getModuleAssets(component)) {
            this.modules_data_dict[component].data.push({
              id: node.id,
              name: node.name,
              action: node.action
            });
          }
      }
    },

    async getComponents() {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/components';
        const response = await axios.get(url, {
            headers: {
                'Authorization': `Bearer ${token}`
              },
            });
          return response.data;
      } catch (error) {
          console.error('Error during password update:', error);
          return;
      }
    },

    async getComponentStatus(component) {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/components/' + component + '/status';
        const response = await axios.get(url, {
            headers: {
                'Authorization': `Bearer ${token}`
              },
            });
          return response.data.message;
      } catch (error) {
          console.error('Error during password update:', error);
          return;
      }
    },

    async getProfile() {
      try {
        const token = sessionStorage.getItem('authToken');
        const url = this.serverUrl + '/getActionReaction';
        const response = await axios.post(url, null, {
            headers: {
                'Authorization': `Bearer ${token}`
              },
            });
          console.log(response.data);
          return response.data;
      } catch (error) {
          console.error('Error during password update:', error);
          return;
      }
    },

    createRectangles() {
      for (let row of this.nodes) {
        for (let node of row) {
          this.rectangles.push({
            id: node.id,
            name: node.name,
            style: {
              width: '80px',
              height: '80px',
              backgroundColor: '#42a5f5',
              position: 'absolute',
              top: `${node.y}px`,
              left: `${node.x}px`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 'bold',
              textAlign: 'center',
              borderRadius: '8px',  // Bordures arrondies
              boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',  // Ombre légère
            },
          });
        }
      }
    },

    // Redimensionne le canvas pour s'adapter au conteneur
    resizeCanvas() {
      const canvas = this.$refs.canvas;
      const container = canvas.parentElement;
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
      this.drawConnections(); // Redessiner les connexions après redimensionnement
    },

    // Sélectionne un rectangle pour le connecter à un autre
    selectRectangle(id, event) {
      event.preventDefault(); // Empêcher le menu contextuel par défaut
      this.selectedRectangles.push(id);
      if (this.selectedRectangles.length === 2) {
        this.createConnection(this.selectedRectangles[0], this.selectedRectangles[1]);
        this.selectedRectangles = [];  // Réinitialiser après avoir sélectionné deux rectangles
      }
      this.drawConnections();
    },

    // Crée une connexion (ligne) entre deux rectangles
    createConnection(rectId1, rectId2) {
      if (this.connections.some(c => c.from === rectId1 && c.to === rectId2)) {
        this.connections = this.connections.filter(c => c.from !== rectId1 || c.to !== rectId2);
        return;
      }
      if (rectId1 !== rectId2)
        this.connections.push({ from: rectId1, to: rectId2 });
    },

    // Dessine toutes les connexions (lignes) sur le canvas
    drawConnections() {
      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext('2d');
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      this.connections.forEach((connection) => {
        const rect1 = this.rectangles.find(r => r.id === connection.from);
        const rect2 = this.rectangles.find(r => r.id === connection.to);

        const rect1Center = this.getRectangleCenter(rect1);
        const rect2Center = this.getRectangleCenter(rect2);

        // Dessiner la courbe de Bézier entre les centres des deux rectangles
        this.drawDashedBezierCurve(ctx, rect1Center.x, rect1Center.y, rect2Center.x, rect2Center.y);
      });
    },

    // Calcule le centre d'un rectangle
    getRectangleCenter(rect) {
      const top = parseFloat(rect.style.top);
      const left = parseFloat(rect.style.left);
      const width = parseFloat(rect.style.width);
      const height = parseFloat(rect.style.height);

      return {
        x: left + width / 2,
        y: top + height / 2,
      };
    },

    // Dessine une courbe de Bézier avec des pointillés entre deux points
    drawDashedBezierCurve(ctx, fromX, fromY, toX, toY) {
      const cp1X = fromX + (toX - fromX) / 2;
      const cp1Y = fromY;
      const cp2X = fromX + (toX - fromX) / 2;
      const cp2Y = toY;

      ctx.beginPath();
      ctx.setLineDash([10, 15]);  // Définir les pointillés
      ctx.lineDashOffset = this.dashOffset;  // Définir le décalage pour l'animation
      ctx.moveTo(fromX, fromY);
      ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, toX, toY);
      ctx.strokeStyle = '#444';  // Couleur des lignes
      ctx.lineWidth = 5;
      ctx.stroke();
    },

    // Commence le déplacement d'un rectangle
    startDragging(id, event) {
      if (event.button !== 0) return; // Ne pas démarrer le déplacement si ce n'est pas un clic gauche

      this.dragging = true;
      this.draggedRectangleId = id;

      const rect = this.rectangles.find(r => r.id === id);
      const rectTop = parseFloat(rect.style.top);
      const rectLeft = parseFloat(rect.style.left);

      this.offsetX = event.clientX - rectLeft;
      this.offsetY = event.clientY - rectTop;
    },

    // Gère le déplacement des rectangles
    dragRectangle(event) {
      if (!this.dragging) return;

      const rect = this.rectangles.find(r => r.id === this.draggedRectangleId);
      if (!rect) return;

      let newTop = event.clientY - this.offsetY;
      let newLeft = event.clientX - this.offsetX;

      newTop = Math.max(0, Math.min(350 - parseFloat(rect.style.height), newTop));
      newLeft = Math.max(0, Math.min(550 - parseFloat(rect.style.width), newLeft));

      rect.style.top = `${newTop}px`;
      rect.style.left = `${newLeft}px`;

      // Redessiner les lignes après déplacement
      this.drawConnections();
    },

    // Arrête le déplacement
    stopDragging() {
      this.dragging = false;
      this.draggedRectangleId = null;
    },

    // Anime les pointillés
    animate() {
      this.dashOffset -= 1;  // Déplacer les pointillés
      this.drawConnections();  // Redessiner les connexions
      requestAnimationFrame(this.animate);  // Continuer l'animation
    },
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeCanvas);
  },
}
</script>

<style scoped>
.rectangle-container-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%; /* Pour centrer verticalement */
}

.rectangle-container {
  position: relative;
  width: 600px;
  height: 400px;
  background-color: #f9f9f9; /* Couleur de fond douce */
  overflow: hidden;
}

.connection-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none; /* Pour que le canvas n'interfère pas avec les événements des rectangles */
}
.rectangle {
  cursor: pointer;
  transition: top 0.1s ease, left 0.1s ease;
}

.rectangle-name {
  font-size: 14px;
  color: white;
}

.modules-menu {
  position: absolute;
  background-color: #f3f3f3;
  display: block;
  width: 200px;
  height: calc(100% - 64px);
  justify-content: center;
  margin-top: 0px;
  padding: 10px;
}

.modules-menu .v-btn {
  width: 100%;
  height: 30px;
  background-color: #0059ce;
  color: white;
  margin-bottom: 10px;
}

.menu-status {
  color: green;
  position: absolute;
  left: 5px;
}

.module-block {
  position: relative;
  background-color: white;
  height: 100px;
  color: rgb(68, 68, 68);
  margin-left: auto;
  padding-left: 5px;
  margin-bottom: 10px;
  border-radius: 5px;
  /* text-align: center; */
  font-weight: bold;
  font-size: 18px;
}

.module-block::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 5px;
  height: 100%;
  background-color: #3e92ff;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
}

.module-block:hover {
  background-color: #3e92ff;
  color: white;
  cursor: pointer;
}

</style>