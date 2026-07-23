<template>
  <div  style="display: inline-block !important">  
    <b-button class="btn-send" @click="openModal">
      <b-img class="btn-send-img" src="@/assets/icons/question.svg" /> {{ buttonLabel }}
    </b-button>    
    <Loader v-if="mounting" />   
    <b-modal
      :id="modalId"
      hide-footer
      hide-header
      no-close-on-esc
      no-close-on-backdrop
      ref="modalRef"
    >
      <b-container class="modal-content-elements">
        <div class="contact-form">
          <b-row class="contact-box justify-content-center">
            <b-col class="contact-col col-12">
              <b-img class="contact-icon" src="@/assets/images/contact.svg" />
            </b-col>

            <b-col class="contact-col col-12">
              <h3 class="contact-text">
                Write us if you have Questions about the App
              </h3>
            </b-col>

            <b-col class="col-12">
              <p class="contact-note pt-2">
                If you have questions about the WalkableStreet App please let us
                know and we respond as quickly as possible.
              </p>
            </b-col>

            <b-col class="contact-col col-12">
              <!-- honeypot -->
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
                style="margin-bottom:1.5rem!important"
                :state="nameState"
              />

              <b-form-input
                type="text"
                v-model="contactInfo.email"
                placeholder="Email"
                style="margin-bottom:1.5rem!important;"
                :state="emailState"
              />

              <b-form-textarea
                id="textarea"
                v-model="contactInfo.message"
                placeholder="Message"
                rows="2"
                style="margin-top:1.5rem!important;"
                :state="messageState"
              >
              </b-form-textarea>

              <div class="feedback_div">
                <p
                  v-if="feedback && feedback !== ''"
                  class="feedback"
                >
                  {{ feedback }}
                </p>
                <p
                  v-else-if="feedback_success && feedback_success !== ''"
                  class="feedback_success"
                >
                  {{ feedback_success }}
                </p>
              </div>

              <b-row>
                <b-col
                  class="col-sm-12 col-md-6"
                  style="padding-right: 0.5rem!important; padding-left: 0.5rem!important;"
                >
                  <b-button class="button" @click="sendInfo">
                    <b-img src="@/assets/icons/send.svg" /> Send
                  </b-button>
                </b-col>

                <b-col
                  class="col-sm-12 col-md-6"
                  style="padding-right: 0.5rem!important; padding-left: 0.5rem!important;"
                >
                  <b-button class="button" @click="closeModal">
                    Close
                  </b-button>
                </b-col>
              </b-row>
            </b-col>
          </b-row>
        </div>
      </b-container>
    </b-modal>
  </div>
</template>

<script>
import Loader from "@/components/Loader";

