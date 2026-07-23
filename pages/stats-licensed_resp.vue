<template>
  <b-container id="stats" fluid>
    <div id="map">
      <b-modal id="modal-1" title="Pentagon Coordinates" hide-footer> 
        <p class="my-4">{{ coor }}</p>
      </b-modal>
      <div class="stats-1">
        <Title v-bind:title="'Statistics'" /> 
      </div>
      <div class="stats-2" :style="{'margin-top':`${heightStatArea}px`}">
            <b-row align-v="end" class="stats-area justify-content-center">
                    <b-col class="col-sm-12 col-md-7">
                      <b-row>
                        <b-col class="col-sm-12 col-md-6"><button class="btn-dash" @click="show_stats = !show_stats">Hide/Show Dashboard</button></b-col>
                        <b-col class="col-sm-12 col-md-6"></b-col>
                      </b-row>                      
                      <b-row>
                        <b-col class="col-sm-12 col-md-6">
                            <div id="location_box" class="stats-box-info" :style="{'height': `${heightboxinfo}px!important`}">
                              <h1 class="stats-title">Location</h1> 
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
                             <div id="set_period_box" class="stats-box-info">
                              <h1 class="stats-title">Set Period</h1>                               
                                <VueDatepickerUi 
                                  id="set_period"
                                  class="set_period"
                                  v-model="stats_info.time" 
                                  range
                                  lang="en"                 
                                  placeholder="Select dates"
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
                              <div id="stats-box-bar" class="stats-box-bar" :style="{'height': `${heightDiv}px!important`}">
                                <h1 class="stats-title stats-title2">Stats 1</h1>
                                <h1 class="stats-title">Collected Experiences / Reports by Year</h1>
                                <client-only>                               
                                    <apexcharts
                                    class="stats-chart stat-overflow"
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
                            <div class="stats-box" :style="{'height': `${heightboxinfo}px!important`}">
                              <h1 class="stats-title">Reports</h1>
                              <p class="stats-title-value" v-if="reports != null">{{ reports }}</p>                            
                            </div>
                        </b-col>
                        <b-col class="col-sm-12 col-md-6">     
                            <div class="stats-box" :style="{'height': `${heightboxinfo}px!important`}">
                              <h1 class="stats-title">Distance walked</h1> 
                              <p class="stats-title-value" v-if="distance != null">{{ distance }} Kms</p>                        
                            </div>
                        </b-col>
                      </b-row> 
                      <transition name="slide-fade">
                        <b-row v-if="show_stats">                        
                          <b-col class="col-12" >                          
                              <div id="stats-box-circle" class="stats-box-circle" :style="{'height': `${heightDiv}px!important`}">
                                  <h1 class="stats-title stats-title2">Stats 2</h1>
                                  <h1 class="stats-title">Perception Percentage</h1>
                                  <client-only>
                                    <apexcharts
                                      class="stats-chart-circle"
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
        // dataLabels: {
        //     enabled: true,            
        //     style: {              
        //       colors: ["#001968"]
        //     }
        // },  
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
      coor: null,      
      show_stats: true,
      stats_error: "Not stats found",      
      heightweb: document.documentElement.scrollHeight,
      heightboxinfo: '67',
      stats_info:{
        country:'',
        time:[null,null]
      },
      vuedatepos: 'bottom'
   };
    
  },
  async fetch() {},
  async mounted() {    
    this.heightboxinfo = document.getElementById('set_period_box').clientHeight; 
    this.user = this.$auth.$storage.getUniversal("user"); 
     
    await this.initMap();
    await this.setLocationData();
    if(this.user && this.user.countryCode ==='global' && this.$store.state.status.all.report &&
        (!this.stats_info.country && this.stats_info.time[0] === null && this.stats_info.time[1] === null)
    ){
            this.distance = this.$store.state.status.all.distance;
            this.reports = this.$store.state.status.all.report;             
    }
    else{
        this.loadSummary();
    }
    await this.getReportGral();
    this.getReportExp();  
     
        
  },
  methods: {
    async initMap(){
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
     // FeatureGroup is to store editable layers
     var drawnItems = new L.FeatureGroup();
     map.addLayer(drawnItems);
     var drawControl = new L.Control.Draw({
      position: 'topright',
      draw: {
        polygon: true,
        marker:false,
        circle:false,
        circlemarker:false,
        rectangle:false,
        polyline: false,
      },
         edit: {
            featureGroup: drawnItems
         }
     });
     map.addControl(drawControl);
    layer.addTo(map);

    map.on('draw:created',function(event){
      var layer = event.layer;
      var feature = layer.feature = layer.feature  || {};
      feature.type = feature.type || "Feature";
      var props = feature.propeties = feature.propeties || {};
      drawnItems.addLayer(layer);
      let drawn=layer["_latlngs"];
      
      alert(drawn);

      console.log(JSON.stringify(drawnItems.toGeoJSON()));
    })

    map.on('draw:edit',function(event){
      console.log(JSON.stringify(drawnItems.toGeoJSON()));
    })

    map.on('draw:delete',function(event){
      console.log(JSON.stringify(drawnItems.toGeoJSON()));
    })
      
    },

    async loadSummary(location={}, set_time=[null,null]) {
      var user = this.$auth.$storage.getUniversal("user");  
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      
      let request = req_1 + req_2;
        await this.$axios.get("status/?user="+user.id+request).then((response) => {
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


    async getReportGral(location={}, set_time=[null,null]) {      
      var user = this.$auth.$storage.getUniversal("user");
     
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      let request = req_1 + req_2;
      await this.$axios.get("/perception_report/?mode=y&opt=g&user="+user.id+request).then((response) => {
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
      var user = this.$auth.$storage.getUniversal("user");    
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      let request = req_1 + req_2;
      
      await this.$axios.get("/perception_report/?user="+user.id+request).then((response) => {
          this.seriesP.push(response.data['green'].pcount);
          this.seriesP.push(response.data['yellow'].pcount);
          this.seriesP.push(response.data['red'].pcount);
        
        this.$refs.reportsPieChart.updateSeries(this.seriesP, true);
        this.$refs.reportsPieChart.updateOptions(this.optionsP, false, true);
      });      
    },
    async setLocationData(){     
      var user = this.$auth.$storage.getUniversal("user");
       await this.$axios.get("/countries/?mode=cd&user="+user.id).then((response) => {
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
        var user = this.$auth.$storage.getUniversal("user");     
        if(user && user.countryCode === 'global' && this.$store.state.status.all.report && !this.stats_info.country && this.stats_info.time[0] === null && this.stats_info.time[1] === null ){
            
            this.distance = this.$store.state.status.all.distance;
            this.reports = this.$store.state.status.all.report;    
        }
        else{
            this.loadSummary(this.stats_info.country, [from,to]);
        }     
        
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
// .stats-1
//   z-index: 401
//   position: relative
//   width: calc(65vw)
//   margin: 0.5rem auto
// .stats-2
//   z-index: 401
//   position: absolute
//   bottom: 0!important
//   left: calc(50% - (65vw/2))!important
//   width: calc(65vw)
//   margin-left: auto
//   margin-right: auto
//   align-content: bottom 
//   padding-bottom: 2rem!important 
//   .stats-area    
//     align-content: bottom
//     .stats-box-info
//       background: #FFFFFF
//       box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
//       border-radius: 5px
//       padding: 0.5rem 0.2rem 0.2rem 1rem
//     .stats-box
//       background: #FFFFFF
//       box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
//       border-radius: 5px
//       padding: 0.5rem 1rem 0.2rem    
//     .stats-title
//       font-style: normal
//       font-weight: 600
//       font-size: 11px
//       line-height: 12px
//       color: #A0A09C
//     .stats-title-value
//       font-style: bold
//       font-weight: 600
//       font-size: 16px
//       line-height: 10px
//       color: #A0A09C   
//       padding-bottom: 0.6rem
//     .stats-title2
//       margin-top:0.5rem      
//     .stats-box-bar, .stats-box-circle
//       margin-top: 1rem      
//       background: #FFFFFF
//       border-radius: 5px
//       padding: 6px 2rem    
//     .stat-overflow
//       overflow-x: auto!important
//     .btn-dash
//       font-family: 'Raleway'
//       font-style: bold
//       font-weight: 800
//       font-size: 12px
//       line-height: 12px
//       color: #FFFFFF
//       background-color: #20CE88
//       padding: 0.5rem 1rem
//       border: none
//       box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
//       border-radius: 5px   
// .slide-fade-enter-active
//   transition: all 0.8s ease-out
// .slide-fade-leave-active 
//   transition: all .8s cubic-bezier(1.0, 0.5, 0.8, 1.0)
// .slide-fade-enter, .slide-fade-leave-to, .slide-fade-leave-active 
//   transform: translateY(100px)
//   opacity: 0
// .v-select
//   justify-content: center
//   padding: 0 0 1rem 
//   .vs__search
//     font-size: calc(0.37vw + 11px)
//     color: #A0A09C!important
//     font-weight: 600
//     font-size: 16px
//     line-height: 10px
//     font-family: 'Raleway'
//   .vs__search, .vs__search:focus
//     margin: 0!important
//   .vs__dropdown-toggle
//     background: rgba(255, 255, 255, 0.33)
//     height: 20px
//     border: none
//     border-radius: 7px
//   .vs__actions
//     padding: 4px 10px 0px 3px
//   .vs__selected
//     font-size: calc(0.37vw + 7px)
//     color: #A0A09C!important
//     font-weight: bold
//     font-family: 'Raleway'
//     margin: 0!important
//     padding: 0!important
//   .vs__open-indicator
//     fill: #A0A09C
//   .vs__clear
//     fill: #A0A09C
// .v-calendar .input-field.long 
//   min-width: auto!important
// .v-calendar .input-field input::placeholder
//   font-size: calc(0.37vw + 11px)!important 
//   font-weight: 600
//   font-size: 16px!important
//   line-height: 10px!important  
// .v-calendar .input-field input
//   border: none!important
//   margin-right: 1rem!important
//   margin-bottom: 1rem!important
//   padding-left: 35px!important
//   height: auto!important
//   width: calc(15vw)!important
//   font-size: calc(0.37vw + 7px)
//   color: #A0A09C!important
//   font-weight: bold
//   font-family: 'Raleway'
// .v-calendar .input-field svg
//   transform: translateY(-100%)!important
//   color: #A0A09C!important
// .v-calendar .input-field .clearButton svg
//   height: 10px!important 
</style>