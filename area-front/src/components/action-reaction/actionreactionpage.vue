<template>
  <div>
    <HeaderPage />
    <v-container>
      <h1>Actions & Reactions</h1>
      <div 
        class="rectangle-container" 
        @mousemove="dragRectangle"
        @mouseup="stopDragging"
        @mouseleave="stopDragging"
      >
        <!-- Canvas pour dessiner les lignes -->
        <canvas ref="canvas" class="connection-canvas"></canvas>

        <!-- Rectangles -->
        <div 
          class="rectangle" 
          v-for="rect in rectangles" 
          :key="rect.id" 
          :style="rect.style"
          @mousedown="startDragging(rect.id, $event)"
          @click="selectRectangle(rect.id)"
        >
          <span class="rectangle-name">{{ rect.name }}</span>
        </div>
      </div>
    </v-container>
  </div>
</template>

<script>
import HeaderPage from '../header.vue';

export default {
  name: 'ActionReactionPage',
  components: {
    HeaderPage,
  },
  data() {
    return {
      rectangles: [],
      dragging: false,
      draggedRectangleId: null,
      offsetX: 0,
      offsetY: 0,
      selectedRectangles: [],  // Rectangles sélectionnés pour créer une connexion
      connections: [],  // Liste des connexions (lignes) entre rectangles
    };
  },
  mounted() {
    this.createRectangles();
    this.resizeCanvas();
    window.addEventListener('resize', this.resizeCanvas);
  },
  methods: {
    // Crée les rectangles au démarrage
    createRectangles() {
      const names = ['Insta', 'Facebook', 'Google', 'Discord', 'youtube'];
      for (let i = 0; i < 5; i++) {
        this.rectangles.push({
          id: i,
          name: names[i],
          style: {
            width: '50px',
            height: '50px',
            backgroundColor: '#42a5f5',
            position: 'absolute',
            top: `${Math.random() * 350}px`,
            left: `${Math.random() * 550}px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
            textAlign: 'center',
          },
        });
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
    selectRectangle(id) {
      this.selectedRectangles.push(id);
      if (this.selectedRectangles.length === 2) {
        this.createConnection(this.selectedRectangles[0], this.selectedRectangles[1]);
        this.selectedRectangles = [];  // Réinitialiser après avoir sélectionné deux rectangles
      }
    },

    // Crée une connexion (ligne) entre deux rectangles
    createConnection(rectId1, rectId2) {
      if (rectId1 !== rectId2) {
        this.connections.push({ from: rectId1, to: rectId2 });
        this.drawConnections(); // Redessiner les connexions après création
      }
    },

    // Dessine toutes les connexions (lignes) sur le canvas
    drawConnections() {
      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);  // Effacer le canvas avant de redessiner

      this.connections.forEach((connection) => {
        const rect1 = this.rectangles.find(r => r.id === connection.from);
        const rect2 = this.rectangles.find(r => r.id === connection.to);

        const rect1Center = this.getRectangleCenter(rect1);
        const rect2Center = this.getRectangleCenter(rect2);

        // Dessiner la ligne entre les centres des deux rectangles
        ctx.beginPath();
        ctx.moveTo(rect1Center.x, rect1Center.y);
        ctx.lineTo(rect2Center.x, rect2Center.y);
        ctx.strokeStyle = '#ff0000';  // Couleur des lignes
        ctx.lineWidth = 2;
        ctx.stroke();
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

    // Commence le déplacement d'un rectangle
    startDragging(id, event) {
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
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeCanvas);
  },
}
</script>

<style scoped>
.rectangle-container {
  position: relative;
  width: 600px;
  height: 400px;
  border: 1px solid #ccc;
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
  transition: top 0.05s, left 0.05s;
}
.rectangle-name {
  font-size: 14px;
  color: white;
}
</style>
