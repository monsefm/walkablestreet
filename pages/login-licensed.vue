<template>
  <b-container id="login-licensed" class="home" fluid>
    <b-row>
      <b-col class="image" cols="12" md="8">
        <b-img src="~/assets/images/login.png" fluid> </b-img>
        <h1 class="cite">
          Creating healthy, efficient and<br>sustainable communities where people<br>
          choose to walk.
        </h1>
        <div class="store" >        
          <p class="store-text"> App available now on: </p> 
          <v-row>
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
        <b-row>
          <b-col cols="12">
            <b-img class="walky" src="~/assets/images/walky.svg" />
            <h1 class="name pt-2">WalkableStreet</h1>            
          </b-col>
          <b-col cols="12">            
            <div class="subtitle-box">    
              <nuxt-link class="link link-back" to="/">&lt;&lt;</nuxt-link>      
              <h2 class="subtitle">Welcome, Licensed</h2>
              <div class="line" />
            </div>
            <b-form-input
              placeholder="Username"
              v-model="userInfo.username"
            ></b-form-input>
            <b-form-input
              type="password"
              placeholder="Password"
              v-model="userInfo.password"
            ></b-form-input>
            <!-- ORIGINAL
              <p class="feedback"> {{validation}} </p>            -->
            <div class="feedback">  
              <p> {{validation}} </p> 
            </div>                        
            <b-button class="btn-login" @click="login(userInfo)">
              Login >
            </b-button>   
            <nuxt-link class="link" to="/password">Forgot your password?</nuxt-link>  
          </b-col>
          <Stakeholders style="margin: 6vh auto auto; background: #001968!important" />
          <!-- ORIGINAL <Stakeholders style="margin: 12vh auto 8vh !important" />--> 
        </b-row>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import ModalQuestions from "@/components/ModalQuestions";
export default {
  components: {
    ModalQuestions,   
  },
  data() {
    return {
      userInfo: {
        username: "",
        password: "",
        profile: "licensed",
      },
      userId: null,
      validation: " ",
    };
  },
  methods: {
    async login() {
      try {
        const succesfulLogin = await this.$auth.loginWith("local", {
          data: this.userInfo,
          
        });        
        this.validation = (succesfulLogin.data.message !== 'success')?succesfulLogin.data.message:'';
        if (succesfulLogin.status == 200) {
          // console.log(succesfulLogin)
          await this.$auth.setUser({ 
            id: succesfulLogin.data.user.id,
            refresh: succesfulLogin.data.refresh,
            profile:succesfulLogin.data.user.profile,
            countryCode: succesfulLogin.data.user.countryCode           
          });
          try {
            if (this.userInfo.profile=="licensed") {
              await this.$auth.strategy.token.set(succesfulLogin.data.access);
              await this.$auth.$storage.setUniversal("user", this.$auth.user, true);
              await this.$store.commit("user/setHelp", true);
              await this.$router.push("/home");
              this.userInfo.username= "";
              this.userInfo.password= "";
              this.userInfo.profile= "";  
              
              //GlobalParameters
              this.$store.commit("login/logout");     
              this.$store.commit("login/putUsername", succesfulLogin.data.user.username);         
              this.$store.commit("login/putProfile", succesfulLogin.data.user.profile);
              this.$store.commit("login/putCountryCode", succesfulLogin.data.user.countryCode);
              this.$store.commit("login/putCountry", succesfulLogin.data.user.country);
              this.$store.commit("login/putLastUsercontext",succesfulLogin.data.last_usercontext);
              this.$store.commit("login/putLastWalkcontext", succesfulLogin.data.last_walkcontext);
              this.$store.commit("login/putPointStatus", succesfulLogin.data.point_status);

              // console.log(this.$store.state.login);
              
              // console.log("entrada l")
            }
          } catch (err) {
            this.validation = "The username is not licensed";
          }
        }
      } catch (err) {
        
        
      }
    },
    back(){
      this.$router.push("/");
    }    
  },
};
</script>

<style lang="sass">
*
  padding: 0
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
    // height: 100vh
    align-self: end
    justify-content: center
    text-align: center
    background: #001968
    .walky
      width: 100%
      min-height: 96px
      height: 14vh
      max-height: 150px
      position: absolute
      left: 0
      top: 5vh
    .name
      font-weight: bold
      font-size: calc(0.222vw + 23px)
      color: #FFFFFF
      margin-bottom: 8vh
      margin-top: 20vh
    .subtitle-box
      width: 65%
      text-align: initial
      margin: auto
      .subtitle
        margin: 0 0 1rem
        font-weight: 400
        font-size: calc(0.222vw + 20px)
        color: #FFFFFF
      .line
        height: 2px
        width: 15%
        margin: 0
    .link
      font-weight: 600
      font-size: calc(0.222vw + 12px)
      color: #20CE88
      margin: 0
      width: 100%
    .link-back
      text-align: left!important
      margin-bottom:1rem!important
    .feedback
      color: #BC31EA
      margin: 0rem auto
      height: 5vh!important 
      word-wrap: break-word
    .feedback p
      margin: 0 5vw !important        
    .login-stakeholders
      margin: 10vh auto 8vh !important
      position: absolute
      bottom: 0
      left: 14%
    .btn-login
      border: 3px solid #20CE88
      background-color: transparent
      color: #20CE88   
    .btn
      width: 65%
      border-radius: 24px
      font-weight: bold
      margin: 1rem 17.5%
      font-size: calc(0.222vw + 12px)
    .form-control
      width: 65%
      color: white !important
      background-color: transparent !important
      background: transparent !important
      margin: 1rem auto
      border: none
      border-bottom: 1px solid white
      border-radius: 0
      padding: 0
      font-size: calc(0.222vw + 14px)
    .form-control:focus
      box-shadow: none
    .form-control::placeholder
      font-size: calc(0.222vw + 14px)
      color: white
input
  background-color: transparent
</style>

