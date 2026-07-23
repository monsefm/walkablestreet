<template>
  <b-container id="home" class="home" fluid>
    <Header style="padding: 0.5rem 0rem 0.5rem 1rem!important;"  />
    <div id="map"> 
        <Loader v-if="$store.state.options.mounting" />  
      <div 
        v-if="$store.state.user.helper && show" 
        class="home-help"
        > 
        <h1 class="home-help-title"> Welcome to WalkableStreet! </h1>
        <b-img class="home-help-img" src="@/assets/images/account.svg" />
        <p class="home-help-text"> Welcome to WalkableStreet. Web where you can explore and manage your data. You can also change your user settings. Enjoy!</p>
        <p v-if="user && user.profile === 'contributor'" class="home-help-text">Like contributor user you can watch the last 3500 points in the map.</p>
        <p v-if="user && user.profile === 'licensed' && user.countryCode === 'global'" class="home-help-text">Like licensed global user you can watch the last 4000 points in the map.</p>
        <p v-else class="home-help-text">Like licensed country user you can watch the points from your country, in the map.</p>
        <b-button @click="$store.commit('user/setHelp', false)"> Continue </b-button>
      </div>
    </div>
  </b-container>
</template>

<script>
import Header from "~/components/Header.vue";
import scene_url from "../assets/map/scene.yaml";
import Loader from "@/components/Loader";


