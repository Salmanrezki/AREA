<template>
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

export default {
  name: 'ActionReactionPage',
  components: {
    HeaderPage,
  },
  data() {
    return {
      nodes: [
        { id: 1, name: 'Instagram', x: 100, y: 100 },
        { id: 2, name: 'Facebook', x: 200, y: 200 },
        { id: 3, name: 'Google', x: 300, y: 300 },
        { id: 4, name: 'Discord', x: 400, y: 50 },
        { id: 5, name: 'YouTube', x: 60, y: 190 },
      ],
      rectangles: [],
      dragging: false,
      draggedRectangleId: null,
      offsetX: 0,
      offsetY: 0,
      selectedRectangles: [],  // Rectangles sélectionnés pour créer une connexion
      connections: [],  // Liste des connexions (lignes) entre rectangles
      dashOffset: 0,  // Décalage pour l'animation des pointillés
    };
  },
  mounted() {
    this.createRectangles();
    this.resizeCanvas();
    window.addEventListener('resize', this.resizeCanvas);
    this.animate();  // Démarrer l'animation
  },
  methods: {
    // Crée les rectangles au démarrage
    createRectangles() {
      for (let node of this.nodes) {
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
      ctx.setLineDash([5, 15]);  // Définir les pointillés
      ctx.lineDashOffset = this.dashOffset;  // Définir le décalage pour l'animation
      ctx.moveTo(fromX, fromY);
      ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, toX, toY);
      ctx.strokeStyle = '#444';  // Couleur des lignes
      ctx.lineWidth = 5;
      ctx.stroke();

      // Dessiner la tête de la flèche
      this.drawArrowDots(ctx, fromX, fromY, toX, toY);
    },

    // Dessine la tête de la flèche
    drawArrowDots(ctx, fromX, fromY, toX, toY) {
      // determine the intersection point on the two rectangles borders and draw dots (circles) there

      const dx = toX - fromX;
      const dy = toY - fromY;
      const angle = Math.atan2(dy, dx);

      const radius = 5;
      const arrowLength = 10;

      // Draw dots on the first rectangle
      const dot1X = fromX + Math.cos(angle) * radius;
      const dot1Y = fromY + Math.sin(angle) * radius;
      ctx.beginPath();
      ctx.arc(dot1X, dot1Y, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#444';
      ctx.fill();

      // Draw dots on the second rectangle
      const dot2X = toX - Math.cos(angle) * radius;
      const dot2Y = toY - Math.sin(angle) * radius;
      ctx.beginPath();
      ctx.arc(dot2X, dot2Y, 3, 0, Math.PI * 2);
      ctx.fill();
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
</style>