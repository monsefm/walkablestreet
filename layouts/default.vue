<template>
  <div>
    <div v-if="$route.name !== 'index' && $route.name !== 'home'"><Header/></div> <!-- v-if="$route.name !== 'index' && $route.name !== 'home'" -->
    <Nuxt />
  </div>
</template>

<script>
import Header from "~/components/Header.vue";

export default {
  components: {
    Header,
  },
};
</script>

<style lang="sass">
.leaflet-container
  height: calc(100vh)
  .leaflet-top
    top: calc(9vh)
    .leaflet-div-icon
      width: 25px !important
      height: 25px !important
      border-radius: 5px
      text-align: center
      z-index: 1000 !important
    b, strong
      vertical-align: middle
.container-fluid
  padding: 0
input:-webkit-autofill, input:-webkit-autofill:hover, input:-webkit-autofill:focus, input:-webkit-autofill:active
  -webkit-text-fill-color: white !important
  -webkit-box-shadow: 0 0 0 30px #001968 inset !important
  font-size: calc(0.222vw + 14px)  
</style>
