<template>
    <div> 
      <b-modal
        id="errorModal0"
        class="modal fade"                 
        hide-footer
        hide-header
        no-close-on-esc
        no-close-on-backdrop
        ref="ref_errorModal0" 
        >
          <b-container class="modal-content-elements">  
              <b-row class="error-box justify-content-center text-center">  
                <b-col class="col-12 justify-content-center">
                  <b-img class="error-icon" src="@/assets/icons/error.svg" />
                </b-col>
                <b-col>
                    <p class="error_message">{{error_message}}</p>
                      <b-button class="button" @click="goHome()" style="border: 3px solid #20CE88; color: #20CE88;">
                        Go home
                      </b-button>
                </b-col>         
              </b-row>                                     
          </b-container>
      </b-modal>        
    </div>
</template>
<script>

export default {
  middleware: "auth",
  props: {error_message: String},
  methods: {
    goHome(){
      let user = this.$auth.$storage.getUniversal("user");
      let home_route = (user)?"/home":"/map";
      this.$router.push(home_route);
    },
    showModal(){        
        this.$bvModal.show("errorModal0");        
    },
    closeModal(){ 
        this.$refs['ref_errorModal0'].hide();
        this.$bvModal.hide("errorModal0")              
    },
  }
    
}
</script>

<style lang="sass">
#errorModal0___BV_modal_content_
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