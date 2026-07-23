<template>
  <b-navbar class="header" sticky>
  
    <b-navbar-brand  v-if="!$auth.loggedIn && $route.name !== 'index' && $route.name !== 'login-licensed' && $route.name !== 'login-contributor'">
      <Logo />  
    </b-navbar-brand> 
    <b-navbar-brand v-if="$auth.loggedIn">
      <router-link to="/home"><Logo /></router-link>     
    </b-navbar-brand>
    <b-nav style="background: #20CE88; border-radius: 14px;" class="nav-menu" vertical v-if="$auth.loggedIn">
      <b-nav-item id="mainhome" class="menu-item"><router-link to="/home">Map</router-link>
      </b-nav-item>
      <b-popover
        target="mainhome"
        triggers="hover"
        content="Display main map data"
      ></b-popover>
      <b-nav-item id="filter" class="menu-item" style="margin-bottom: -5px" v-if="$route.name == 'home' || $route.name == 'stats-licensed'">
        <router-link to="/home">
          Filters
        </router-link>     
      </b-nav-item>
      <b-popover
        target="filter"       
        triggers="hover"
        content="Choose by your interests"
      ></b-popover>
      <b-nav-item-dropdown
        class="menu-subitem"
        text="Global Case"
        right
        dropright
        toggle-class="nav-link-custom" 
        v-if="$route.name == 'home' || $route.name == 'stats-licensed'"       
      >
        <b-form-checkbox-group
          v-model="perception"
          :options="$store.state.filters.default.perception"
          value-field="item"
          text-field="name"
        >
        </b-form-checkbox-group>
      </b-nav-item-dropdown>
      <b-nav-item-dropdown
        class="menu-subitem"
        text="User Context"
        right
        dropright
        toggle-class="nav-link-custom"
        v-if="$route.name == 'home' || $route.name == 'stats-licensed'"
      >
        <b-row align-h="center" cols="3" :style="'width: 45vw'">
          <b-col>
            <p class="header-filter-title">User Gender</p>
            <b-form-checkbox-group
              v-model="context.gender"
              :options="$store.state.filters.default.gender"
              value-field="item"
              text-field="name"
            />
            <p class="header-filter-title">User Age</p>
            <b-form-checkbox-group
              v-model="context.age"
              :options="$store.state.filters.default.age"
              value-field="item"
              text-field="name"
            />
          </b-col>
          <b-col>
            <p class="header-filter-title">User Ability</p>
            <b-form-checkbox-group
              v-model="context.ability"
              :options="$store.state.filters.default.ability"
              value-field="item"
              text-field="name"
            />
            <p class="header-filter-title">User Group Size</p>
            <b-form-checkbox-group
              v-model="context.groupSize"
              :options="$store.state.filters.default.groupSize"
              value-field="item"
              text-field="name"
            />
          </b-col>
          <b-col>
            <p class="header-filter-title">User Decision</p>
            <b-form-checkbox-group
              v-model="context.decision"
              :options="$store.state.filters.default.decision"
              value-field="item"
              text-field="name"
            />
            <p class="header-filter-title">User Purpose</p>
            <b-form-checkbox-group
              v-model="context.purpose"
              :options="$store.state.filters.default.purpose"
              value-field="item"
              text-field="name"
            />
            <p class="header-filter-title">User Familiarity</p>
            <b-form-checkbox-group
              v-model="context.familiarity"
              :options="$store.state.filters.default.familiarity"
              value-field="item"
              text-field="name"
            />
          </b-col>
          <b-col>
            <b-button v-on:click="loadMarkers()" class="header-button">
              Submit
            </b-button>
          </b-col>
        </b-row>
      </b-nav-item-dropdown>
      <b-nav-item-dropdown
        class="header-dropdown menu-subitem"
        text="Insights"
        right
        dropright
        toggle-class="nav-link-custom"
        v-if="$route.name == 'home' || $route.name == 'stats-licensed'"
      >
        <p class="header-filter-title">Good</p>
        <b-row
          class="header-perception"
          cols="6"
          v-if="$store.state.filters.user.perception.includes('green')"
        >
          <b-col
            class="header-icon"
            v-for="(icon, index) in $store.state.filters.default.icons.green"
            :key="index"
          >
            <input
              type="checkbox"
              :id="icon.item"
              @click="changeIcon(icon.item, 'green')"
            />
            <label :for="icon.item">
              <img :src="require(`@/assets/icons/Green/${icon.item}.svg`)" />
              <p class="header-filter-text">{{ icon.name }}</p>
            </label>
          </b-col>
        </b-row>
        <p class="header-filter-title">Concern</p>
        <b-row
          class="header-perception"
          cols="6"
          v-if="$store.state.filters.user.perception.includes('yellow')"
        >
          <b-col
            class="header-icon"
            v-for="(icon, index) in $store.state.filters.default.icons.yellow"
            :key="index"
          >
            <input
              type="checkbox"
              :id="icon.item"
              @click="changeIcon(icon.item, 'yellow')"
            />
            <label :for="icon.item">
              <img :src="require(`@/assets/icons/Yellow/${icon.item}.svg`)" />
              <p class="header-filter-text">{{ icon.name }}</p>
            </label>
          </b-col>
        </b-row>
        <p class="header-filter-title">Problem</p>
        <b-row
          class="header-perception"
          cols="6"
          v-if="$store.state.filters.user.perception.includes('red')"
        >
          <b-col
            class="header-icon"
            v-for="(icon, index) in $store.state.filters.default.icons.red"
            :key="index"
          >
            <input
              type="checkbox"
              :id="icon.item"
              @click="changeIcon(icon.item, 'red')"
            />
            <label :for="icon.item">
              <img :src="require(`@/assets/icons/Red/${icon.item}.svg`)" />
              <p class="header-filter-text">{{ icon.name }}</p>
            </label>
          </b-col>
        </b-row>
      </b-nav-item-dropdown>
      <b-popover
        target="filter"
        triggers="hover"
        content="Choose by your interests"
      ></b-popover>
      <b-nav-item id="mystat" class="menu-item"  v-if="user!=null && user.profile === 'contributor'" >
        <router-link to="/stats-contributor">MyStatistics</router-link>     
      </b-nav-item>
       <b-popover
        target="mystat"
        triggers="hover"
        content="Display main statistic data"
      ></b-popover>
      <b-nav-item id="stat" class="menu-item"  v-if="user!=null && user.profile !== 'contributor'" >
        <router-link to="/stats-licensed">Statistics</router-link>
      </b-nav-item>
       <b-popover
        target="stat"
        triggers="hover"
        content="Display main statistic data"
      ></b-popover>
       <b-nav-item id="ranking" class="menu-item" v-if="user!=null" >
        <router-link to="/ranking">Ranking</router-link>
      </b-nav-item>
       <b-popover
        target="ranking"
        triggers="hover"
        content="Display ranking icons"
      ></b-popover>
      <!-- <b-nav-item id="report_old" class="menu-item"> <router-link to="/report_old">RO</router-link> </b-nav-item>
      <b-popover
        target="report_old"
        triggers="hover"
        content="Review reports details"
      ></b-popover>       -->
      <b-nav-item id="report" class="menu-item"> <router-link to="/report">Reports</router-link> </b-nav-item>
      <b-popover
        target="report"
        triggers="hover"
        content="Review reports details"
      ></b-popover>
      <b-nav-item id="download" class="menu-item" v-if="user!=null && user.profile === 'licensed'"> 
        <router-link to="/download">Download</router-link> 
      </b-nav-item>
      <b-popover
        target="download"
        triggers="hover"
        content="Download data"
      ></b-popover>
      <b-nav-item id="account" class="menu-item"><router-link to="/account">Account</router-link> </b-nav-item>
      <b-popover
        target="account"
        triggers="hover"
        content="Edit your account data"
      ></b-popover>
      <b-nav-item  id="setting" class="menu-item"><router-link to="/setting"> Settings </router-link> </b-nav-item>
      <b-popover
        target="setting"
        triggers="hover"
        content="Modify your settings and preferences"
      ></b-popover>
    </b-nav>
      
    <b-nav style="background: #20CE88; border-radius: 14px;" class="support-menu" vertical v-if="$route.name !== 'index' && $route.name !== 'login-licensed' && $route.name !== 'login-contributor'">
      <b-nav-item v-if="!$auth.loggedIn" class="menu-item"><router-link to="/"> &lt;&lt; Back </router-link></b-nav-item>
      <b-nav-item v-if="!$auth.loggedIn" class="menu-item"><router-link to="/map">Map</router-link></b-nav-item>
      <b-nav-item id="contact" class="menu-item"><router-link to="contact">Contact </router-link></b-nav-item>
      <b-popover
        target="contact"
        triggers="hover"
        content="Display a form for make questions"
      ></b-popover>
      <b-nav-item id="faq" class="menu-item" style="cursor:none!important;"><span id="faq-sp" class="no-active"> FAQ </span>  </b-nav-item>
      <b-popover
        target="faq-sp"        
        triggers="hover"
        content="No available"
      ></b-popover>
      <b-nav-item class="menu-item" @click="logout()" v-if="$auth.loggedIn">       
        Logout       
      </b-nav-item>
    </b-nav>   
    <b-row class="resume" v-if="($auth.loggedIn && $route.name === 'home') || (!$auth.loggedIn && $route.name === 'map')">     
      <b-col  v-if="$store.state.login.alert === true"  class="col-sm-1 resume-check"> <b-img id="valcheckpoint" class="resumen-check-img" style="height:3vh;  margin-bottom:3px; padding-right: calc(3vh/2);" src="@/assets/icons/map.svg" height="11" @click="reloadMap" /></b-col>
      <b-popover
        target="valcheckpoint"
        placement="bottom"
        triggers="hover"
        content="Reload map"
      ></b-popover>
      <b-col id="resume" class="col-sm-4 resume-title">Quick Global Resume</b-col>
      <b-popover
        target="resume"
        placement="bottom"
        triggers="hover"
        content="Resume of public WalkableStreet data available"
      ></b-popover>
      <b-col class="col-sm-4 resume-data">
        <Distance :style="'padding-right: 5px'" />{{ this.distance }} KM
      </b-col>
      <b-col class="col-sm-3 resume-data">
        <Report :style="'padding-right: 5px'" /> {{ this.reports }} 
      </b-col>
    </b-row>
    <Stakeholders class="header-walk-img" v-if="$route.name !== 'index' && $route.name !== 'login-contributor' && $route.name !== 'login-licensed' && $route.name !== 'stats-contributor' && $route.name !== 'stats-licensed'"/>
  </b-navbar>
