<template>
   <b-container id="stats" fluid>
    <div id="map">
        <Loader v-if="mounting" />     
        <div class="statsc-1">
          <Title v-bind:title="'MyStatistics'" /> 
        </div>
        <div class="statsc-2" style="margin-top:2rem!important;">
            <b-row class="statsc-area justify-content-center">
                    <b-col class="col-sm-12 col-md-7">
                      <b-row>
                        <b-col class="col-sm-12 col-md-6"></b-col>
                        <b-col class="col-sm-12 col-md-6"></b-col>
                      </b-row>                      
                      <b-row>
                        <b-col class="col-sm-12 col-md-6">
                            <div id="location_box" class="statsc-box-info" :style="{'height': `${heightboxinfo}px!important`}">
                              <h1 class="statsc-title">Location</h1> 
                              <v-select
                              v-if="$store.state.countries.alldata != null"
                              v-model="stats_info.country"
                              label="name"
                              :options="$store.state.countries.alldata"
                              @input="setCurrentCountry"
                              placeholder="Select country"   
                                              
                              />                                                     
                            </div> 
                        </b-col>
                        <b-col class="col-sm-12 col-md-6">                          
                             <div id="set_period_box" class="statsc-box-info">
                              <h1 class="statsc-title">Set Period</h1>                               
                                <VueDatepickerUi 
                                  id="set_period"
                                  class="set_period"
                                  v-model="stats_info.time" 
                                  range
                                  lang="en"                 
                                  placeholder="Select range"
                                  :circle="true"                                  
                                  :position="vuedatepos" 
                                  show-clear-button
                                  @change="setCurrentTime"
                                  @reset="cleanDatepicker"                                                               
                                />
                            </div>                         
                        </b-col>
                      </b-row>
                      <transition name="slide-fade">
                        <b-row v-if="show_stats">                       
                          <b-col class="col-12" >                          
                              <div id="statsc-box-bar" class="statsc-box-bar" :style="{'height': `${heightDiv}px!important`}">
                                <h1 class="statsc-title statsc-title2">Stats 1</h1>
                                <h1 class="statsc-title">Collected Experiences / Reports by Year</h1>
                                <client-only>                               
                                    <apexcharts
                                    class="statsc-chart statc-overflow"
                                    ref="reportsBarChart"
                                    :options="optionsB"
                                    :series="seriesB" 
                                    :height="heightStat"                                                         
                                  />
                                </client-only>
                              </div>                          
                          </b-col>                        
                        </b-row>
                      </transition>
                    </b-col>
                    <b-col class="col-sm-12 col-md-5"> 
                      <b-row>
                        <b-col class="col-sm-12 col-md-6"></b-col>
                        <b-col class="col-sm-12 col-md-6 text-right"><!--<button class="btn-dash" @click="reloadStats">Reload Stats</button>--></b-col>
                      </b-row>                      
                      <b-row>
                        <b-col class="col-sm-12 col-md-6">
                            <div class="statsc-box" :style="{'height': `${heightboxinfo}px!important`}">
                              <h1 class="statsc-title">Reports</h1>
                              <p class="statsc-title-value" v-if="reports != null">{{ reports }}</p>                            
                            </div>
                        </b-col>
                        <b-col class="col-sm-12 col-md-6">     
                            <div class="statsc-box" :style="{'height': `${heightboxinfo}px!important`}">
                              <h1 class="statsc-title">Distance walked</h1> 
                              <p class="statsc-title-value" v-if="distance != null">{{ distance }} Kms</p>                        
                            </div>
                        </b-col>
                      </b-row> 
                      <transition name="slide-fade">
                        <b-row v-if="show_stats">                        
                          <b-col class="col-12" >                          
                              <div id="statsc-box-circle" class="statsc-box-circle" :style="{'height': `${heightDiv}px!important`}">
                                  <h1 class="statsc-title statsc-title2">Stats 2</h1>
                                  <h1 class="statsc-title">Perception Percentage</h1>
                                  <client-only>
                                    <apexcharts
                                      class="statsc-chart-circle"
                                      ref="reportsPieChart"
                                      :options="optionsP"
                                      :series="seriesP"   
                                      :height="heightStat"                                                         
                                    />
                                  </client-only>
                                </div> 
                          </b-col>                       
                        </b-row>
                      </transition>                    
                    </b-col>
                </b-row>   
        </div>
    </div>
   </b-container>  
