<template>
  <div class="account-form" v-if="$store.state.user.current != null">
    <div v-if="editing">
      <p class="subtitle">Complete or change your information.</p>
      <b-form-input
        v-model="userInfo.email"
        placeholder="Mail"
        :state="emailState"
      />
      <b-form-input
        v-model="userInfo.phone"
        placeholder="Phone"
        :state="phoneState"
      />
      <p class="subtitle">Change your password</p>
      <p class="conditions">
        At least 8 characters.
      </p>
      <b-form-input
        type="password"
        v-model="userInfo.password1"
        placeholder="New Password"
        :state="newpasswordState"
      />
      <b-form-input
        type="password"
        v-model="userInfo.password2"
        placeholder="Confirm New Password"
        :state="newpasswordState"
      />
      <p class="feedback">{{ feedback }}</p>

      <b-button
        class="button"
        v-b-modal.modal-prevent-closing
        v-if="feedback === ''"
      >
        <Save />
        Save
      </b-button>
      <b-button class="button" v-else>
        <Save />
        Save
      </b-button>

      <b-modal
        id="modal-prevent-closing"
        ref="modal"
        title="Your existing password"
        hide-footer
        @show="resetModal"
        @hidden="resetModal"
      >
        <form ref="form" class="form" @submit.stop.prevent="handleSubmit">
          <b-form-group
            label="Before changing your account information or password you must first
          confirm your existing password."
            label-for="name-input"
            :invalid-feedback="passwordState ? 'Try again' : 'Password is incorrect'"
            :state="passwordState"
          >
            <b-form-input
              type="password"
              id="name-input"
              v-model="password"
              placeholder="Current Password"
              :state="passwordState"
              required
            />
          </b-form-group>
        </form>
        <b-button class="button" @click="handleOk"> Confirm </b-button>
      </b-modal>
    </div>
    <div v-else>
      <p class="subtitle">Your information.</p>
      <p class="text">
        Mail:
        {{
          $store.state.user.current.email == null ||
          $store.state.user.current.email == ""
            ? "None"
            : $store.state.user.current.email + "."
        }}
      </p>
      <p class="text">
        Phone:
        {{
          $store.state.user.current.celphone == null
            ? "None"
            : $store.state.user.current.celphone + "."
        }}
      </p>
      <p class="subtitle">Your password.</p>
      <p class="text">********</p>
      <p class="subtitle">Your walkgroup.</p>
      <p class="text">
        {{
          $store.state.user.current.walkgroup == null
            ? "None"
            : $store.state.user.current.walkgroup + "."
        }}
      </p>
      <b-button class="button" @click="editing = !editing">
        <b-img class="icon" src="@/assets/icons/edit.svg"> </b-img>
        Edit
      </b-button>
    </div>
  </div>
</template>

