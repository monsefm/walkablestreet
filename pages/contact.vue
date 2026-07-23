<template>
  <b-container id="contact" fluid>
     <Loader v-if="mounting==true" />  
    <div id="map">    
      <!-- <Error :error_message="contact_error" v-if="show_error"/>  -->
      <!-- <Success :success_message="success_message" :opt="'c'" v-if="$store.state.options.show_contactform == false" />   -->
      <div class="contact">
        <Title v-bind:title="'Contact'" />             
        <div class="contact-form" v-if="!show_error && mounting=== false && $store.state.options.show_contactform === true">
            <b-row class="contact-box justify-content-center">
            <b-col class="contact-col col-6">          
                <h1 class="contact-text">
                Write us if you <br />
                need help! 
                </h1>
            </b-col>
            <b-col class="contact-col col-6">
                <b-img class="contact-icon" src="@/assets/images/contact.svg" />
            </b-col>
            <b-col class="contact-col col-6">
                <b-form-input
                    type="text"
                    v-model="first"
                    placeholder="opt" 
                    :state="contactState"
                    style="display:none;"              
                />
                <b-form-input
                    type="text"
                    v-model="contactInfo.name"
                    placeholder="Name" 
                    :state="nameState"              
                />
                <b-form-input
                    type="text"
                    v-model="contactInfo.email"
                    placeholder="Mail"
                    :state="emailState"          
                    
                />
            <!-- </b-col>
            <b-col class="contact-col col-6"> -->
                <b-form-input
                    type="text"
                    v-model="contactInfo.subject"
                    placeholder="Subject" 
                    :state="subjectState"                  
                />
                <b-form-textarea
                id="textarea"
                v-model="contactInfo.message"
                placeholder="Message"
                rows="2"   
                :state="messageState"
                     
                >
                </b-form-textarea>

              <p class="feedback">{{ feedback }}</p>
                <b-button style="color: #20CE88; border-color: #20CE88" @click="sendData()">
                <b-img src="@/assets/icons/send.svg" /> Send
                </b-button> 
            </b-col>  
            </b-row>
        </div>         
      </div>
    </div>
    <div>
      <b-modal
          id="successEmailModal"
          class="modal fade"                 
          hide-footer
          hide-header
          no-close-on-esc
          no-close-on-backdrop
          ref="ref_successEmailModal" 
        >
            <b-container class="modal-content-elements">  
                <b-row class="error-box justify-content-center text-center">  
                  <b-col class="col-12 justify-content-center">
                    <b-img class="success-icon" src="@/assets/icons/success.svg" />
                  </b-col>
                  <b-col>
                      <p class="success_message">{{success_message}}</p>
                      <b-row>
                          <b-col class="col-sm-12 col-md-6" style="padding-right: 0.5rem!important; padding-left: 0.5rem!important;"> <b-button class="button" @click="goHome" style="border: 3px solid #20CE88; color: #20CE88;">Go home</b-button>
                          </b-col>
                          <b-col class="col-sm-12 col-md-6" style="padding-right: 0.5rem!important; padding-left: 0.5rem!important;"><b-button class="button" @click="goForm"  style="border: 3px solid #20CE88; color: #20CE88;">Close</b-button>
                          </b-col> 
                      </b-row>
                  </b-col>         
                </b-row>                                     
            </b-container>
        </b-modal>     
    </div>
    <div> 
      <b-modal
        id="errorEmailModal0"
        class="modal fade"                 
        hide-footer
        hide-header
        no-close-on-esc
        no-close-on-backdrop
        ref="ref_errorEmailModal0" 
        >
          <b-container class="modal-content-elements">  
              <b-row class="error-box justify-content-center text-center">  
                <b-col class="col-12 justify-content-center">
                  <b-img class="error-icon" src="@/assets/icons/error.svg" />
                </b-col>
                <b-col>
                    <p class="error_message">{{contact_error}}</p>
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
import scene_url from "../assets/map/scene_nolabels.yaml"
// import Error from "../components/ErrorMessage"
// import Success from "../components/SuccessMessage"
import Loader from "../components/Loader";

