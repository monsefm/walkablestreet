<template>
  <b-container id="setting" fluid>
    <div id="map">
       <Loader v-if="mounting" />
       <Error :error_message="setting_error"  />       
      <div class="setting">
        <Title v-bind:title="'Settings'" />             
        <div v-if="usercontext && walkcontext && show_settings">
        <b-row class="setting-box justify-content-center">
          <b-col class="setting-col col-6">
            <h1 class="setting-text"> 
              Edit your initial <br />
              settings
            </h1>
          </b-col>
          <b-col class="setting-col col-6">
            <b-img class="setting-icon" src="@/assets/images/setting.svg" />
          </b-col>
          <b-col class="setting-col col-6">
            <div class="slider">
              <p class="setting-title">Gender</p>
              <client-only>
                <vue-slider
                  v-model="gender"
                  :data="genderLabel"
                  :marks="true"
                  :tooltip="'none'"
                >
                  <template v-slot:step="{ active }">
                    <div :class="['custom-step', { active }]"></div>
                  </template>
                  <template v-slot:label="{ label, active }">
                    <div
                      :class="[
                        'vue-slider-mark-label',
                        'custom-label-' + (label == gender),
                        { active },
                      ]"
                    >
                      {{ label }}
                    </div>
                  </template>
                </vue-slider>
              </client-only>
            </div>
          </b-col>
          <b-col class="setting-col col-6">
            <div class="slider">
              <p class="setting-title">Purpose</p>
              <client-only>
                <vue-slider
                  v-model="purpose"
                  :data="purposeLabel"
                  :marks="true"
                  :tooltip="'none'"
                >
                  <template v-slot:step="{ active }">
                    <div :class="['custom-step', { active }]"></div>
                  </template>
                  <template v-slot:label="{ label, active }">
                    <div
                      :class="[
                        'vue-slider-mark-label',
                        'custom-label-' + (label == purpose),
                        { active },
                      ]"
                    >
                      {{ label }}
                    </div>
                  </template>
                </vue-slider>
              </client-only>
            </div>
          </b-col>
          <b-col class="setting-col col-6">
            <div class="slider">
              <p class="setting-title">Ability</p>
              <client-only>
                <vue-slider
                  v-model="ability"
                  :data="abilityLabel"
                  :marks="true"
                  :tooltip="'none'"
                >
                  <template v-slot:step="{ active }">
                    <div :class="['custom-step', { active }]"></div>
                  </template>
                  <template v-slot:label="{ label, active }">
                    <div
                      :class="[
                        'vue-slider-mark-label',
                        'custom-label-' + (label == ability),
                        { active },
                      ]"
                    >
                      {{ label }}
                    </div>
                  </template>
                </vue-slider>
              </client-only>
            </div>
          </b-col>
          <b-col class="setting-col col-6">
            <div class="slider">
              <p class="setting-title">Group Size</p>
              <client-only>
                <vue-slider
                  v-model="group_size"
                  :data="groupSizeLabel"
                  :marks="true"
                  :tooltip="'none'"
                >
                  <template v-slot:step="{ active }">
                    <div :class="['custom-step', { active }]"></div>
                  </template>
                  <template v-slot:label="{ label, active }">
                    <div
                      :class="[
                        'vue-slider-mark-label',
                        'custom-label-' + (label == group_size),
                        { active },
                      ]"
                    >
                      {{ label }}
                    </div>
                  </template>
                </vue-slider>
              </client-only>
            </div>
          </b-col>
          <b-col class="setting-col col-6">
            <div class="slider">
              <p class="setting-title">Age</p>
              <client-only>
                <vue-slider
                  v-model="age"
                  :data="ageLabel"
                  :marks="true"
                  :tooltip="'none'"
                >
                  <template v-slot:step="{ active }">
                    <div :class="['custom-step', { active }]"></div>
                  </template>
                  <template v-slot:label="{ label, active }">
                    <div
                      :class="[
                        'vue-slider-mark-label',
                        'custom-label-' + (label == age),
                        { active },
                      ]"
                    >
                      {{ label }}
                    </div>
                  </template>
                </vue-slider>
              </client-only>
            </div>
          </b-col>
          <b-col class="setting-col col-6">
            <div class="slider">
              <p class="setting-title">Familiarity</p>
              <client-only>
                <vue-slider
                  v-model="familiarity"
                  :data="familiarityLabel"
                  :marks="true"
                  :tooltip="'none'"
                >
                  <template v-slot:step="{ active }">
                    <div :class="['custom-step', { active }]"></div>
                  </template>
                  <template v-slot:label="{ label, active }">
                    <div
                      :class="[
                        'vue-slider-mark-label',
                        'custom-label-' + (label == familiarity),
                        { active },
                      ]"
                    >
                      {{ label }}
                    </div>
                  </template>
                </vue-slider>
              </client-only>
            </div>
          </b-col>
          <b-col class="setting-col col-6">
            <div class="slider">
              <p class="setting-title">Decision</p>
              <client-only>
                <vue-slider
                  v-model="decision"
                  :data="decisionLabel"
                  :marks="true"
                  :tooltip="'none'"
                >
                  <template v-slot:step="{ active }">
                    <div :class="['custom-step', { active }]"></div>
                  </template>
                  <template v-slot:label="{ label, active }">
                    <div
                      :class="[
                        'vue-slider-mark-label',
                        'custom-label-' + (label == decision),
                        { active },
                      ]"
                    >
                      {{ label }}
                    </div>
                  </template>
                </vue-slider>
              </client-only>
            </div>
            <b-button v-if="!edit">
              <Save style="color: #20CE88; margin-bottom: 3px;" /> Save
            </b-button>
            <b-button v-else style="color: #BC31EA; border-color: #BC31EA" @click="saveData()"> 
              <Save style="color: #BC31EA; margin-bottom: 3px;" /> Save
            </b-button>
          </b-col>
        </b-row>
        </div>          
      </div>
    </div>
  </b-container>