export default {
  name: "ContactModal",
  components: { Loader },
  props: {
    // si algún día quieres tener varios en la misma página, puedes cambiar el id
    modalId: {
      type: String,
      default: "modalReq",
    },
    buttonLabel: {
      type: String,
      default: "Questions & Doubts",
    },
  },
  data() {
    return {
      contactInfo: {
        name: "",
        email: "",
        message: "",
      },
      feedback: "",
      feedback_success: "",
      v_error: [],
      contact_error: "Please enter a ",
      first: 0,
      mounting: false,
    };
  },
  computed: {
    contactState() {
      this.feedback = "";
      if (
        this.contactInfo.name.length === 0 &&
        this.contactInfo.email.length === 0 &&
        this.contactInfo.message.length === 0
      ) {
        return null;
      } else {
        this.first = 1;
      }
    },
    nameState() {
      if (this.first === 1 && this.contactInfo.name.length === 0) {
        return false;
      }
      if (this.first === 1 && this.contactInfo.name.length > 0) {
        return true;
      }
    },
    emailState() {
      const regex = /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+\.[a-z]/;
      if (
        this.first === 1 &&
        (this.contactInfo.email.length === 0 ||
          !regex.test(this.contactInfo.email))
      ) {
        return false;
      }
      if (
        this.first === 1 &&
        this.contactInfo.email.length > 0 &&
        regex.test(this.contactInfo.email)
      ) {
        return true;
      }
    },
    messageState() {
      if (this.first === 1 && this.contactInfo.message.length === 0) {
        return false;
      }
      if (this.first === 1 && this.contactInfo.message.length > 0) {
        return true;
      }
    },
  },
  methods: {
    openModal() {
      this.resetForm();
      this.$bvModal.show(this.modalId);
    },
    resetForm() {
      this.contactInfo.name = "";
      this.contactInfo.email = "";
      this.contactInfo.message = "";
      this.feedback = "";
      this.feedback_success = "";
      this.v_error = [];
      this.first = 0;
    },
    async sendInfo() {
      this.feedback = "";
      const regex = /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+\.[a-z]/;

      if (
        this.contactInfo.name.length > 0 &&
        this.contactInfo.email.length > 0 &&
        this.contactInfo.message.length > 0 &&
        regex.test(this.contactInfo.email)
      ) {
        try {
          this.mounting = true;

          const bodyFormData = new FormData();
          bodyFormData.append("name", this.contactInfo.name);
          bodyFormData.append("email", this.contactInfo.email);
          bodyFormData.append("message", this.contactInfo.message);
          bodyFormData.append("opt", "req");

          const response = await this.$axios.$post("sendmail/", bodyFormData);
          // console.log(response);

          this.feedback_success =
            "Thank you for the information. The administrator is gonna contact you soon";

          this.contactInfo.name = "";
          this.contactInfo.email = "";
          this.contactInfo.message = "";

          setTimeout(() => {
            this.closeModal();
          }, 1700);
        } catch (error) {
          // console.log(error);
          this.feedback = "An error occurred while sending the message";
        } finally {
          this.mounting = false;
        }
      } else {
        this.contact_error = "Please enter a ";
        this.v_error = [];

        if (!this.contactInfo.name) this.v_error.push("name");
        if (!this.contactInfo.email) {
          this.v_error.push("email");
        } else if (!regex.test(this.contactInfo.email)) {
          this.v_error.push("valid email");
        }
        if (!this.contactInfo.message) this.v_error.push("message");

        for (let i = 0; i < this.v_error.length; i++) {
          if (this.v_error.length > 1 && i === this.v_error.length - 2) {
            this.contact_error =
              this.contact_error + " " + this.v_error[i] + " and";
          } else {
            this.contact_error =
              this.contact_error + " " + this.v_error[i] + ",";
          }
        }
        this.feedback =
          this.v_error.length > 0
            ? this.contact_error.slice(0, -1)
            : "";
      }
    },
    closeModal() {
      if (this.$refs.modalRef) {
        this.$refs.modalRef.hide();
      }
      this.$bvModal.hide(this.modalId);
    },
  },
};
</script>

<style lang="sass" scoped>
.btn-send
  display: inline-flex !important
  align-items: center
  justify-content: center
  font-weight: bold
  background-color: #001968!important
  font-size: calc(0.222vw + 9.5px)
  color: #20CE88
  border: 1px solid #20CE88
  border-radius: 5px
  .btn-send-img
    margin-right: .3rem

.btn-send:hover
  background-color: transparent!important
  color: #20CE88
  border-color: #20CE88

.contact-form
  padding: 1rem 1rem!important
  .contact-col
    text-align: center
    align-self: center
  .contact-icon
    width: 50%
    max-width: 250px
    margin-bottom: 1rem!important
  .contact-text
    font-weight: bold
    font-size: calc(0.222vw + 20px)
    color: #001968
  .contact-note
    font-weight: bold
    color: #495057
    text-align: justify!important
  .form-control
    color: #A0A09C !important
    background-color: transparent !important
    margin: 1rem auto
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
  .feedback_div
    font-size: calc(0.222vw + 10px)
    font-weight: bold
    height: 22px
    margin-bottom: 2rem
  .feedback
    color: #BC31EA
  .feedback_success
    color: #20CE88
  .button
    min-width: 180px
    width: 39%
    background-color: transparent
    border: 3px solid #20CE88
    border-radius: 24px
    font-weight: bold
    color: #20CE88
    font-size: calc(0.222vw + 14px)
  .btn-secondary:not(:disabled):not(.disabled):active,
  .btn-secondary:not(:disabled):not(.disabled).active,
  .show > .btn-secondary.dropdown-toggle
    background-color: transparent
    color: #20CE88
    border-color: #20CE88
  .btn-secondary:focus,
  .btn-secondary.focus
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
