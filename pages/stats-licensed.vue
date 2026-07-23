<template>
  <b-container id="stats" fluid>
    <div id="map">
      <Loader v-if="mounting" /> 
      <b-modal id="modal-1" title="Pentagon Coordinates" hide-footer> 
        <p class="my-4">{{ coor }}</p>
      </b-modal>

      <div class="stats-1">
        <Title v-bind:title="'Statistics'+ user_country" /> 
      </div>
      <div class="stats-2" :style="{'margin-top':`${heightStatArea}px`}">
            <b-row align-v="end" class="stats-area justify-content-center">
                    <b-col class="col-sm-12 col-md-7">
                      <b-row>
                        <b-col class="col-sm-12 col-md-6"><b-button id="btn_hide_show" class="btn-dash" :pressed.sync="show_stats" >Hide/Show Dashboard</b-button></b-col>
                        <b-col class="col-sm-12 col-md-6"><b-button id="btn_show" class="btn-dash btn-hide" @click="showDash">Show</b-button><b-button id="btn_hide" class="btn-dash btn-hide" @click="hideDash">Hide</b-button></b-col>
                      </b-row>                      
                      <b-row>
                        <b-col class="col-sm-12 col-md-6">
                            <div id="location_box" class="stats-box-info" :style="{'height': `${heightboxinfo}px!important`}">
                              <h1 class="stats-title">Location</h1> 
                              <v-select
                              v-if="$store.state.countries.alldata != null && user && user.countryCode === 'global'"
                              v-model="stats_info.country"
                              label="name"
                              :options="$store.state.countries.alldata"
                              @input="setCurrentCountry"
                              placeholder="Select country"  
                              /> 
                              <p class="stats-title-value" v-else>Not available</p>                                                      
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
                        <b-col class="col-sm-12 col-md-6 text-right"><b-button id="btn_reload" data-var0='' data-var1='' class="btn-dash btn-hide"  @click="reloadStats('p')">Reload Stats of Polygon</b-button></b-col>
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
      <!-- ErrorModal --> 
          <b-modal
              id="errorModal"
              class="modal fade"                 
              hide-footer
              hide-header
              no-close-on-esc
              no-close-on-backdrop
              ref="ref_errorModal" 
              >
              <b-container class="modal-content-elements">  
                      <b-row class="error-box justify-content-center text-center">  
                        <b-col class="col-12 justify-content-center">
                          <b-img class="error-icon" src="@/assets/icons/error.svg" />
                        </b-col>
                        <b-col>
                            <p class="error_message">{{error_message}}</p>
                            <b-button class="button" @click="closeModal" style="border: 3px solid #20CE88; color: #20CE88;">
                              Continue
                            </b-button>
                        </b-col>         
                      </b-row>                                     
              </b-container>
          </b-modal>       
    </div>
  </b-container>
</template>

<script>
import Title from "@/components/Title";
import scene_url from "../assets/map/scene.yaml";
import 'vue-datepicker-ui/lib/vuedatepickerui.css';
import VueDatepickerUi from 'vue-datepicker-ui';
import Loader from "@/components/Loader";
import Error from "@/components/ErrorMessage"

