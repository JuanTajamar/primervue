<template>
  <MenuComponent/>
  <img alt="Vue logo" src="./assets/logo.png">
  <h1>Elemento estático</h1>
  <hr/>
  <router-view></router-view>
</template>

<script>
// import CineComponent from './components/CineComponent.vue';
// import HolaMundo from './components/HolaMundo.vue';
// import MusicaComponent from './components/MusciaComponent.vue'
// import HomeComponent from './components/HomeComponent.vue'
import MenuComponent from './components/MenuComponent.vue'

export default {
  name: 'App',
  components: {
    // MusicaComponent
    MenuComponent
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