<script>
import Save from "@/assets/icons/save";
export default {
  components: {
    Save,
  },
  data() {
    return {
      userInfo: {
        email: "",
        phone: "",
        password1: "",
        password2: "",
      },
      user: null,
      password: null,
      passwordState: true,
      feedback: "",
      editing: false,
    };
  },
  mounted() {
    this.loadForm();
    // this.$store.commit("options/setMounting", false); 
  },
  methods: {
    async loadForm() {
      this.user = this.$auth.$storage.getUniversal("user");
      let header = {
        headers : {
          'Authorization': this.$auth.$storage._state["_token.local"]
        }
      }
      if (this.$auth.loggedIn !== null) {
        await this.$axios.get("user/?user=" + this.user.id, header).then((response) => {
          this.userInfo.email = response.data[0].email;
          this.userInfo.phone = response.data[0].celphone == null ? "": response.data[0].celphone;
          this.$store.commit("user/setCurrent", response.data[0]);
        });      }
      this.$store.commit("options/setMounting", false); 
    },
    async userValidation() {
      let header = {
        headers : {
          'Authorization': this.$auth.$storage._state["_token.local"]
        }
      }
      let new_password = (this.userInfo.password1 === "" && this.userInfo.password2 === "") ? this.password : this.userInfo.password1;
      var body = {
        "old_password": this.password,
        "new_password": new_password,
      };
      var response;
      await this.$axios
        .put("password/change-password/", body, header)
        .then((res) => {
          response = true;
        })
        .catch((error) => {
          response = false;
        });
      return response;
    },
    resetModal() {
      this.password = null;
      this.passwordState = null;
    },
    async handleOk(bvModalEvt) {
      bvModalEvt.preventDefault();

      this.passwordState = await this.userValidation();
      // if (this.userInfo.password1 !== "" && this.passwordState) {
      //   await this.updateUser(this.userInfo.password1);
      // }
      if (this.passwordState) {
        await this.updateUser();
        this.$nextTick(() => {
          this.$bvModal.hide("modal-prevent-closing");
        });
        this.userInfo.email = "";
        this.userInfo.phone = "";
        this.userInfo.password1 = "";
        this.userInfo.password2 = "";
        this.password = null;
        this.editing = false;
        await this.loadForm();
      }
    },
    async updateUser() {
      let password = (this.userInfo.password1 === "" && this.userInfo.password2 === "") ? this.password : this.userInfo.password1;
      var payload = {
        id: this.user.id,
        username: this.$store.state.user.current.username,
        email: this.userInfo.email,
        password: password,
        celphone: this.userInfo.phone == "" ? null : this.userInfo.phone,
      };
      var response;
      let header = {
        headers : {
          'Authorization': this.$auth.$storage._state["_token.local"]
        }
      };
      await this.$axios
        .$put("user/" + this.user.id + "/", payload, header)
        .then((res) => {
          response = true;
        })
        .catch((err) => {
          response = false;
        });
      return response;
    },
  },
  computed: {
    emailState() {
      if (this.userInfo.email.length == 0) {
        this.feedback = "";
        return null;
      }
      if (
        !RegExp("^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+.[a-z]").test(
          this.userInfo.email
        )
      ) {
        this.feedback = "Please enter a valid mail";
        return false;
      }
      this.feedback = "";
      return true;
    },
    phoneState() {
      if (this.userInfo.phone.length == 0) {
        this.feedback = "";
        return null;
      }
      if (
        this.userInfo.phone.includes("+") ||
        this.userInfo.phone.includes(" ")
      ) {
        this.feedback = "Please include only numbers";
        return false;
      }
      if (!RegExp("^[0-9]{7,15}").test(this.userInfo.phone)) {
        this.feedback = "Please enter a valid phone";
        return false;
      }
      this.feedback = "";
      return true;
    },
    newpasswordState() {
      if (this.userInfo.password1 == "" || this.userInfo.password2 == "") {
        this.feedback = "";
        return null;
      }
      if (this.userInfo.password1 !== this.userInfo.password2) {
        this.feedback = "Password must match!";
        return false;
      }
      if (
        this.userInfo.password1.length < 8 ||
        this.userInfo.password1.includes(" ")
      ) {
        this.feedback = "Password is not secure!";
        return false;
      }
      this.feedback = "";
      return true;
    },
  },
};
</script>

<style lang="sass">
.account-form
  .form-control
    width: 70%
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
  .text
    font-weight: normal
    font-size: calc(0.222vw + 12px)
    text-align: left
    color: #A0A09C
    width: 70%
    padding: 0.5rem 0
    margin: auto
  .subtitle
    font-weight: bold
    font-size: calc(0.222vw + 12px)
    color: #A0A09C
    text-align: left
    width: 70%
    margin: auto
  .conditions
    font-weight: 500
    font-size: calc(0.222vw + 8px)
    color: #20CE88
    text-align: left
    width: 70%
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
  .modal-body
    text-align: center
  .button
    width: 39%
    border: 3px solid #20CE88 !important
    color: #20CE88 !important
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