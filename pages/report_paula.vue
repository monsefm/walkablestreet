<template>
  <b-container id="_report" fluid>
    <div id="map">
      <div class="overlay-loader" v-if="mounting">
          <div class="loader-img">
            <b-img class="walky-loader" src="@/assets/images/walky.svg"/>
          </div>
      <div class="loader"></div>
    </div>
      <div class="report" v-if="$store.state.walk.current !== null">
        <Title v-bind:title="'Reports'" />
        <b-breadcrumb v-if="$route.hash !== ''">
        <b-breadcrumb-item href="/report">Reports</b-breadcrumb-item>
        <b-breadcrumb-item active>Report {{ $store.state.walk.current.name }} </b-breadcrumb-item>
        </b-breadcrumb>
        <div class="report-area-white" v-if="$route.hash !== ''" >
           <Map/> 
          <b-row class="report-area-walk">
            <b-col class="col-6 report-walk-title">
              Walk {{ $store.state.walk.current.name }}
            </b-col>
            <b-col class="col-2 report-walk-text">
              <b-img class="report-walk-icon" src="@/assets/icons/time.svg" />
              {{ $store.state.walk.current.duration_walk }}
            </b-col>
            <b-col class="col-2 report-walk-text">
              <Distance class="report-walk-icon" />
              {{ $store.state.walk.current.distance }} km
            </b-col>
            <b-col class="col-2 report-walk-text">
              <b-img
                class="report-walk-icon"
                src="@/assets/icons/weather.svg"
              />
              {{ $store.state.walk.current.weather_codition}}
            </b-col>
          </b-row>
          <Incident />
        </div>
        <div class="report-area" v-else>
          <Summary class="summary" v-bind:cols="4" />
          <List :user_profile="u_profile" />
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import Title from "@/components/Title";
import Summary from "@/components/reports/summary";
import Incident from "@/components/reports/incident";
import Comment from "@/components/reports/comment";
import List from "@/components/reports/list";
import Distance from "@/assets/icons/distance";
import Map from "@/components/reports/map";
import scene_url from "../assets/map/scene_nolabels.yaml";

export default {
  middleware: "auth",
  components: {
    Title,
    Summary,
    Incident,
    List,
    Incident,
    Comment,
    Distance,
    Map
  },
  data() {
    return {
      mounting: true,
      u_profile: ''
    };
  }, 
  mounted() {  

    if (this.$store.state.walk.current == undefined || !this.$store.state.walk.current){
        let myhash = this.$route.hash.substr(1).split('|');
        this.setCurrentReport(myhash[0],myhash[1]);       
    }    
    this.initMap();
    
    
  },
  methods: {
    async setCurrentReport(reportID, walkID) {
      await this.loadReports();      
      await this.$store.commit("walk/setCurrent", {
        ...this.$store.state.walk.all[reportID],
        name: walkID,
      });
     
      
      this.mounting = false;
    },
    async loadReports() {
      
      let user = this.$auth.$storage.getUniversal("user");
      if (user != null) {
        let header = {
          headers : {
            'Authorization': this.$auth.$storage._state["_token.local"]
          }
        };
        let filter_string = (user.profile === 'licensed')?'':'?user=' + user.id; 
        this.u_profile = user.profile;        
        await this.$axios
          .get("walkcontext/"+filter_string, header)
          .then((response) => {
            var items = [];
            this.$store.commit("walk/setAll", response.data);
            for (var i = 0; i < response.data.length; i++) {
              items.push({
                pos: i,
                name: response.data[i].id,
                distance: response.data[i].distance,
                time: response.data[i].duration_walk,
                reports: response.data[i].dataset.length,
                weather: (response.data[i].weather_codition)?response.data[i].weather_codition:'N/W',
              });
            }
            
            this.$store.commit("walk/setItem", items);
          });
        
      }
      
    },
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
    }   
    
  }
};
</script>

<style lang="sass">
.report
  z-index: 401
  position: relative
  width: calc(60vw)
  margin: 1.5rem auto
  height: 95vh
  .breadcrumb
    background-color: transparent
    padding: 0
  .breadcrumb-item
    margin: -1rem 0 3rem 0
    a
      color: #20CE88 !important
  .breadcrumb-item.active, .breadcrumb-item::before
    color: #20CE88
  .report-area
    margin: -15px 0
    align-content: center
    height: 85vh
    .summary
      justify-content: center
  .report-area-white
    background: #FFFFFF
    box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
    border-radius: 20px
    margin: -15px 0
    align-content: center
    height: 70vh
    /*overflow-y: scroll!important*/
    padding: 1rem
    .report-area-walk
      border-bottom: 1px solid #CCCCCC
      padding: 1rem 0
      margin: 1rem
      align-items: baseline
      .report-walk-title
        font-weight: 600
        font-size: 24px
        line-height: 28px
        color: #001968
      .report-walk-text
        font-weight: 600
        font-size: 14px
        line-height: 18px
        color: #A0A09C
        text-align: right
      .report-walk-icon
        margin-right: 1rem
        height: 24px
</style>