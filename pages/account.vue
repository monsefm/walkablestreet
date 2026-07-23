<template>
  <b-container id="account" fluid>
    <div id="map">
      <Loader v-if="$store.state.options.mounting === true" />
      <!--<Success :success_message="success_message" :opt="'da'" /> 
      <Error :error_message="account_error"/> -->
      <div class="account">        
        <Title v-bind:title="'Account'" />   
        <div v-if="show_account === 'form' && $store.state.options.mounting === false">       
            <b-row class="account-box" v-if="!deleteState">          
              <b-col class="account-col col-4">
                <p class="account-text">
                  Welcome, <br />
                  {{
                    $store.state.user.current != null
                      ? $store.state.user.current.username
                      : ""
                  }}.
                </p>
              </b-col>
              <b-col class="account-col col-8" style="height: 23vh;">
                <b-img class="account-img" src="@/assets/images/account.svg" />
              </b-col>
              <b-col class="account-click col-4" style="align-self: flex-end;">
                <b-img class="account-photo" src="@/assets/images/photo.svg" />
                <p class="account-click" style="margin-bottom: 4.5rem">Upload photo</p>
                <b-button class="button" @click="deleteState = true">
                  Delete account
                </b-button>
              </b-col>          
              <b-col class="account-col col-8">
                <Form />
              </b-col>         
            </b-row>        
            <b-row class="account-box" v-else style="align-content: space-evenly">           
              <b-col class="account-col col-4">
                <p class="account-text" style="text-align: left">
                  Delete account <br />
                  {{
                    $store.state.user.current != null
                      ? $store.state.user.current.username
                      : ""
                  }}.
                </p>
              </b-col>
              <b-col class="account-col col-4">
                <b-img class="account-img" src="@/assets/images/deleteUser.svg" />
              </b-col>
              <b-col class="account-col col-10">
                <p class="account-delete-text">
                   Farewell message...Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  <br>
                  <span class="account-delete-title">Note: If you have email inserted, after delete your account you will recieve a notification.</span>
                </p>
                
              </b-col>
              <b-col class="account-col col-10">
                <p class="account-delete-title"> Leave us a feedback! (optional)</p>
                <b-form-input
                  v-model="message"
                  placeholder="Message"
                />
              </b-col>
              <b-col class="account-col col-10">
                <b-form-checkbox
                class="account-delete-text" 
                style="text-align: center"
                v-model="saveReport"
                >
                  I want to keep my walkablestreet reports data for studies
                </b-form-checkbox>
              </b-col>

              <b-col class="account-col account-buttons  col-10">
                <b-button class="button" @click="goBack()"
                style="border: 3px solid #20CE88; color: #20CE88; margin-right: 7vw;">
                  Back to edit
                </b-button>
                <p class="warning"> WARNING: This step is irreversible </p>
                <b-button class="button" @click="deleteUser()"
                style="border: 3px solid #FF0B0B; color: #FF0B0B">
                  Delete account
                </b-button>
              </b-col>
            </b-row>
        </div>        
      </div>
    </div>
    <div>
        <b-modal
          id="successAModal"
          class="modal fade"                 
          hide-footer
          hide-header
          no-close-on-esc
          no-close-on-backdrop
          ref="ref_successAModal" 
        >
            <b-container class="modal-content-elements">  
                <b-row class="error-box justify-content-center text-center">  
                  <b-col class="col-12 justify-content-center">
                    <b-img class="success-icon" src="@/assets/icons/success.svg" />
                  </b-col>
                  <b-col>
                      <p class="success_message">{{success_message}}</p>                      
                  </b-col>         
                </b-row>                                     
            </b-container>
        </b-modal>     
      </div>
      <div> 
      <b-modal
        id="errorAModal0"
        class="modal fade"                 
        hide-footer
        hide-header
        no-close-on-esc
        no-close-on-backdrop
        ref="ref_errorAModal0" 
        >
          <b-container class="modal-content-elements">  
              <b-row class="error-box justify-content-center text-center">  
                <b-col class="col-12 justify-content-center">
                  <b-img class="error-icon" src="@/assets/icons/error.svg" />
                </b-col>
                <b-col>
                    <p class="error_message">{{account_error}}</p>
                      <b-button class="button" @click="goHome()" style="border: 3px solid #20CE88; color: #20CE88;">
                        Go home
                      </b-button>
                </b-col>         
              </b-row>                                     
          </b-container>
      </b-modal>        
    </div>
  </b-container>
</template>

