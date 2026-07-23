<template>
  <b-container id="index" class="home" fluid>
    <Loader v-if="mounting" />  
    <b-row>
      <b-col class="image" cols="12" md="8">
        <b-img src="~/assets/images/login.png" fluid> </b-img>
        <h1 class="cite">
          Creating healthy, efficient and<br>sustainable communities where people<br>
          choose to walk.
        </h1>
        <div class="store" >        
          <p class="store-text"> App available now on: </p> 
          <v-row cl>
            <v-col><a href="https://play.google.com/store/apps/details?id=walkablestreet.cedeus.cl" target="_black">
              <b-img src="@/assets/icons/googleplay.svg" />
            </a>
            </v-col>
            <v-col>
              <ModalQuestions />              
            </v-col>
          </v-row> 
        </div>
      </b-col>
      <b-col class="form" cols="12" md="4">        
            <b-img class="walky" src="~/assets/images/walky.svg" />
            <h1 class="name pt-4">WalkableStreet</h1>
            <h2 class="subtitle">Choose your credentials</h2>
            <div class="line" />   
              
        <b-button class="btn-cl" @click="$router.push('/login-contributor')">
          Contributors Login >
        </b-button>
        <b-button class="btn-la" @click="$router.push('/login-licensed')"> 
          Licensed Access >
         </b-button>
        <b-button class="btn-pa" @click="$router.push('/map')">
          Public Access >
        </b-button>        
        <!-- ORIGINAL <Stakeholders style="margin: 12vh auto 8vh !important" />  -->        
        <Stakeholders style="margin: 6vh auto auto; background: #001968!important" />
      </b-col>
    </b-row>       
  </b-container>
</template>

<script>
import ModalQuestions from "@/components/ModalQuestions";
import Stakeholders from "@/components/Stakeholders";
import Loader from "@/components/Loader";
export default {
  components: {
    ModalQuestions,
    Stakeholders,
    Loader
  },
  async fetch() {},
  mounted() {
    this.$store.commit("markers/setAll", null);
    
    if (this.$auth.loggedIn) {
      this.$router.push("/home");
    } else{
      this.$router.push("/");
    }
  },
  methods: {
    isMobile() {
      if(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        return true
      } else {
        return false
      }
    },     
  }
};
</script>

<style lang="sass" scoped>
*
  padding: 0
.stakeholder-image
  width: 100%
  height: 100%
  object-fit: cover
.home
  height: calc(100vh)
  background: #001968
  .row
    margin: 0
  .image
    padding: 0
    .img-fluid
      width: 100%
      height: 100vh
      object-fit: cover

  .cite
    position: absolute
    left: 40px
    top: 50px
    font-weight: bold
    font-size: calc(0.222vw + 31px)
    color: #FFFFFF
    text-shadow: 0px 2px 4px rgba(0, 0, 0, 0.25)
    width: 70%
  .store
    bottom: 2rem
    left: 2rem
    position: absolute
    .store-text
      font-weight: 400
      font-size: 16px
      text-align: center
      color: #FFFFFF
      margin-bottom: 0.5rem
    .store-img
      margin-right: 1rem  
  .form
    padding-bottom: 5vh!important    
    align-self: end
    justify-content: center
    text-align: center
    background: #001968!important
    .walky
      margin-top: 2vh
      margin-bottom: 1vh
      width: 100%
      min-height: 96px
      height: 14vh
      max-height: 150px
    .name
      font-weight: bold
      font-size: calc(0.222vw + 23px)
      color: #FFFFFF
      margin-bottom: 6vh
    .subtitle
      margin: 1rem 0
      font-weight: 400
      font-size: calc(0.222vw + 20px)
      color: #FFFFFF
    .line
      height: 2px
      width: 15%
      margin: 1rem auto
    .btn-cl
      padding: 6px 10px
      border: 3px solid #20CE88
      background-color: #20CE88
      color: white
    .btn-la
      padding: 6px 10px
      border: 3px solid #BC31EA
      background-color: #BC31EA
      color: white
    .btn-pa
      padding: 6px 10px
      border: 3px solid #20CE88
      background-color: transparent
      color: #20CE88
    .btn
      width: 65%
      border-radius: 24px
      font-weight: bold
      margin-top: 1rem
      font-size: calc(0.222vw + 12px)    
input
  background-color: transparent 
</style>