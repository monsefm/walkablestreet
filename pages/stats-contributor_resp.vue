<template>
   <b-container id="stats" fluid>
    <div id="map">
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

export default {
  middleware: "auth",
  components: {
    Title,
    VueDatepickerUi 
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
    };
  },
  async fetch() {if(!this.$store.state.markers.all){ await this.loadData(); } },
  async mounted() {
    this.heightboxinfo = document.getElementById('set_period_box').clientHeight; 
    this.user = this.$auth.$storage.getUniversal("user");

    await this.initMap();  
    this.createCluster();
    await this.setLocationData();       
    this.loadSummary();       
    await this.getReportGral();
    this.getReportExp();       
   },
  methods: {
    async loadSummary(location={}, set_time=[null,null]) {      
      var user = this.$auth.$storage.getUniversal("user");
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      
      let request = req_1 + req_2;
      await this.$axios.get("status/?user=" + user.id + request).then((response) => {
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
  }
};
</script>

<style lang="sass">
// .statsc-1
//   z-index: 401
//   position: relative
//   width: calc(65vw)
//   margin: 0.5rem auto
// .statsc-2
//   z-index: 401
//   position: absolute  
//   left: calc(50% - (65vw/2))!important
//   width: calc(65vw)
//   margin-left: auto
//   margin-right: auto
//   align-content: bottom 
//   padding-bottom: 2rem!important 
//   .statsc-area    
//     align-content: bottom
//     .statsc-box-info
//       background: #FFFFFF
//       box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
//       border-radius: 5px
//       padding: 0.5rem 0.2rem 0.2rem 1rem
//     .statsc-box
//       background: #FFFFFF
//       box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
//       border-radius: 5px
//       padding: 0.5rem 1rem 0.2rem    
//     .statsc-title
//       font-style: normal
//       font-weight: 600
//       font-size: 11px
//       line-height: 12px
//       color: #A0A09C
//     .statsc-title-value
//       font-style: bold
//       font-weight: 600
//       font-size: 16px
//       line-height: 10px
//       color: #A0A09C   
//       padding-bottom: 0.6rem
//     .statsc-title2
//       margin-top:0.5rem      
//     .statsc-box-bar, .statsc-box-circle
//       margin-top: 1rem      
//       background: #FFFFFF
//       border-radius: 5px
//       padding: 6px 2rem    
//     .statc-overflow
//       overflow-x: auto!important
//   .v-select
//     justify-content: center
//     padding: 0 0 1rem 
//     .vs__search
//       font-size: calc(0.37vw + 11px)
//       color: #A0A09C!important
//       font-weight: 600
//       font-size: 16px
//       line-height: 10px
//       font-family: 'Raleway'
//     .vs__search, .vs__search:focus
//       margin: 0!important
//     .vs__dropdown-toggle
//       background: rgba(255, 255, 255, 0.33)
//       height: 20px
//       border: none
//       border-radius: 7px
//     .vs__actions
//       padding: 4px 10px 0px 3px
//     .vs__selected
//       font-size: calc(0.37vw + 7px)
//       color: #A0A09C!important
//       font-weight: bold
//       font-family: 'Raleway'
//       margin: 0!important
//       padding: 0!important
//     .vs__open-indicator
//       fill: #A0A09C
//     .vs__clear
//       fill: #A0A09C
//   .v-calendar .input-field.long 
//     min-width: auto!important
//   .v-calendar .input-field input
//     border: none!important    
//     margin-bottom: 1rem!important
//     padding-left: 35px!important
//     height: auto!important
//     width: calc(15vw + 10px)
//     font-size: calc(0.37vw + 7px)
//     color: #A0A09C!important
//     font-weight: bold
//     font-family: 'Raleway'
//   .v-calendar .input-field input::placeholder
//     font-size: calc(0.37vw + 11px)!important 
//     font-weight: 600
//     font-size: 16px!important
//     line-height: 10px!important 
//   .v-calendar .input-field svg
//     transform: translateY(-100%)!important
//     color: #A0A09C!important
//   .v-calendar .input-field .clearButton svg
//     height: 10px!important
//   .slide-fade-enter-active
//   transition: all 0.8s ease-out
// .slide-fade-leave-active 
//   transition: all .8s cubic-bezier(1.0, 0.5, 0.8, 1.0)
// .slide-fade-enter, .slide-fade-leave-to, .slide-fade-leave-active 
//   transform: translateY(100px)
//   opacity: 0
</style>