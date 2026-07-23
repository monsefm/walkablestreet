<template>
    <div>
       <b-modal
        id="successModal"
        class="modal fade"                 
        hide-footer
        hide-header
        no-close-on-esc
        no-close-on-backdrop
        ref="ref_successModal" 
       >
          <b-container class="modal-content-elements">  
              <b-row class="error-box justify-content-center text-center">  
                <b-col class="col-12 justify-content-center">
                   <b-img class="success-icon" src="@/assets/icons/success.svg" />
                </b-col>
                <b-col>
                    <p class="success_message">{{success_message}}</p>
                    <b-row v-if="opt==='c'">
                        <b-col class="col-sm-12 col-md-6" style="padding-right: 0.5rem!important; padding-left: 0.5rem!important;"> <b-button class="button" @click="goHome" style="border: 3px solid #20CE88; color: #20CE88;">Go home</b-button>
                        </b-col>
                        <b-col class="col-sm-12 col-md-6" style="padding-right: 0.5rem!important; padding-left: 0.5rem!important;"><b-button class="button" @click="goForm" style="border: 3px solid #20CE88; color: #20CE88;">Close</b-button>
                        </b-col> 
                    </b-row>
                </b-col>         
              </b-row>                                     
          </b-container>
      </b-modal>     
    </div>
</template>
<script>

export default {
  middleware: "auth",
  props: {success_message: String, opt: String},
  methods: {
    goHome(){
      let user = this.$auth.$storage.getUniversal("user");
      let home_route = (user)?"/home":"/map";
      this.$router.push(home_route);
    },
    goForm(){      
      console.log('close');
       this.$store.commit("options/setShow_contactform", true);     
       console.log(this.$store.state.options.show_contactform);
    },
    showSModal(){   
        console.log('showSModal') 
        this.$bvModal.show("successModal");        
    },
    closeSModal(){ 
        this.$refs['ref_successModal'].hide();
        this.$bvModal.hide("successModal")              
    },
  }
    
}
</script>

<style lang="sass">
#successModal___BV_modal_content_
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
</style>