<template>
  <b-container id="map" class="map" fluid>
    <div id="map">
      <Loader v-if="mounting" />     
    </div>
  </b-container>
</template>

<script>
import scene_url from "../assets/map/scene.yaml";
import Loader from "@/components/Loader";
export default {
  components: {Loader},
  async fetch() {
    await this.loadData();
    this.loadMarkers();
  },

  data() {
    return {
      mounting: true,
      map: null,
      markers: null,
      fullPage: true,
    };
  },
  components: {
  },
  mounted() {
    this.initMap();
    this.createCluster();
  },
  methods: {
    initMap() {      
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

      L.control.zoom({ position: "topright" }).addTo(this.map);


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
              : markersCount < 20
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
    async loadData() {
        await this.$store.dispatch("markers/getAllPublic");
    },
    loadMarkers() {
      if (this.markers !== null) {
        this.markers.clearLayers();
      }
      if (this.$store.state.markers.all != null) {
        for (var i = 0; i < this.$store.state.markers.all.length; i++) {
            // console.log(this.$store.state.markers.all[i]);
            // let icons = this.$store.state.markers.all[i].icon_data.filter(item => this.$store.state.filters.user.icons[
            //     this.$store.state.markers.all[i].perception
            //   ])
            // if(icons.length > 0) {
              var marker = L.marker(
                [
                  this.$store.state.markers.all[i].latitude,
                  this.$store.state.markers.all[i].longitude,
                ],
                {
                  icon: L.icon({
                    iconUrl: require("~/assets/icons/violet_light.svg"),
                    iconSize: [25, 25],
                    popupAnchor: [0, -10],
                  }),
                }
              );
              marker.addTo(this.markers);
            // }
        }
      }
      this.markers.addTo(this.map);
      this.mounting = false;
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
  background-color: rgba(137, 18, 177, 0.7)

.custom-cluster-icon.orange
  background-color: rgba(137, 18, 177, 0.7)

.custom-cluster-icon.red
  background-color: rgba(137, 18, 177, 0.7)
  
.home
  height: calc(100vh)
  background: #001968
.tooltip-box
  width: 100%
  display: flex
.tooltip-title
  font-weight: bold
  font-size: 18px
  margin: 10px 20px !important
  color: #001968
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
[role="button"]
  cursor: grab!important
</style>