</template>

<script>
import Title from "@/components/Title";
import scene_url from "../assets/map/scene.yaml";
import 'vue-datepicker-ui/lib/vuedatepickerui.css';
import VueDatepickerUi from 'vue-datepicker-ui';
import Loader from "@/components/Loader";

export default {
  middleware: "auth",
  components: {
    Title,
    VueDatepickerUi,
    Loader 
  },
  data() {
    return {           
      //Grafico Barra
      seriesB: [],
      optionsB: {
        xaxis: {
          categories: [],
          axisTicks: { show: false },
        },
        chart: {
          type: 'bar',
          stacked: false,
          toolbar: { show: false }         
        },
        plotOptions: {
          bar: {
            borderRadius: 3,
            horizontal: false,
            stacked: false,
          },
        },
        colors: ["#8912B1"],
        grid: { show: false},
        yaxis: { show: false },
        tooltip: {enabled: true },
        legend: { show: false },
      },

      //Grafico Pie
      seriesP: [],
      optionsP: {
        labels: ['Good', 'Concern', 'Problem'],
        chart: {
          type: 'pie',
          
        },
        plotOptions: {
          pie: {
            size: 200
          },
        },
        colors: ["#20CE88", "#FF6700", "#CE2020"],
        grid: { show: true},
        yaxis: { show: true },
        tooltip: {enabled: true },
        legend: { show: true },
      },
      distance: null,
      reports: null,
      user: null,
      show_stats: true,
      stats_error: "This account doesn't have reports for stats",
      heightweb: document.documentElement.scrollHeight,
      heightboxinfo: '67',
      stats_info:{
        country:'',
        time:[null,null]
      },
      vuedatepos: 'bottom',
      map: null,
      markers: null,
      mounting: true, 
    };
  },
  async fetch() {if(!this.$store.state.markers.all){ await this.loadData(); } },
  async mounted() {
    this.heightboxinfo = document.getElementById('set_period_box').clientHeight; 
    this.user = this.$auth.$storage.getUniversal("user");

    await this.initMap();  
    this.createCluster();
    this.loadMarkers();
    await this.setLocationData();       
    this.loadSummary();       
    await this.getReportGral();
    await this.getReportExp();      
    this.mounting = false;    
   },
  methods: {
    async loadSummary(location={}, set_time=[null,null]) {      
      var user = this.$auth.$storage.getUniversal("user");
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      
      let request = req_1 + req_2;
      await this.$axios.get("statusNEW/?user=" + user.id + request).then((response) => {
        this.distance = response.data.distance_total;
        this.reports = response.data.cant_points_total;
        if(response.data.duration_total !== 0){
          let time = response.data.duration_total.split(" ");
          this.time = time[0]; 
          this.um = time.length > 1 ? 'Day' + (time[0] > 1 ? "s": "") : 'HMS';
        }
        else{
          this.time = 0;
          this.um = 'Segs' 
        }          
      });
       
    },
    async initMap() {      
      var user = this.$auth.$storage.getUniversal("user");     
      if (this.$auth.loggedIn !== null) {
        let header = {
          headers : {
            'Authorization': this.$auth.$storage._state["_token.local"]
          }
        };
        this.$axios.get("lastpoint/?user=" + user.id, header).then((response) => {
          var lastPoint = response.data;
          this.map.panTo(new L.LatLng(lastPoint.latitude, lastPoint.longitude));
          L.control.zoom({ position: "topright" }).addTo(this.map);
        });
      }
      
      const layer = Tangram.leafletLayer({
        scene: scene_url,
        attribution:
          '<a href="https://nextzen.org" target="_blank">Nextzen</a> | <a href="https://tangrams.readthedocs.io/en/master/" target="_blank">Tangram</a>  | <a href="https://www.openstreetmap.org/copyright" target="_blank"> OSM contributors</a> ',
        maxZoom: 20,
      });

      this.map = L.map("map", {
          zoomControl: false,
          attributionControl: true,
          dragging: true,
          boxZoom: false,
          trackResize: false,
          doubleClickZoom: false,
          scrollWheelZoom: true, 
        }).setView([51.505, -0.09],13);
    
      layer.addTo(this.map);

      layer.scene.subscribe({
        load: () => {
          layer.scene.setDataSource("myline", {
            type: "GeoJSON",
            data: {
              type: "FeatureCollection",
              features: [
                {
                  type: "Feature",
                  geometry: {
                    type: "LineString",
                    coordinates: [
                      [-80, 35],
                      [-122, 47],
                    ],
                  },
                  properties: {
                    prop0: "value0",
                    prop1: 0.0,
                  },
                },
              ],
            },
          });
        },
      }); 
  },
  createCluster() { 
      this.markers = new L.markerClusterGroup({
        iconCreateFunction: function (cluster) {
          return L.icon({
            
            iconUrl: require("~/assets/icons/icon.png") ,
            iconSize: [25, 25],
            popupAnchor: [0, -10],
          });
        },
        showCoverageOnHover: false,
        spiderfyOnMaxZoom: true,
        disableClusteringAtZoom: 14,
        maxClusterRadius: 50,
        removeOutsideVisibleBounds: true,
      });      
    },
    async loadData() {     
          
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
    loadMarkers() {
      console.log('loadMarkers');
      var green = {
        icon: L.icon({
          iconUrl: require("~/assets/icons/green.svg"),
          iconSize: [25, 25],
          popupAnchor: [0, -10],
        }),
        color: "#20CE88",
      };

      var yellow = {
        icon: L.icon({
          iconUrl: require("~/assets/icons/yellow.svg"),
          iconSize: [25, 25],
          popupAnchor: [0, -10],
        }),
        color: "#FF6700",
      };

      var red = {
        icon: L.icon({
          iconUrl: require("~/assets/icons/red.svg"),
          iconSize: [25, 25],
          popupAnchor: [0, -10],
        }),
        color: "#FF0B0B",
      };

      var perception = { green: green, yellow: yellow, red: red };
      var i = 0;
      if (this.markers !== null) {
        this.markers.clearLayers();
      }

      if (this.$store.state.markers.all != null) {
        for (var i = 0; i < this.$store.state.markers.all.length; i++) {
          if (
            this.$store.state.filters.user.perception.includes(
              this.$store.state.markers.all[i].perception
            ) &&
            this.$store.state.filters.user.ability.includes(
              this.$store.state.markers.all[i].context_data.ability
            ) &&
            this.$store.state.filters.user.age.includes(
              this.$store.state.markers.all[i].context_data.age
            ) &&
            this.$store.state.filters.user.gender.includes(
              this.$store.state.markers.all[i].context_data.gender
            ) &&
            this.$store.state.filters.user.decision.includes(
              this.$store.state.markers.all[i].walk_context_data.decision
            ) &&
            this.$store.state.filters.user.groupSize.includes(
              this.$store.state.markers.all[i].walk_context_data.group_size
            ) &&
            this.$store.state.filters.user.purpose.includes(
              this.$store.state.markers.all[i].walk_context_data.purpose
            ) &&
            this.$store.state.filters.user.familiarity.includes(
              this.$store.state.markers.all[i].walk_context_data.familiarity
            ) &&
            this.$store.state.markers.all[i].perception != null &&
            this.$store.state.markers.all[i].context_data != null &&
            this.$store.state.markers.all[i].walk_context_data != null &&
            this.$store.state.markers.all[i].icon_data.length > 0
          ) {    
            
            let icons = this.$store.state.markers.all[i].icon_data.filter(item => this.$store.state.filters.user.icons[
                this.$store.state.markers.all[i].perception
              ])
          
            if(icons.length > 0) {
              let counter = icons.length > 1 ? "+" + icons.length + " icons" : "";
              var marker = L.marker(
                [
                  this.$store.state.markers.all[i].latitude,
                  this.$store.state.markers.all[i].longitude,
                ],
                {
                  icon: perception[this.$store.state.markers.all[i].perception]
                    .icon,
                }
              ).bindPopup(
                "<div class='tooltip-box'>" +                  
                  "<img src='" + icons[0].image + "' width='45vw' max-width='50px'/>" +
                  "<p class='tooltip-title'>" + icons[0].description + "<br/>" + "<span class='tooltip-datetime'>(" + this.$store.state.markers.all[i].datetime + ")</span><br/>" + counter + "</p>" +                 
                "</div>" +
                "<div class='comment-box' style='border-left: 1px solid " +
                  perception[this.$store.state.markers.all[i].perception].color +
                  "' >" +                        
                  "<h1 class='comment-title'>Comments </h1>" +
                  "<p class='comment-text'>" +
                  (this.$store.state.markers.all[i].comments == null
                    ? "No Comment"
                    : this.$store.state.markers.all[i].comments) +
                  "</p>" +
                "</div>"
              );
              marker.addTo(this.markers);
            }
          }         
        }
      }
      this.markers.addTo(this.map);     
      // this.show = true;
    },
    async initMap_old(){     
      const layer = Tangram.leafletLayer({
        scene: scene_url,
        attribution:
          '<a href="https://nextzen.org" target="_blank">Nextzen</a> | <a href="https://tangrams.readthedocs.io/en/master/" target="_blank">Tangram</a>  | <a href="https://www.openstreetmap.org/copyright" target="_blank"> OSM contributors</a> ',
        maxZoom: 20,
      });
      var map = L.map("map", {
        
        zoomControl: false,
        attributionControl: true,
        dragging: true,
        boxZoom: false,
        trackResize: false,
        doubleClickZoom: false,
        scrollWheelZoom: true,
      }).setView([51.505, -0.09], 13);
      layer.addTo(map);
    },
    async getReportGral(location={}, set_time=[null,null]) {
      
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      let request = req_1 + req_2;
      await this.$axios.get("/perception_report/?user="+this.user.id+"&mode=y&opt=g" + request).then((response) => {
        let categories = [];
        let seriesB = [{'data':[]}]         
      
        response.data.forEach(item => {         
          categories.push(item.year);
          seriesB[0].data.push(item.report['all'].pcount)          
        });

        this.optionsB.xaxis.categories = categories;
        this.seriesB = seriesB;
        
        this.$refs.reportsBarChart.updateSeries(this.seriesB, true);
        this.$refs.reportsBarChart.updateOptions(this.optionsB, true, true);
      });
    },
    async getReportExp(location={}, set_time=[null,null]) {   
      this.seriesP = [];
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      let request = req_1 + req_2;  

      await this.$axios.get("/perception_report/?user="+this.user.id + request).then((response) => {  
          this.seriesP.push(response.data['green'].pcount);
          this.seriesP.push(response.data['yellow'].pcount);
          this.seriesP.push(response.data['red'].pcount);       
        
        this.$refs.reportsPieChart.updateSeries(this.seriesP, true);
        this.$refs.reportsPieChart.updateOptions(this.optionsP, false, true);        
      });   
    },
    async setLocationData(){           
       await this.$axios.get("/countries/?mode=cd&user="+this.user.id).then((response) => {
        this.$store.commit("countries/setAllData", response.data);
      }); 
    },
    reloadStats(){
        var from = null;
        var to = null;
        if(this.stats_info.time[0] !== null && this.stats_info.time[1] !== null){
            const months = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
            let day_from = (this.stats_info.time[0].getDate()<10)?'0'+String(this.stats_info.time[0].getDate()):this.stats_info.time[0].getDate();
            let day_to = (this.stats_info.time[1].getDate()<10)?'0'+String(this.stats_info.time[1].getDate()):this.stats_info.time[1].getDate() 
    
            from = months[this.stats_info.time[0].getMonth()]+'/'+day_from+'/'+this.stats_info.time[0].getFullYear()
            to = months[this.stats_info.time[1].getMonth()]+'/'+day_to+'/'+this.stats_info.time[1].getFullYear();
        }
       
        this.reports = '';
        this.distance = ''; 
        this.loadSummary(this.stats_info.country, [from,to]);  
        this.getReportGral(this.stats_info.country, [from,to]);
        this.getReportExp(this.stats_info.country, [from,to]);  
    },
    cleanSelect(){
      this.stats_info.country = {};
      this.reloadStats();
    },
    cleanDatepicker(){
      this.stats_info.time[0] = null;
      this.stats_info.time[1] = null;
      this.reloadStats();
    },
    setCurrentTime(val){
      console.log(val)
      if(this.stats_info.time[0] !== null && this.stats_info.time[1] !== null ){
          this.reloadStats();
      }      
    },
    setCurrentCountry(val){
      this.reloadStats();
    }
  },
  computed:{
    heightStat: function(){        
      return (this.heightweb - 100) / 2 - 90
    },
    heightDiv: function(){
      return (this.heightweb - 35) / 2 - 37
    },
    heightStatArea: function(){
      return (this.heightweb * 0.35)
    }    
  },
  watch:{
    show_stats: function(val){
        // console.log('show_stats: '+val);
        this.vuedatepos = (val === false)?'top':'bottom';
    },   
    "$store.state.filters.user.perception": async function () {      
      if(!this.$store.state.markers.all){
          await this.loadData();
      }
      this.loadMarkers();
    },
    "$store.state.filters.flag": function () {
      this.loadMarkers();
    },  
  }
};
</script>

<style lang="sass">
.statsc-1
  z-index: 401
  position: relative
  width: calc(65vw)
  margin: 0.5rem auto 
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
.statsc-2
  z-index: 401
  position: absolute  
  left: calc(50% - (65vw/2))!important
  width: calc(65vw)
  margin-left: auto
  margin-right: auto
  align-content: bottom 
  padding-bottom: 2rem!important 
  .statsc-area    
    align-content: bottom
    .statsc-box-info
      background: #FFFFFF
      box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
      border-radius: 5px
      padding: 0.5rem 0.2rem 0.2rem 1rem
    .statsc-box
      background: #FFFFFF
      box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
      border-radius: 5px
      padding: 0.5rem 1rem 0.2rem    
    .statsc-title
      font-style: normal
      font-weight: 600
      font-size: 11px
      line-height: 12px
      color: #A0A09C
    .statsc-title-value
      font-style: bold
      font-weight: 600
      font-size: 16px
      line-height: 10px
      color: #A0A09C   
      padding-bottom: 0.6rem
    .statsc-title2
      margin-top:0.5rem      
    .statsc-box-bar, .statsc-box-circle
      margin-top: 1rem      
      background: #FFFFFF
      border-radius: 5px
      padding: 6px 2rem    
    .statc-overflow
      overflow-x: auto!important
  .v-select
    justify-content: center
    padding: 0 0 1rem 
    .vs__search
      font-size: calc(0.37vw + 11px)
      color: #A0A09C!important
      font-weight: 600
      font-size: 16px
      line-height: 10px
      font-family: 'Raleway'
    .vs__search, .vs__search:focus
      margin: 0!important
    .vs__dropdown-toggle
      background: rgba(255, 255, 255, 0.33)
      height: 20px
      border: none
      border-radius: 7px
    .vs__actions
      padding: 4px 10px 0px 3px
    .vs__selected
      font-size: calc(0.37vw + 7px)
      color: #A0A09C!important
      font-weight: bold
      font-family: 'Raleway'
      margin: 0!important
      padding: 0!important
    .vs__open-indicator
      fill: #A0A09C
    .vs__clear
      fill: #A0A09C
  .v-calendar .input-field.long 
    min-width: auto!important
  .v-calendar .input-field input
    border: none!important    
    margin-bottom: 1rem!important
    padding-left: 35px!important
    height: auto!important
    width: calc(15vw + 10px)
    font-size: calc(0.37vw + 7px)
    color: #A0A09C!important
    font-weight: bold
    font-family: 'Raleway'
  .v-calendar .input-field input::placeholder
    font-size: calc(0.37vw + 11px)!important 
    font-weight: 600
    font-size: 16px!important
    line-height: 10px!important 
  .v-calendar .input-field svg
    transform: translateY(-100%)!important
    color: #A0A09C!important
  .v-calendar .input-field .clearButton svg
    height: 10px!important  
.slide-fade-enter-active
  transition: all 0.8s ease-out
.slide-fade-leave-active 
  transition: all .8s cubic-bezier(1.0, 0.5, 0.8, 1.0)
.slide-fade-enter, .slide-fade-leave-to, .slide-fade-leave-active 
  transform: translateY(100px)
  opacity: 0



</style>