</template>

<script>
import Error from "@/components/ErrorMessage"
import Save from "@/assets/icons/save"
import scene_url from "../assets/map/scene_nolabels.yaml"
import Loader from "@/components/Loader";

export default {
  middleware: "auth",
  components: { Error, Save, Loader },
  data() {
    return {      
      mounting: true,
      edit: false,
      genderValue: ["man", "woman", "other"],
      genderLabel: ["Man", "Woman", "Other"],
      abilityValue: ["able", "impaired", "assisted"],
      abilityLabel: ["Able", "Impaired", "Assisted"],
      ageValue: ["child", "teenager", "adult", "elderly"],
      ageLabel: ["Child", "Teenager", "Adult", "Elderly"],
      purposeValue: ["transport", "leisure"],
      purposeLabel: ["Transport", "Leisure"],
      groupSizeValue: ["alone", "with_a_dependent", "group"],
      groupSizeLabel: ["Alone", "With a Dependent", "Group"],
      familiarityValue: ["local", "visitor"],
      familiarityLabel: ["Local", "Visitor"],
      decisionValue: ["necessity", "choice"],
      decisionLabel: ["Necessity", "Choice"],
      gender: "Man",
      ability: "Able",
      age: "Child",
      purpose: "Transport",
      group_size: "Alone",
      familiarity: "Local",
      decision: "Necessity",
      usercontext:  false,
      walkcontext: false,
      setting_error: "",
      show_settings:false,
      show_error: false,

    }
  },  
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

    
    this.getData()

  },
  methods: {
    async getData() {      
      var user = this.$auth.$storage.getUniversal("user")
      let header = {
        headers : {
          'Authorization': this.$auth.$storage._state["_token.local"]
        }
      };
      await this.$axios.get("usercontext/?user=" + user.id, header).then((response) => {
        var lastWalk = response.data[response.data.length - 1]
        this.usercontext = true;
        
        this.age = this.ageLabel[this.ageValue.indexOf(lastWalk.age)]
        this.ability =
          this.abilityLabel[this.abilityValue.indexOf(lastWalk.ability)]
        this.gender =
          this.genderLabel[this.genderValue.indexOf(lastWalk.gender)]
      }).catch(error =>{
          this.usercontext = false;
      })

      await this.$axios.get("walkcontext/?user=" + user.id, header).then((response) => {
        var lastWalk = response.data[response.data.length - 1]
        this.walkcontext = true;

        this.decision =
          this.decisionLabel[this.decisionValue.indexOf(lastWalk.decision)]
        this.familiarity =
          this.familiarityLabel[
            this.familiarityValue.indexOf(lastWalk.familiarity)
          ]
        this.group_size =
          this.groupSizeLabel[this.groupSizeValue.indexOf(lastWalk.group_size)]
        this.purpose =
          this.purposeLabel[this.purposeValue.indexOf(lastWalk.purpose)]
      }).catch(error =>{
          this.walkcontext = false;
      })
      this.mounting = false;
      this.show_settings = true;

      if(!this.usercontext && !this.walkcontext){
        this.setting_error = "This account doesn't have pedestrian profile and walk information";

        this.showModal();
        this.show_error = true;
      }
      else if(!this.usercontext && this.walkcontext){
        this.setting_error = "This account doesn't have pedestrian profile";
        this.showModal();
        this.show_error = true;
      }
      else if(this.usercontext && !this.walkcontext){
        this.setting_error = "This account doesn't have walk information";
        this.showModal();
        this.show_error = true;
      }
      else{
        this.show_error = false;
      }
    },
    async saveData() {
      var user = this.$auth.$storage.getUniversal("user")
      let header = {
        headers : {
          'Authorization': this.$auth.$storage._state["_token.local"]
        }
      }
      var userPayload = {
        gender: this.genderValue[this.genderLabel.indexOf(this.gender)],
        ability: this.abilityValue[this.abilityLabel.indexOf(this.ability)],
        age: this.ageValue[this.ageLabel.indexOf(this.age)],
        user: user.id,
      }
      var walkPayload = {
        decision: this.decisionValue[this.decisionLabel.indexOf(this.decision)],
        purpose: this.purposeValue[this.purposeLabel.indexOf(this.purpose)],
        group_size:
          this.groupSizeValue[this.groupSizeLabel.indexOf(this.group_size)],
        familiarity:
          this.familiarityValue[
            this.familiarityLabel.indexOf(this.familiarity)
          ],
        user: user.id,
      }
      await this.$axios.post("usercontext/", userPayload, header)
      await this.$axios.post("walkcontext/", walkPayload, header)
      this.edit = false
    },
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
    } 
  },
  computed: {
    userState: async function () {
      return (
        this.gender,
        this.ability,
        this.age,
        this.purpose,
        this.group_size,
        this.familiarity,
        this.decision
      )
    },
  },
  watch: {
    userState() {
      this.edit = !this.mounting ? true : false
    },
  },
}
</script>