</template>

<script>
import Logo from "@/components/Logo";
import Distance from "@/assets/icons/distance";
import Report from "@/assets/icons/report";
import Stakeholders from "@/components/Stakeholders"
export default {
  components: {
    Logo,
    Distance,
    Report,
    Stakeholders,
  }, 
  data() {
    return {
      distance: null,
      reports: null,
      perception: ["green", "yellow", "red"],
      context: {
        gender: ["man", "woman", "other"],
        ability: ["able", "impaired", "assisted"],
        age: ["child", "teenager", "adult", "elderly"],
        decision: ["necessity", "choice"],
        groupSize: ["alone", "with_a_dependent", "group"],
        purpose: ["transport", "leisure"],
        familiarity: ["local", "visitor"],
      },
      icons: {
        green: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        yellow: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
        red: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
      },
      user: null
    };
  },
  async fetch() {  
    this.$store.commit("filters/setPerception", this.perception);
  },
  methods: {
    async logout() {
      await this.$auth.logout({data: {'refresh': this.$auth.user.refresh}});
      await this.$auth.$storage.removeUniversal("user");  
      this.$store.commit("login/logout");  
      await this.$auth.logout("user");
      //await this.$router.push("/"); 

    },
    async loadResume() {
      
      await this.$axios.get("statusNEW/").then((response) => {
        this.distance = response.data.distance_total;
        this.reports = response.data.cant_points_total;
        this.$store.commit("status/setAllReport", response.data.cant_points_total);
        this.$store.commit("status/setAllDistance", response.data.distance_total);

        let time = '';
        let time_aux = '';
        let um = '';
        if(response.data.duration_total !== 0){
          time_aux = response.data.duration_total.split(" ");
          time = time_aux[0]; 
          um = time_aux.length > 1 ? 'Day' + (time_aux[0] > 1 ? "s": "") : 'HMS';
        }
        else{
          time = 0;
          um = 'Segs' 
        }
        this.$store.commit("status/setAllDuration", time);
        this.$store.commit("status/setAllUm", um);
      });      
    },
    loadMarkers() {
      this.$store.commit("filters/setContext", this.context);
      this.$store.commit("filters/setFlag", !this.$store.state.filters.flag);
    },
    changeIcon(icon, color) {
      if (this.icons[color].includes(icon)) {
        this.icons[color] = this.icons[color].filter((item) => item !== icon);
      } else {
        this.icons[color].push(icon);
        this.icons[color].sort();
      }
      var payload = {
        color: color,
        icons: [...this.icons[color]],
      };
      this.$store.commit("filters/setIcons", payload);
      this.$store.commit("filters/setFlag", !this.$store.state.filters.flag);
    },
    async loadData() {
      this.$store.commit("markers/setAll", null);
          
      if (this.$store.state.filters.user.perception.length == 3) {
        await this.$store.dispatch("markers/getAll");
      } else {
        if (this.$store.state.filters.user.perception.length == 1) {
          await this.$axios
            .get(
              "dataset/?color=" + this.$store.state.filters.user.perception[0]
            )
            .then((response) => {
              this.$store.commit("markers/setAll", response.data);
            });
        }
        if (this.$store.state.filters.user.perception.length == 2) {
          await this.$axios
            .get(
              "dataset/?color=" +
                this.$store.state.filters.user.perception[0] +
                "&color=" +
                this.$store.state.filters.user.perception[1]
            )
            .then((response) => {
              this.$store.commit("markers/setAll", response.data);
            });
        }
      }
    },    
   async reloadMap(){
    this.$store.commit("options/setMounting", true); 
    await this.loadData();
    this.loadMarkers();

    //Update Oficial PointStatus Data
    this.$store.commit("login/putPointStatus", null);
    this.$store.commit("login/putPointStatusAux", this.$store.state.login.point_status_aux);
    this.$store.commit("login/putAlert", false);

    }   
  },
  

  mounted(){    
    this.user = this.$auth.$storage.getUniversal("user");
 
    if((this.$auth.loggedIn && this.$route.name === "home") || (!this.$auth.loggedIn && this.$route.name === "map")) {
          if(!this.$store.state.status.all.report){
              this.loadResume();   
          }
          else{
            this.distance = this.$store.state.status.all.distance
            this.reports = this.$store.state.status.all.report
          }
          
    }
    
    
  },
  watch: {
    perception: "$fetch",
  },
};
</script>