<script>
import Title from "@/components/Title";
import Summary from "@/components/reports/summary";
import Form from "@/components/account/form";
import scene_url from "../assets/map/scene_nolabels.yaml";
//import Error from "@/components/ErrorMessage";
//import Success from "@/components/SuccessMessage"
export default {
  middleware: "auth",
  components: {
    Title,
    Summary,
    Form,
    //Error,
    //Success
  },
  data(){
    return {     
      deleteState: false,
      saveReport: false,
      message: null,
      response: null,      
      show_account: 'form',     
      account_error:"",
      success_message:""    
    }
  },
  async mounted() {  
    this.$store.commit("options/setMounting", true);   
    await this.initMap();
    
  },
  methods: {
    initMap(){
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
    goBack(){
      this.deleteState = false;
      this.saveReport = false;
      this.message = null;
    },   
    async deleteUser(){
          this.mounting = true;    
          this.$store.commit('options/setMounting', true);
          let user = this.$auth.$storage.getUniversal("user").id;
          console.log('deleteUser');
          console.log(this.saveReport);
          let keep_data = (this.saveReport)?'true':'false';
          console.log('keep data: '+keep_data)          
          
          let body = {
                  user: user,
                  option: "delete",
                  keep_data: keep_data,
                  feedback: this.message
          }  
            
          // this.show_account = 'error';   
          // this.account_error = "An error occurred while deleting user account. Contact the administrator.";
          // this.showAModal();
          // this.success_message = "Account deleted successfully. Your session will be closed shortly";
          // this.show_account = 'success';   
          // this.showASModal();    
          // if(this.show_account === 'success'){
          //   console.log("if this.response")
          //   setTimeout(() => { this.closeSession()}, 3000)    
          // }   
          
          await this.$axios.post("/deleteinfo/", body).then((response) => {           
              this.success_message = "Account deleted successfully. Your session will be closed shortly";
              this.show_account = 'success';               
              this.showASModal();  
              if(this.show_account === 'success' && response.status == 200){
                console.log("if this.response")
                setTimeout(() => { this.closeSession()}, 3000)    
              }
          })
          .catch(error=>{
              console.log(error);
              this.show_account = 'error';   
              this.account_error = "An error occurred while deleting user account. Contact the administrator.";
              this.showAModal();
          })
          .finally(()=>{
               this.mounting = false;
               this.$store.commit('options/setMounting', false);
          })
    },
    async closeSession(){
        console.log('closeSession')
        await this.$auth.logout({data: {'refresh': this.$auth.user.refresh}});
        this.$auth.$storage.removeUniversal("user");
        this.$store.commit("login/logout");
        this.$router.push('/')
    },
    showAModal(){        
        this.$bvModal.show("errorAModal0");        
    },
    closeModal(){ 
        this.$refs['ref_errorAModal0'].hide();
        this.$bvModal.hide("errorAModal0")              
    },
    goHome(){
      let user = this.$auth.$storage.getUniversal("user");
      let home_route = (user)?"/home":"/map";
      this.$router.push(home_route);
    },
    showASModal(){        
        this.$bvModal.show("successAModal");        
    },
    closeASModal(){ 
        this.$refs['ref_successAModal'].hide();
        this.$bvModal.hide("successAModal")              
    }
  },
};
</script>

<style lang="sass">
.account
  z-index: 401
  position: relative
  width: calc(60vw)
  margin: .5rem auto
  height: 95vh
  .overlay-loader
    position: fixed
    background-color: rgba(0,0,0,0.8)
    height: 85%
    width: 60%
    z-index: 9999
    border-radius: 20px
  .loader-img 
    display: block
    position: absolute
    left: calc(50% - 25px)
    top: calc(50% - 25px)
  .walky-loader
    width: 50px
    height: 50px
  .loader
    display: block
    position: relative
    left: calc(50% - 60px)
    top: calc(50% - 60px)
    width: 120px
    height: 120px
    -webkit-border-radius: 50%
    -moz-border-radius: 50%
    border-radius: 50%
    border: 15px solid transparent
    border-top-color: #001968
    animation: .75s linear infinite spinner-border
    z-index: 1001
  .loader-message 
    display: block
    position: relative
    left: calc(50% - 110px)
    top: calc(50% + 10px)
    z-index: 1002
  .account-box
    background: #FFFFFF
    box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
    border-radius: 20px
    padding: 20px 30px 40px
    margin: 0
    align-content: center
    justify-content: space-around   
    .form-control
      width: 100%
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
    .button
      min-width: 180px
      background-color: transparent
      border: 3px solid #A0A09C
      border-radius: 24px
      font-weight: bold
      color: #A0A09C
      font-size: calc(0.222vw + 16px)
    .account-text
      font-weight: bold
      font-size: calc(0.222vw + 26px)
      color: #001968
      text-align: center
    .account-photo
      height: calc(2vw + 64px)
      margin: 1rem 0
    .account-click
      font-size: calc(0.222vw + 12px)
      text-align: center
      color: #A0A09C
    .account-col
      text-align: center
      align-self: center
      .account-img
        height: 85%
        margin: 1rem auto 1rem
    .account-delete-title
      font-weight: 600
      font-size: calc(0.222vw + 12px)
      color: #A0A09C
      text-align: left
    .account-delete-text
      font-weight: normal
      font-size: calc(0.222vw + 12px)
      text-align: justify
      color: #A0A09C  
    .account-buttons
      margin: 1.5rem auto 0rem
    .warning
      position: absolute
      left: 57%
      font-weight: 700
      color: #FF0B0B
      margin-top: -4.2rem
#successAModal___BV_modal_content_
  box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)!important
  border-radius: 20px!important 
  padding: 30px 15px
  margin:  5rem auto!important
  align-content: center   
  width: 21vw!important   
  .success-icon
    width: 50%  
  .button
      background-color: transparent
      border: 3px solid #A0A09C
      border-radius: 24px
      font-weight: bold
      color: #A0A09C
      font-size: calc(0.222vw + 14px)
      padding-left: 1rem
      padding-right: 1rem    
      width: 100%!important
  .success_message
      margin: 1rem auto 1rem
      font-weight: 500
      font-size: calc(0.222vw + 14px)
      text-align: center
      color: #A0A09C
#errorAModal0___BV_modal_content_
  box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)!important
  border-radius: 20px!important 
  padding: 30px 15px
  margin:  5rem auto!important
  align-content: center   
  width: 21vw!important 
  .error-icon
    width: 50%  
  .button
      background-color: transparent
      border: 3px solid #A0A09C
      border-radius: 24px
      font-weight: bold
      color: #A0A09C
      font-size: calc(0.222vw + 14px)
      padding-left: 2rem
      padding-right: 2rem
  .error_message
      margin: 1rem auto 1rem
      font-weight: 500
      font-size: calc(0.222vw + 14px)
      text-align: center
      color: #A0A09C
</style>