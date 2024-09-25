<template>
  <div>
    <HeaderPage />
    <v-container>
      <h1>Welcome to the Dashboard!</h1>
      <div class="toolbox">
        <v-btn color="primary">Load Config</v-btn>
        <v-btn color="primary">Save Config</v-btn>
      </div>
      <!-- block displayed elements -->
      <div class="modules-list">
        <v-card>
          <v-card-title>Modules</v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item-group class="d-flex">
                <v-list-item v-for="(module, index) in modules" :key="index">
                  <v-list-item-content class="d-block d-flex" :style="{ background: module.background }">
                    <v-content>
                      <v-img :src="module.icon" class="module-image"></v-img>
                      <v-list-item-title>{{ module.name }}</v-list-item-title>
                    </v-content>
                    <v-spacer class="d-spacer">
                    </v-spacer>
                  </v-list-item-content>
                </v-list-item>
              </v-list-item-group>
            </v-list>
          </v-card-text>
        </v-card>
      </div>
    </v-container>
  </div>
</template>

<script>
import HeaderPage from '../header.vue';

export default {
  name: 'DashboardPage',
  components: {
    HeaderPage,
  },
  data() {
    return {
      modules: [
        {
          background: 'red',
          name: 'Youtube',
          icon: 'src/assets/modules/youtube.webp'
        },
        {
          background: 'linear-gradient(to right, #833ab4, #fd1d1d, #fcb045)',
          name: '2',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          background: '#6441a5',
          name: 'Twitch',
          icon: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/twitch-white-icon.png'
        },
        {
          name: 'Module 4',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Module 1',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Module 2',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Module 3',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Moduuuuuuule 4',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Instagram',
          background: 'linear-gradient(to right, #833ab4, #fd1d1d, #fcb045)',
          icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4vtphMtxRWfK6nO2CIbGfSETyEs79Dr6oPw&s'
        },
        {
          name: '2',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Module 3',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Module 4',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Module 1',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Module 2',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Module 3',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        },
        {
          name: 'Moduuuuuuule 4',
          icon: 'https://iconmonstr.com/wp-content/g/gd/makefg.php?i=../releases/preview/2016/png/iconmonstr-instagram-11.png&r=0&g=0&b=0'
        }
      ]
    }
  }
}
</script>

<style scoped>

.modules-list {
  margin-top: 16px;
}

.d-spacer {
  /* background-color: rgb(0, 167, 36); */
  /* width:  */
  width: 100px;
  height: 10px;
  border-radius: 0 0 15px 15px;
  /* force to be at the bottom */
  position: absolute;
  align-self: flex-end;
}

.v-list {
  background-color: rgb(241, 241, 241);
}

.d-flex {
  display: flex;
  flex-wrap: wrap;
  /* gap: 16px; */
  justify-content: center;
}

.d-block {
  margin: auto;
  margin-top: 10px;
  margin-bottom: 10px;
  border-radius: 15px;
  text-align: center;
  height: 100px;
  width: 100px;
  background-color: #1111;
  align-content: center;
}

.d-block * {
  margin-left: auto;
  margin-right: auto;
}

.v-list-item-title {
  padding-top: 10px;
  font-size: 20px;
  font-weight: bold;
  color: white;
}

.module-image {
  width: 55px;
  height: 55px;
}

.d-block:hover {
  /* border: 5px solid rgb(218, 218, 218); */
  /* background-color: rgb(255, 127, 127); */
  /*  reduce the image by 10% */
  transform: scale(0.95);
  /* fill the space */
  /* width: 100%; */
}

@media (min-width: 650px) {
  .d-block {
    width: 250px;
    height: 250px;
  }

  .d-spacer {
    width: 150px;
  }

  /* resize the image; */
  .module-image {
    width: 100px;
    height: 100px;
  }
}

</style>