export default {
   components: {Header, Loader},
  
  async fetch() {
    // await this.loadData();
    // this.loadMarkers();
  },
  data() {
    return {      
      mounting: true,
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
      user: null
    };
  },
  components: {
  },
  mounted() {
    this.$store.commit("options/setMounting", true); 
    this.user = this.$auth.$storage.getUniversal("user");      
    this.initMap();
    this.createCluster(); 
    setInterval(() => { this.checkPointStatus(); }, 300000) // 5 min

      
  },
  methods: {
    initMap() {  
      var user = this.$auth.$storage.getUniversal("user");      
      if (this.$auth.loggedIn !== null) {
        let header = {
          headers : {
            'Authorization': this.$auth.$storage._state["_token.local"]
          }
        };
        this.$axios.get("lastpoint/?user=" + user.id, header).then((response) => {
          var lastPoint = response.data;
          var latitude = lastPoint.latitude;
          var longitude = lastPoint.longitude;
          console.log(lastPoint)
          if(!lastPoint.latitude && lastPoint.latitude !== undefined && !lastPoint.longitude && lastPoint.longitude !== undifined){
            latitude = 18.642797;
            longitude = -20.194866;
          }
          this.map.panTo(new L.LatLng(latitude, longitude));
           L.control.zoom({ position: "topright" }).addTo(this.map);
        });
      }
      
      const layer = Tangram.leafletLayer({
        scene: scene_url,
        attribution:
          '<a href="https://nextzen.org" target="_blank">Nextzen</a> | <a href="https://tangrams.readthedocs.io/en/master/" target="_blank">Tangram</a>  | <a href="https://www.openstreetmap.org/copyright" target="_blank"> OSM contributors</a> ',
        maxZoom: 20,
      });

      this.map = L.map("map", {zoomControl: false }).setView(
         [18.642797, -20.194866],
        3
      );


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
      this.markers = L.markerClusterGroup({
        iconCreateFunction: function (cluster) {
          var markersCount = cluster.getChildCount();

          // Define los colores según la cantidad de marcadores
          var clusterColor =
            markersCount < 10
              ? "red"
              : markersCount < 100
              ? "orange"
              : "green";

          // Personaliza el ícono del clúster con el color y el número de marcadores
          return L.divIcon({
            html:
              '<div class="custom-cluster-icon ' +
              clusterColor +
              '">' +
              markersCount +
              "</div>",
            className: "custom-cluster-icon-wrapper",
            iconSize: [40, 40],
          });
        },
        showCoverageOnHover: false,
        spiderfyOnMaxZoom: true,
        disableClusteringAtZoom: 15,
        maxClusterRadius: 50,
        removeOutsideVisibleBounds: true,
      });
    },
    async loadData_old() {
          
      if (this.$store.state.filters.user.perception.length == 3) {
        await this.$store.dispatch("markers/getAll", );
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
            
            //Original
            // let icons = this.$store.state.markers.all[i].icon_data.filter(item => this.$store.state.filters.user.icons[
            //     this.$store.state.markers.all[i].perception
            //   ].includes(item.id))
            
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
      this.mounting = false;
      this.$store.commit("options/setMounting", false); 
      
      this.show = true;
    },
   async checkPointStatus(){

        console.log('checkPointStatus');
        var user = this.$auth.$storage.getUniversal("user"); 
        var point_status = this.$store.state.login.point_status

        if(point_status !== null){
            var checklist = '&check=' + point_status.data_cant + '&check=' + point_status.data_firstID + '&check=' + point_status.data_lastID +'&check=' + point_status.dv_cant + '&check=' + point_status.dv_first + '&check=' + point_status.dv_firstID + '&check=' + point_status.dv_last + '&check=' + point_status.dv_lastID;

            if(user.id && checklist.length){            
                await this.$axios.get("point_check/?user="+user.id + checklist).then((response) => {                    
                        if(response.data.status === 'error'){ // change points
                            this.$store.commit("login/putPointStatusAux", null);
                            this.$store.commit("login/putPointStatusAux", response.data.point_status);
                            this.$store.commit("login/putAlert", true);
                      
                        }
                        else{
                            this.$store.commit("login/putAlert", false);
                        }
                }); 
            }
        }
    }
  },
  watch: {
    "$store.state.filters.user.perception": async function () {
       if(!this.$store.state.markers.all){
          await this.loadData();
       }
      this.loadMarkers();
    },
    "$store.state.filters.flag": function () {
      this.loadMarkers();
    },
  },
};
</script>

<style lang="sass">

.custom-cluster-icon 
  border-radius: 80%
  color: white
  text-align: center
  line-height: 40px
  font-weight: bold

.custom-cluster-icon.green
  background-color: rgba(137, 18, 177, 1)

.custom-cluster-icon.orange
  background-color: rgba(177,	63,	215, 0.6)

.custom-cluster-icon.red
  background-color: rgba(177,	63,	215, 0.4)

.home
  // height: calc(100vh)
  background: #001968
.tooltip-box
  width: 100%
  display: flex
.tooltip-title
  font-weight: bold
  font-size: 18px
  margin: 10px 20px !important
  color: #001968
.tooltip-datetime
  font-size: 14px!important
  color: #001968!important
.comment-box
  padding: 0 10px
.comment-title
  font-weight: 500
  font-size: 16px
  color: #001968
  margin: 10px 0
.comment-text
  font-size: 12px
  color: #686866
  margin: 10px 0 18px !important
.home-help
  z-index: 2000
  position: fixed
  top: calc(7vh + 70px)
  left: 50%
  transform: translateX(-50%)  
  max-width: 550px
  min-width: 300px
  border-radius: 25px
  background: white
  text-align: center
  padding: 2% 3%
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1)
  .home-help-title
    font-weight: 600
    font-size: calc(1.5vw + 5px)
    text-align: center
    color: #001968
    margin: 1rem 0   
  .home-help-img
    height: auto    
    width: 100%
    max-width: 250px
    margin: 1rem auto
    display: block
  .home-help-text
    font-weight: 500
    font-size: calc(0.222vw + 10px)
    color: #9D9D9D
    margin: 1.5rem 1rem 0rem 1rem
    text-align: justify
  .btn-secondary
    min-width: 180px
    width: 39%
    background-color: transparent
    border: 3px solid #20CE88
    border-radius: 24px
    font-weight: bold
    color: #20CE88
    font-size: calc(0.222vw + 16px)
    margin: 1rem 0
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
  // .overlay-loader
  //   position: fixed
  //   background-color: rgba(0,0,0,0.8)
  //   height: 85%
  //   width: 60%
  //   z-index: 9999
  //   border-radius: 20px
  // .loader-img 
  //   display: block
  //   position: absolute
  //   left: calc(50% - 25px)
  //   top: calc(50% - 25px)
  // .walky-loader
  //   width: 50px
  //   height: 50px
  // .loader
  //   display: block
  //   position: relative
  //   left: calc(50% - 60px)
  //   top: calc(50% - 60px)
  //   width: 120px
  //   height: 120px
  //   -webkit-border-radius: 50%
  //   -moz-border-radius: 50%
  //   border-radius: 50%
  //   border: 15px solid transparent
  //   border-top-color: #001968
  //   animation: .75s linear infinite spinner-border
  //   z-index: 1001
  // .loader-message 
  //   display: block
  //   position: relative
  //   left: calc(50% - 110px)
  //   top: calc(50% + 10px)
  //   z-index: 1002 
</style>