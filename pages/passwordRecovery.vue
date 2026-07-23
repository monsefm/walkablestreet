<template>
  <b-container id="passwordRecovery" fluid>
    <div id="map">
      <Loader v-if="loading"/>
      <b-row>
      <b-col class="password" xs="10" sm="10" lg="6" xl="6">
        <div class="password-box" v-if="tokenState && !passwordChanged">
          <b-img class="password-img" src="@/assets/images/password.svg"/>
          <h1 class="password-title"> Reset your password </h1>
          <p class="password-text"> Create a secure password with at least 8 characters. Avoid simple phrases or strings like “password”, “qwerty”, or “12345”, including uppercase and lowercase letters, numbers and the inclusion of at least one special character, e.g., ! @ # ? ] </p>
          <b-form-input
            type="password"
            v-model="password1"
            placeholder="New Password"
            :state="passwordState"
            class="password-input"
          />
          <b-form-input
            type="password"
            v-model="password2"
            placeholder="Confirm New Password"
            :state="passwordState"
            class="password-input"
          />
          <p class="password-feedback"> {{feedback}} </p>
          <b-button class="password-button" @click="setPassword()"> Reset Password </b-button>
        </div>
        <div class="password-box" v-if="tokenState && passwordChanged">
          <b-img class="password-img" src="@/assets/images/password.svg"/>
          <h1 class="password-title"> Password changed successfully </h1>
          <p class="password-text"> Your password has been successfully changed! </p>
          <b-button class="password-button" @click="redirect(urlProfile)"> Go to Log in </b-button>
        </div>
        <div class="password-box" v-if="!tokenState">
          <b-img class="password-img" src="@/assets/images/password.svg"/>
          <h1 class="password-title"> Password reset link invalid </h1>
          <p class="password-text"> The password reset link has expired and is no longer valid. If you didn't change your password before expiration time, please request a new link. </p>
          <b-button class="password-button" @click="$router.push('/password')"> Request a new reset </b-button>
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
      password1: "",
      password2: "",
      feedback: "",
      passwordState: null,
      token: null,
      uidb64: null,
      tokenState: true,
      passwordChanged: false,
      loading: false,
      urlProfile:"/"
    }
  },
  mounted() {
    this.initMap()
    // Agregar cuando el token no sea valido
    // if (!this.$route.query.token_valid)
    //   this.$router.push()
    this.uidb64 = this.$route.query.uidb64
    this.token = this.$route.query.token;
    this.isTokenValid();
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
    async isTokenValid(){
      await this.$axios.get('api/v1/reset-password/'+this.uidb64+"/"+this.token+"/")
      .then((response) => {
      })
      .catch((error) => {
        this.tokenState = false
      })
    },
    async setPassword(){
      if (this.password1.length < 8) {
        this.feedback = "Password is not secure!";
        this.passwordState = false;
      }
      else if (this.password1 != this.password2) {
        this.feedback = "Password must match!";
        this.passwordState = false;
      }
      else {
        this.feedback = "";
        this.passwordState = true;
        this.loading = true;
        let header ={ 
          headers : { 'Authorization': this.$auth.$storage._state["_token.local"] }
        }
        let body = {
          "password": this.password1,
          "token": this.$route.query.token,
          "uidb64": this.$route.query.uidb64,
        }
        await this.$axios.patch("reset-password-complete/", body, header)
        .then((response) => {
          this.loading = false;
          this.passwordChanged = true;
          console.log(response)

          switch(response.data.profile){
            case 'licensed':
              this.urlProfile = '/login-licensed';
            break;
            case 'contributor':
              this.urlProfile = '/login-contributor';
            break;
          }
         
        })
        .catch((error) =>{
        });
        
      }
    },
    redirect(url) {
      this.$router.push(url)
    }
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
      width: 80%
      margin: 0 10%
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
    margin: 0.5rem auto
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