<style lang="sass">
.header
  width: 100%
  position: fixed
  height: calc(7vh)
  justify-content: space-between
  .nav-menu
    font-weight: 700
    top: calc(7vh + 30px)!important
    position: fixed
    width: 10%
    min-width: 120px
  .navbar-brand
    margin: 1rem 1rem 0 0
  .support-menu
    bottom: 42px
    position: fixed
    width: 10%
    min-width: 120px
  .menu-item
    font-weight: 600
    font-size: calc(0.222vw + 12px)
    width: 6vw
    min-width: 115px
  .menu-subitem
    margin: 0 1rem
    font-size: calc(0.222vw + 12px)
    font-weight: 400
  a
    color: #FFFFFF 
  .header-filter-title
    font-size: calc(0.222vw + 12px)
    color: #20CE88
    width: 60vw
    padding: 0 2rem
    margin: 1rem 0 0 0
    font-weight: 700
  .header-filter-text
    font-size: calc(0.222vw + 10px)
    color: #001968
    margin: 0 0 1rem 0
    font-weight: 700
  .header-perception
    justify-content: center
    margin: 15px
    .header-icon
      text-align: center
  .header-walk-img
    position: fixed
    bottom: 2rem
    right: 2rem
    width: 30%
  .resume
    width: 30vw
    min-width: 375px
    max-width: 460px
    background: #20CE88
    border-radius: 14px 0 0 14px
    align-items: center
    margin-top: 1rem
    .resume-title
      font-weight: 300
      font-size: calc(0.222vw + 12px)
      text-align: right
      color: #FFFFFF
    .resume-check
      text-align: left 
      padding: 0  
      maring: 0 
      .resumen-check-img:hover
        cursor: pointer!important        
    .report
      color: white
    .distance
      color: white
      padding-right: 5px
    .resume-data
      font-weight: 600
      font-size: calc(0.222vw + 10px)
      text-align: center
      color: #FFFFFF
    .icon-disable
      opacity: 0.4
      -webkit-filter: grayscale(100%)
      filter: grayscale(100%)
  .header-button
    border: 2px solid #20CE88
    background: transparent
    box-sizing: border-box
    border-radius: 24px
    text-align: center
    width: 80%
    margin: 1rem auto
    color: #20CE88
  .custom-control-inline
    width: 70%
    margin: 5px 15%
    color: #20CE88
    font-size: calc(0.222vw + 12px)
    font-weight: 400
  .dropdown-menu
    max-height: 60vh
    overflow-y: auto
    overflow-x: hidden
    background: #485B97
    background: #6a7cba
    background: rgb(74, 91, 150)
    background: #e0e7ff
    background: #4a5b96
    border-radius: 6px
  img
    width: 70px
    height: 80px
  .dropright .dropdown-toggle::after
    display: none

input[type=checkbox]
  display: none

:checked+label img, :checked+label .header-filter-text
  opacity: 0.4
  -webkit-filter: grayscale(100%)
  filter: grayscale(100%)

.popover-body
  color: #001968
  font-size: 12px

.no-active
  color: #A0A09C

#faq a
  cursor: default!important
</style>