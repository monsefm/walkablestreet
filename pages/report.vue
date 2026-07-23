<template>
  <b-container id="_report" fluid>
    <div id="map">
            <Loader v-if="$store.state.options.mounting" />     
      <div class="report">
        <Title v-bind:title="'Reports' + user_country" />       
          <b-breadcrumb v-if="$store.state.options.current===true">
                <b-breadcrumb-item @click='showAllReports' >Reports</b-breadcrumb-item>
                <b-breadcrumb-item v-if="$store.state.walk.current">Walk {{ $store.state.walk.current.name }} </b-breadcrumb-item>
          </b-breadcrumb>          
        
        
        <div class="report-area-white" v-if="$store.state.options.current===true && $store.state.walk.current">          
          <b-row class="pb-4 text-right">
            <b-col class="col-12" >              
              <a href="#"  @click='showAllReports'> <b-img src="@/assets/icons/cross-green.svg" height="11"/></a>
            </b-col>
          </b-row>    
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
              {{ (parseFloat($store.state.walk.current.distance)).toFixed(3) }} km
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
        <div class="report-area" v-if="$store.state.options.current===false">
          <Summary class="summary" v-bind:cols="4" />
          <List/>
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
import Loader from "@/components/Loader";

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
    Map,
    Loader
  },
  data() {
    return {
      mounting: true,
      user_country: (this.$store.state.login.profile === 'licensed' && this.$store.state.login.countryCode !== 'global')?' ('+this.$store.state.login.country+')':""         
    };
  },
 mounted() { 
    console.log("report.vue");
    
    this.$store.commit("options/setMounting", true); 
    this.$store.commit("options/setCurrent", false);
    this.$store.commit("walk/setAll", []);
    this.$store.commit("walk/setItem", null); 
    //this.$store.commit("walk/cleanData"); infoReport2
    this.loadReports();   
    this.initMap(); 
  
   
  },
  methods: { 
       
     showAllReports(){         
  
        this.$store.commit("options/setCurrent", false); 
        this.$store.commit("walk/logout");  
        this.$store.commit("walk/setItem", null);          
        // this.$store.commit("walk/cleanData");   infoReport2         
        this.loadReports(); 
        
        
        
    },   
    async loadReports() {
        
      this.$store.commit("options/setMounting", true); 
      let user = this.$auth.$storage.getUniversal("user");
      if (user != null) {
      
        await this.$axios
          .get("infoReport/?user="+user.id)
          .then((response) => {
            var items = response.data;          
            this.$store.commit("walk/setAll", response.data);
            this.$store.commit("walk/setItem", items);

           //infoReport2
           // this.$store.commit('walk/setAll', response.data.result)
            // this.$store.commit('walk/setItem', response.data.result)
            // this.$store.commit('walk/setCount', response.data.page.count)
            // this.$store.commit('walk/setNext', response.data.page.has_next)
            // this.$store.commit('walk/setPrev', response.data.page.has_previous)
            // this.$store.commit('walk/setCurrentPage', response.data.page.current)       
          })
          .catch(error =>{
            // this.$store.commit("walk/cleanData"); infoReport2
          })
        
        this.$store.commit("options/setMounting", false); 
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
    },
    async DownloadData(){
        // this.mounting = true;
        this.$store.commit("options/setMounting", true); 
        let user = this.$auth.$storage.getUniversal("user");
        if (user != null) {
          let config = {
            headers : {
              'Authorization': this.$auth.$storage._state["_token.local"]
            },
            responseType: 'blob'
          };        
              
          await this.$axios.get("csv_webreport/?user="+user.id,config)
          .then((response) => {              
             
            var d = new Date();
            const months = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
            let day = (d.getDate()<10)?'0'+String(d.getDate()):d.getDate();  
            let hour = (d.getHours()<10)?'0'+String(d.getHours()):d.getHours();
            let minute = (d.getMinutes()<10)?'0'+String(d.getMinutes()):d.getMinutes();
            let second = (d.getSeconds()<10)?'0'+String(d.getSeconds()):d.getSeconds();

            var date_now = d.getFullYear() + "-" + months[d.getMonth()]  + "-" + day+"_"+ hour + "-" + minute + "-" + second;            
            console.log(date_now)
            var a = document.createElement("a");
            document.body.appendChild(a);
            a.style = "display: none";
            const blob = new Blob([response.data], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
            const url = URL.createObjectURL(blob);
            a.href = url;
            a.download = "Reports-" + date_now + ".csv";
            a.click();
            window.URL.revokeObjectURL(url);            
            
          });

          // this.mounting = false;
          this.$store.commit("options/setMounting", false); 
          
        }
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
    overflow-y: scroll!important
    padding: 0.5rem 1rem 1rem   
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