<style lang="sass">
.setting
  z-index: 401
  position: relative
  width: calc(60vw)
  margin: .5rem auto
  height: 95vh      
  .setting-box
    background: #FFFFFF
    box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
    border-radius: 20px
    padding: 15px 30px
    margin: 0
    align-content: center
    height: 85vh
    .setting-col
      text-align: center
      align-self: center
    .setting-text
      font-weight: bold
      font-size: calc(0.222vw + 26px)
      color: #001968
      text-align: left
      margin: auto
      width: 60%
    .setting-icon
      width: 50%
    .slider
      width: 60%
      margin: 2vh auto 4vh
      .setting-title
        font-weight: bold
        font-size: calc(0.222vw + 12px)
        text-align: center
        color: #001968
        margin: 0
      .custom-step
        width: 100%
        height: 100%
        border-radius: 50%
        box-shadow: 0 0 0 5px #99A3C3
        background-color: #99A3C3
      .custom-step.active
        box-shadow: 0 0 0 4px #001968
        background-color: #001968
      .custom-label-true.active
        color: #20CE88
      .vue-slider-process
        background-color: #001968
        height: 6px !important
      .vue-slider-dot-handle
        background: #20CE88
        box-shadow: 0 0 0 4px #20CE88
      .vue-slider-marks
        background: #99A3C3
        height: 6px
      .vue-slider-mark-label
        font-weight: bold
        font-size: calc(0.222vw + 10px)
        text-align: center
        color: #001968
    .btn
      min-width: 180px
      width: 39%
      background-color: transparent
      border: 3px solid #20CE88
      border-radius: 24px
      font-weight: bold
      color: #20CE88
      font-size: calc(0.222vw + 16px)
      margin: 4vh 0 0
    .icon
      vertical-align: initial
      margin: 0 5px 0 -5px  
</style>