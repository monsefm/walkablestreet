<template>
  <b-container id="password" fluid>
    <div id="map">
      <Loader v-if="loading"/>
      <b-row>
      <b-col class="password" xs="10" sm="10" lg="6" xl="6">
        <div class="password-box" v-if="!messageState">
          <b-img class="password-img" src="@/assets/images/password.svg"/>
          <h1 class="password-title"> Forgot your password? </h1>
          <p class="password-text"> Please enter your username to request a password reset </p>
          <b-form-input
            v-model="username"
            placeholder="Username"
            class="password-input"
          />
          <p class="password-feedback"> {{feedback}} </p>
          <b-button class="password-button" @click="sendEmail()"> Send > </b-button>
        </div>
        <div class="password-box" v-else>
          <b-img class="password-img" style="background: gray" v-if="image" src="@/assets/images/recoveryCheck.svg" />
          <b-img class="password-img" style="background: gray" v-else src="@/assets/images/recoveryCross.svg" />
          <h1 class="password-title"> {{title}} </h1>
          <p class="password-text"> {{text}} </p>
          <!-- <b-button class="password-button" @click="$router.push('/')"> Back to Log in </b-button> -->
        </div>
      </b-col>
      </b-row>
    </div>
  </b-container>
</template>

<script>
import scene_url from "../assets/map/scene_nolabels.yaml";
import Loader from "@/components/Loader"

export default {
  components: {
    Loader,
  },
  data() {
    return {
      username: "",
      feedback: "",
      messageState: false,
      loading: false,
      image: null,
      title: null,
      text: null      
    }
  },
  mounted() {
    this.initMap()
  },
  methods: {
    initMap() {
      const layer = Tangram.leafletLayer({
        scene: scene_url,
        attribution:
          '<a href="https://nextzen.org" target="_blank">Nextzen</a> | <a href="https://tangrams.readthedocs.io/en/master/" target="_blank">Tangram</a>  | <a href="https://www.openstreetmap.org/copyright" target="_blank"> OSM contributors</a> ',
        maxZoom: 20,
      });

      var map = L.map("map", {
        zoomControl: false,
        attributionControl: false,
        dragging: false,
        boxZoom: false,
        trackResize: false,
        doubleClickZoom: false,
        scrollWheelZoom: false,
      }).setView([51.505, -0.09], 13);

      layer.addTo(map);
    },
    async sendEmail(){
      this.loading = true;
      let body = {
         "username": this.username,
          "redirect_url": "https://walkability.cedeus.cl/passwordRecovery"
      }
      await this.$axios.post('/req-reset-password/', body)
      .then((response) => {
        this.messageState = true;
        this.image = response.data.code == 200 ? true : false;
        this.title = response.data.code == 200 ? "Password reset send" : "Password reset can't be sent"
        this.text = response.data.code == 200 ? "We just sent a message to the email you provided with a link to reset your password. Please check your inbox and follow the instructions in the email." : "Your account has not an email address associated to send the password reset. Please contact us by email: support@walkability.app" 
        this.loading = false;
      })
      .catch(error => {
        this.feedback = "this username doesn't exists"
        this.messageState = false;
        this.loading = false;
      })
    },
  }
}
</script>
<style lang="sass">
.password
  z-index: 401
  position: relative
  margin: 2.5vh auto
  height: 95vh
  z-index: 1020
  .password-box
    background: #FFFFFF
    box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
    border-radius: 20px
    padding: 2rem 3rem
    margin: 0 2.5vh
    text-align: center
    height: 100%
    display: flex
    flex-direction: column
    justify-content: center
    .password-img
      width: 60%
      margin: 0 20%
      padding: 1%
    .password-title
      text-align: initial
      font-weight: 600
      font-size: 18px
      color: #001968
      margin: 1rem 0
    .password-text
      text-align: justify
      font-weight: 500
      font-size: 14px
      color: #A0A09C
    .password-feedback
      font-weight: 700
      font-size: 12px
      color: #BC31EA
      margin: 1rem 0
  .form-control
    color: #A0A09C !important
    background-color: transparent !important
    margin: 0 auto
    border: none
    border-bottom: 1px solid #A0A09C
    border-radius: 0
    padding: 0
    font-size: calc(0.222vh + 12px)
  .form-control:focus
    box-shadow: none
  .form-control::placeholder
    color: #A0A09C !important
    font-size: calc(0.222vw + 12px)
  input:-webkit-autofill, input:-webkit-autofill:hover, input:-webkit-autofill:focus, input:-webkit-autofill:active
    -webkit-box-shadow: transparent !important
    -webkit-text-fill-color: #A0A09C !important
  .password-button
    min-width: 180px
    width: 39%
    background-color: transparent
    border: 3px solid #20CE88
    border-radius: 24px
    font-weight: bold
    color: #20CE88
    font-size: calc(0.222vw + 16px)
    align-self: center
  .btn-secondary:not(:disabled):not(.disabled):active, .btn-secondary:not(:disabled):not(.disabled).active, .show > .btn-secondary.dropdown-toggle
    background-color: transparent
    color: #20CE88
    border-color: #20CE88
  .btn-secondary:focus, .btn-secondary.focus
    color: #20CE88
    background-color: transparent
    border-color: #20CE88
  .btn-secondary:hover
    background-color: transparent
    color: #20CE88
    border-color: #20CE88
  .btn:hover
    color: #20CE88
    background-color: transparent
    border-color: #20CE88
</style>