export default {
  // middleware: "auth",
  components: {Loader},
  data() {
    return {     
        contactInfo:{
            name: "",
            email: "",
            subject: "",
            message:""
        }, 
        first: 0,
        feedback: "",
        mounting: true,            
        show_error: false,
        v_error:[],
        contact_error: "Please enter a ",
        success_message:""

    }
  }, 
  fetch(){this.$store.commit("options/setShow_contactform", false);}, 
  mounted() {    
      

    const layer = Tangram.leafletLayer({
      scene: scene_url,
      attribution:
        '<a href="https://nextzen.org" target="_blank">Nextzen</a> | <a href="https://tangrams.readthedocs.io/en/master/" target="_blank">Tangram</a>  | <a href="https://www.openstreetmap.org/copyright" target="_blank"> OSM contributors</a> ',
      maxZoom: 20,
    })
    var map = L.map("map", {
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      boxZoom: false,
      trackResize: false,
      doubleClickZoom: false,
      scrollWheelZoom: false,
    }).setView([51.505, -0.09], 13)
    layer.addTo(map)
    this.edit = false

    this.mounting = false;
    this.$store.commit("options/setShow_contactform", true);

    // this.show_error = true;
    // this.contact_error = "An error occurred while sending the message";
    // this.showModal();
    //  this.success_message = "Thanks for your message. Mail has been sent successfully";
    //   this.$store.commit("options/setShow_contactform", false); 
    //   this.showSModal();
  },
  methods: {   
    async sendData() { 
      console.log('sendData')       

       this.feedback = "";
       if(this.contactInfo.name.length > 0 && this.contactInfo.email.length > 0 && RegExp("^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+.[a-z]").test(this.contactInfo.email) && this.contactInfo.subject.length > 0 && this.contactInfo.message.length > 0){
            console.log(0)
            this.mounting = true;
            console.log(1)
            let user = this.$auth.$storage.getUniversal("user");
            let user_id = (user)?user.id:0;
           
            var bodyFormData = new FormData();
            bodyFormData.append("name", this.contactInfo.name);
            bodyFormData.append("user", user_id)
            bodyFormData.append("email", this.contactInfo.email);
            bodyFormData.append("subject", this.contactInfo.subject);           
            bodyFormData.append("message", this.contactInfo.message);
            bodyFormData.append("opt", 'c');            
            console.log(3)
           await this.$axios.$post("sendmail/", bodyFormData)
           .then(response => {
                console.log(response)
                             
                this.success_message = "Thanks for your message. Mail has been sent successfully";   
                console.log(this.success_message)
                this.$store.commit("options/setShow_contactform", false); 
                console.log(this.$store.state.options.show_contactform)                 
                this.showSModal();
                this.first = 0 
               
                this.contactInfo.name = "";
                this.contactInfo.email = "";
                this.contactInfo.subject = "";
                this.contactInfo.message = "";
            })
            .catch(error => {
              console.log(error)

              this.show_error = true;
              this.contact_error = "An error occurred while sending the message";
              this.showModal();
            })
            .finally(()=>{
               this.mounting = false;
            })
       }
       else{           
           
            this.contact_error = "Please enter a ";
            this.v_error = [];
               
            if(!this.contactInfo.name){ this.v_error.push('name')}
            if(!this.contactInfo.email){ this.v_error.push('email')}
            else{
                if(!RegExp("^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+.[a-z]").test(this.contactInfo.email)){
                    this.v_error.push('valid email')
                }
            }                    
            if(!this.contactInfo.subject){ this.v_error.push('subject')}
            if(!this.contactInfo.message){ this.v_error.push('message')}

            for(let i=0; i<this.v_error.length; i++){ 
                if((this.v_error.length > 1 && i === this.v_error.length - 2)){
                    this.contact_error = this.contact_error + ' '+this.v_error[i] + ' and'
                }
                else{
                    this.contact_error = this.contact_error + ' '+this.v_error[i] + ','
                }            
            }
            this.feedback = (this.v_error.length > 0)?this.contact_error.slice(0, -1):"";
       }
    },   
    goHome(){
      let user = this.$auth.$storage.getUniversal("user");
      let home_route = (user)?"/home":"/map";
      this.closeModal();
      this.$router.push(home_route);
    }, 
    goForm(){      
      console.log('close');
       this.$store.commit("options/setShow_contactform", true);     
       console.log(this.$store.state.options.show_contactform);
       this.closeSModal();
    },  
    showModal(){        
        this.$bvModal.show("errorEmailModal0");        
    },
    closeModal(){ 
        this.$refs['ref_errorEmailModal0'].hide();
        this.$bvModal.hide("errorEmailModal0")              
    }, 
    showSModal(){  
      console.log('showSModal') 
      console.log(this.$store.state.options.show_contactform) 
       this.$bvModal.show("successEmailModal");        
    },
    closeSModal(){ 
        this.$refs['ref_successEmailModal'].hide();
        this.$bvModal.hide("successEmailModal")              
    }, 
  },
  computed: {   
    contactState(){        
        this.feedback = "";
        if(this.contactInfo.name.length == 0 && this.contactInfo.email.length == 0 && this.contactInfo.subject.length == 0 && this.contactInfo.message.length == 0){ 
            return null;           
        }
        else{ this.first = 1; }
    },
    nameState(){ 
        if(this.first === 1 && this.contactInfo.name.length == 0){                 
            return false;
        }
        if(this.first === 1 && this.contactInfo.name.length > 0){           
            return true;
        }
    },
    subjectState(){            
        if(this.first === 1 && this.contactInfo.subject.length == 0){                            
            return false;
        }
        if(this.first === 1 && this.contactInfo.subject.length > 0){          
            return true;
        }
    },
    messageState(){ 
        if(this.first === 1 && this.contactInfo.message.length == 0){               
            return false;
        }
        if(this.first === 1 && this.contactInfo.message.length > 0){          
            return true;
        }
    },
     emailState() {
      if (this.first === 1 && (this.contactInfo.email.length == 0 || !RegExp("^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+.[a-z]").test(this.contactInfo.email) )) {              
        return false;
      }     
      if(this.first === 1 && this.contactInfo.email.length > 0 && RegExp("^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+.[a-z]").test(this.contactInfo.email)){
        return true;
      }
    },
  },
  watch: {
    
  },
}
</script>