export default {
  middleware: "auth",
  components: {
    Title,
    VueDatepickerUi,
    Loader,
    Error 
  },
  data() {
    return { 
      map: null,
      markers: null,
      fullPage: true,
      filters: {
        city: null,
        perception: ["green", "yellow", "problem"],
        gender: ["man", "woman", "other"],
        ability: ["able", "impaired", "assisted"],
        age: ["child", "teenager", "adult", "elderly"],
        decision: ["necessity", "choice"],
        purpose: ["transport", "leisure"],
        familiarity: ["local", "visitor"],
        icons: {
          green: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
          yellow: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
          red: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
        },
      },  
      show: false,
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
      coor: null,      
      show_stats: true,
      stats_error: "Not stats found",      
      heightweb: document.documentElement.scrollHeight,
      heightboxinfo: '67',
      stats_info:{
        country:'',
        time:[null,null]
      },
      vuedatepos: 'bottom',
      mounting: true,     
      show_error: false,
      error_message:'', 
      user_country: (this.$store.state.login.profile === 'licensed' && this.$store.state.login.countryCode !== 'global')?' ('+this.$store.state.login.country+')':"",
      valResponse: {'data': {'status': ''}}   

      
   };
    
  },
  async fetch() {
    if(!this.$store.state.markers.all){ await this.loadData(); }
  },
  async mounted() {    
    this.heightboxinfo = document.getElementById('set_period_box').clientHeight; 
    this.user = this.$auth.$storage.getUniversal("user");   
   

    await this.initMap();
    this.createCluster();
    this.loadMarkers();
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
    await this.getReportExp();  
    this.mounting = false;       
  },
  methods: {    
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
       // FeatureGroup is to store editable layers
        /*var drawnItems = new L.FeatureGroup();
        this.map.addLayer(drawnItems);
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
        this.map.addControl(drawControl);
        layer.addTo(this.map);         
 
               
        var self = this;
        this.map.on('draw:created',function(event){  

          //MATY VERSION
          var layer = event.layer;
          var feature = layer.feature = layer.feature  || {};
          feature.type = feature.type || "Feature";
          var props = feature.propeties = feature.propeties || {};
          drawnItems.addLayer(layer);
          let drawn=layer["_latlngs"];

          console.log('draw - created')        
          // alert(drawn);   

          var polygon_coor = drawnItems.toGeoJSON()
          var coor_list = '';
          var markersInPolygon = '';
          polygon_coor.features[0].geometry.coordinates[0].forEach(coor => {          
              coor_list = coor_list + "coor=" + coor[0] + ',' + coor[1] + '&'                   
          });         
          document.getElementById('btn_reload').dataset.var0 = coor_list.substring(0,coor_list.length - 1) 
          
          var polygonLayer = L.geoJSON(polygon_coor);
          // Array para almacenar los marcadores dentro del polígono
          markersInPolygon = '';

          // Iterar sobre todos los marcadores
          self.markers.eachLayer(function(currentMarker) {           
            var markerLatLng = currentMarker.getLatLng();

            // Verificar si el marcador está dentro del polígono dibujado
            var isInside = polygonLayer.getBounds().contains(markerLatLng);
            
            if (isInside) {
              //coor_list = coor_list + "coor=" + coor[0] + ',' + coor[1] + '&'          
              markersInPolygon = markersInPolygon + "id_marker=" + (currentMarker.options.dataID) + '&';
            }
          });
          document.getElementById('btn_reload').dataset.var1 = markersInPolygon.substring(0,markersInPolygon.length - 1)       
          document.getElementById('btn_reload').click(); 
                   
        })
             
        this.map.on('draw:edited',function(event){
          // console.log('draw - edit')
          // console.log(JSON.stringify(drawnItems.toGeoJSON()));
        })

        this.map.on('draw:deleted',function(event){
          // console.log('draw - delete')
          document.getElementById('btn_reload').dataset.var0 = '';
          document.getElementById('btn_reload').dataset.var1 = '';
          

          // show stats and reload stats
          document.getElementById('btn_show').click();         
          document.getElementById('btn_reload').click(); 
          // console.log(JSON.stringify(drawnItems.toGeoJSON()));                      
         
        })
        */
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
    
    async loadData_old() {     
          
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
    async loadData() {
       let user = this.$auth.$storage.getUniversal("user");
      if (this.$store.state.filters.user.perception.length == 3) {
        await this.$store.dispatch("markers/getAllNew", user.id);
      } else {
        if (this.$store.state.filters.user.perception.length == 1) {
          await this.$axios
            .get(
              "datasetNew/?user_profile=" + user.id +"&color=" + this.$store.state.filters.user.perception[0]
            )
            .then((response) => {
              this.$store.commit("markers/setAll", response.data);
            });
        }
        if (this.$store.state.filters.user.perception.length == 2) {
          await this.$axios
            .get(
              "datasetNew/?user_profile=" + user.id + 
              "&color=" + this.$store.state.filters.user.perception[0] +
              "&color=" + this.$store.state.filters.user.perception[1]
            )
            .then((response) => {
              this.$store.commit("markers/setAll", response.data);
            });
        }
      }
    },
    loadMarkers() {
      // console.log('loadMarkers');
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
                  icon: perception[this.$store.state.markers.all[i].perception].icon,
                  dataID: this.$store.state.markers.all[i].id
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
                  "<p class='comment-text'>Latitude: " + this.$store.state.markers.all[i].latitude + "</p>" +      
                  "<p class='comment-text'>Longitud: " + this.$store.state.markers.all[i].longitude + "</p>" +  
                "</div>"
              );
              marker.addTo(this.markers);
            }
          }         
        }
      }
      this.markers.addTo(this.map);      
   
    }, 
    async loadSummary(location={}, set_time=[null,null], coor="", id_makers="") {
      // console.log('loadSummary')
      this.distance = 0;
      this.reports = 0;
      var user = this.$auth.$storage.getUniversal("user");  
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      let req_3 = (coor.length > 0)?'&'+coor:'';
      let req_4 = (id_makers.length > 0)?'&'+id_makers:'';
      let request = req_1 + req_2 + req_3 + req_4; 
      await this.$axios.get("statusSR/?user="+user.id+request).then((response) => {
          // console.log(response.data)
          let keys = Object.keys(response.data) 
          if(user.countryCode === 'global' || (user.countryCode !== 'global' && keys.indexOf('status') === -1)){
              this.distance = response.data.distance_total;
              this.reports = response.data.cant_points_total;  
          }
          else{
              //Error licensed country
              this.distance = 0;
              this.reports = 0;
          }
                
        });
    
    },


    async getReportGral(location={}, set_time=[null,null], coor="", id_makers="") {  
      // console.log('getReportGral')    
      this.optionsB.xaxis.categories = [];
      this.seriesB = [{'data':[]}];
      var user = this.$auth.$storage.getUniversal("user");
           
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      let req_3 = (coor.length > 0)?'&'+coor:'';
      let req_4 = (id_makers.length > 0)?'&'+id_makers:'';
      let request = req_1 + req_2 + req_3 + req_4; 
 
      await this.$axios.get("/perception_report/?mode=y&opt=g&user="+user.id+request).then((response) => {
        //  console.log(response.data)      
        let keys = Object.keys(response.data)
        if(user.countryCode === 'global' || (user.countryCode !== 'global' && keys.indexOf('status') === -1)){
            let categories = [];
            let seriesB = [{'data':[]}]

            response.data.forEach(item => {          
              categories.push(item.year);
              seriesB[0].data.push(item.report['all'].pcount)          
            });

            this.optionsB.xaxis.categories = categories;
            this.seriesB = seriesB;  
        }
        else{
          //Error licensed country
            this.optionsB.xaxis.categories = [];
            this.seriesB = [{'data':[]}];
        }
         this.$refs.reportsBarChart.updateSeries(this.seriesB, true);
         this.$refs.reportsBarChart.updateOptions(this.optionsB, true, true);  
       
      });
    },
    async getReportExp(location={}, set_time=[null,null], coor="", id_makers="") { 
      // console.log('getReportExp')     
      this.seriesP = []; 
      var user = this.$auth.$storage.getUniversal("user");    
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      let req_3 = (coor.length > 0)?'&'+coor:'';
      let req_4 = (id_makers.length > 0)?'&'+id_makers:'';
      let request = req_1 + req_2 + req_3 + req_4; 
      
      await this.$axios.get("/perception_report/?user="+user.id+request).then((response) => {
        // console.log(response.data)        
        let keys = Object.keys(response.data) 
        if(user.countryCode === 'global' || (user.countryCode !== 'global' && keys.indexOf('status') === -1)){
              this.seriesP.push(response.data['green'].pcount);
              this.seriesP.push(response.data['yellow'].pcount);
              this.seriesP.push(response.data['red'].pcount);
        }
        // else{
        //     this.mounting = false;
        //     // console.log('show Modal')
        //     this.error_message = response.data.message;
        //     if(this.mounting === false){ this.showModal();}   
        // }    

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
    async reloadStats(mode=''){
      console.log("reloadStats")  
      this.mounting = true;
      this.error_message = '';         
      var coor_list = document.getElementById('btn_reload').dataset.var0;
      var id_markers = document.getElementById('btn_reload').dataset.var1;

      // console.log(id_markers);
               
      if(mode === 'p' && coor_list){  
         this.first = 1;      
         if(this.stats_info.country && Object.entries(this.stats_info.country).length > 0){ document.getElementsByClassName('vs__clear')[0].click();  /*this.stats_info.country = {};*/  };         
                 
         this.show_stats = true;  
      }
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
                
        //COMENTADO PQ USUARIO LICENSED CON PAIS SOLO MUESTRA LOS PUNTOS DEL PAIS, YA NO HAY NECESIDAD DE VALIDAR LIMITES (FEBRERO 2024)
        // let validateResp = {'status':''}        
        // if(mode === 'p' && coor_list){           
        //   validateResp = await this.validatePointPolygon([from,to], coor_list, id_markers);
        // }

        // if(validateResp.status === 'error'){
        //     this.error_message = validateResp.message;
        //     this.mounting = false;
        //     this.showModal();
        // }
        // else{        
          this.loadSummary(this.stats_info.country, [from,to], coor_list, id_markers);  
          await this.getReportGral(this.stats_info.country, [from,to], coor_list, id_markers);
          await this.getReportExp(this.stats_info.country, [from,to], coor_list, id_markers);        
          this.mounting = false;
        // }
    }, 
    cleanDatepicker(){
      this.stats_info.time[0] = null;
      this.stats_info.time[1] = null;      
      this.reloadStats();
     
    },
    setCurrentTime(val){    
      if(this.stats_info.time[0] !== null && this.stats_info.time[1] !== null ){          
          this.reloadStats();
      }      
    },
    setCurrentCountry(val){      
      this.reloadStats();      
    },
    showModal(){
        this.show_error = true;
        this.show_stats = true;  
        this.$bvModal.show("errorModal");        
    },
    closeModal(){  
        this.show_stats = true;              
        this.$refs['ref_errorModal'].hide();
        this.$bvModal.hide("errorModal")              
    },
    showDash(){
      this.show_stats = true;
    },
    hideDash(){
      this.show_stats = false;
    },
    async validatePointPolygon(set_time=[null,null], coor="", id_makers=""){      
      var user = this.$auth.$storage.getUniversal("user"); 
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      let req_3 = (coor.length > 0)?'&'+coor:'';
      let req_4 = (id_makers.length > 0)?'&'+id_makers:'';
      let request = req_2 + req_3 + req_4;      
      const response = await this.$axios.get("/pointPolygon/?user="+user.id+request)
      return response.data;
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
.stats-1
  z-index: 401
  position: relative
  width: calc(65vw)
  margin: 0.5rem auto
.stats-2
  z-index: 401
  position: absolute
  bottom: 0!important
  left: calc(50% - (65vw/2))!important
  width: calc(65vw)
  margin-left: auto
  margin-right: auto
  align-content: bottom 
  padding-bottom: 2rem!important 
  .btn-hide
    display: none
  .stats-area    
    align-content: bottom
    .stats-box-info
      background: #FFFFFF
      box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
      border-radius: 5px
      padding: 0.5rem 0.2rem 0.2rem 1rem
    .stats-box
      background: #FFFFFF
      box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
      border-radius: 5px
      padding: 0.5rem 1rem 0.2rem    
    .stats-title
      font-style: normal
      font-weight: 600
      font-size: 11px
      line-height: 12px
      color: #A0A09C
    .stats-title-value
      font-style: bold
      font-weight: 600
      font-size: 16px
      line-height: 10px
      color: #A0A09C   
      padding-bottom: 0.6rem
    .stats-title2
      margin-top:0.5rem      
    .stats-box-bar, .stats-box-circle
      margin-top: 1rem      
      background: #FFFFFF
      border-radius: 5px
      padding: 6px 2rem    
    .stat-overflow
      overflow-x: auto!important
    .btn-dash
      font-family: 'Raleway'
      font-style: bold
      font-weight: 800
      font-size: 12px
      line-height: 12px
      color: #FFFFFF
      background-color: #20CE88
      padding: 0.5rem 1rem
      border: none
      box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
      border-radius: 5px  
    .btn-secondary:not(:disabled):not(.disabled):active, .btn-secondary:not(:disabled):not(.disabled).active, .show > .btn-secondary.dropdown-toggle
      color: #fff
      background-color:  #20CE88
      border-color:  #20CE88
.slide-fade-enter-active
  transition: all 0.8s ease-out
.slide-fade-leave-active 
  transition: all .8s cubic-bezier(1.0, 0.5, 0.8, 1.0)
.slide-fade-enter, .slide-fade-leave-to, .slide-fade-leave-active 
  transform: translateY(100px)
  opacity: 0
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
.v-calendar .input-field input::placeholder
  font-size: calc(0.37vw + 11px)!important 
  font-weight: 600
  font-size: 16px!important
  line-height: 10px!important  
.v-calendar .input-field input
  border: none!important
  margin-right: 1rem!important
  margin-bottom: 1rem!important
  padding-left: 35px!important
  height: auto!important
  width: calc(15vw)!important
  font-size: calc(0.37vw + 7px)
  color: #A0A09C!important
  font-weight: bold
  font-family: 'Raleway'
.v-calendar .input-field svg
  transform: translateY(-100%)!important
  color: #A0A09C!important
.v-calendar .input-field .clearButton svg
  height: 10px!important  
.error-box
  display: block
  background: #FFFFFF  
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
#errorModal___BV_modal_content_
  box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)!important
  border-radius: 20px!important 
  padding: 30px 15px
  margin:  5rem auto!important
  align-content: center   
  width: 21vw!important   

  
</style>