<style lang="sass">
.contact
  z-index: 401
  position: relative
  width: calc(60vw)
  margin: -.5rem auto
  height: 95vh 
  .contact-form
    .form-control   
      color: #A0A09C !important
      background-color: transparent !important
      margin: 2rem auto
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
    .text, .textarea
      font-weight: normal
      font-size: calc(0.222vw + 12px)
      text-align: left
      color: #A0A09C
      width: 70%
      padding: 0.5rem 0
      margin: auto   
    .feedback
      font-size: calc(0.222vw + 10px)
      font-weight: bold
      color: #BC31EA
      height: 22px
    .icon
      vertical-align: initial
      margin: 0 5px 0 -5px
    .form
      text-align: initial
    .button
      width: 39%
      border: 3px solid #20CE88 
      color: #20CE88 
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
    .contact-box
      background: #FFFFFF
      box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
      border-radius: 20px
      padding: 35px 30px 40px
      margin: 0
      align-content: center 
      .contact-col
        text-align: center
        align-self: center
      .contact-text
        font-weight: bold
        font-size: calc(0.222vw + 26px)
        color: #001968
        text-align: left
        margin: auto
        width: 60%
      .contact-icon
        width: 60% 
      .btn
        min-width: 180px
        width: 39%
        background-color: transparent
        border: 3px solid #20CE88
        border-radius: 24px
        font-weight: bold
        color: #20CE88
        font-size: calc(0.222vw + 16px)     
      .icon
        vertical-align: initial
        margin: 0 5px 0 -5px
#successEmailModal___BV_modal_content_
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
#errorEmailModal0___BV_modal_content_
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