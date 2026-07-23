<template>
  <b-container id="walk" fluid>
    <div id="map">  
      <div class="walk-title" style="height: 5vh">
        <Title v-bind:title="'Walk ' + $store.state.walk.current.name" />
        <b-breadcrumb>
          <b-breadcrumb-item href="/report">Reports</b-breadcrumb-item>
          <b-breadcrumb-item :href="'/report#'+$store.state.walk.current.name"> Report {{ $store.state.walk.current.name }}</b-breadcrumb-item>
          <b-breadcrumb-item active> Walk {{ $store.state.walk.current.name }}</b-breadcrumb-item>
        </b-breadcrumb>
      </div>
    </div>
    <b-modal id="modal" class="modal" hide-footer hide-header centered>
        <b-img src="@/assets/icons/delete.svg" style="margin: 1rem 40%; width: 20%"/>
        <h1 style="text-align: center; font-size: 32px; margin: 1rem 0"> Are you sure? </h1>
        <p style="text-align: center; font-size: 14px; color: #696969"> You are about to delete a report</p>
        <div style="text-align: center; margin: 1rem 0">
          <b-button style="width: 25%; margin-right: 1rem; background-color: #c1c1c1; border-color: #c1c1c1" @click="$bvModal.hide('modal')">Cancel</b-button>
          <b-button style="width: 25%; background-color: #EB5757; border-color: #EB5757" @click="deleteReport();">Delete</b-button>
        </div>
      </b-modal>
  </b-container>
</template>

<script>
import scene_url from "../assets/map/scene.yaml";

export default {
  middleware: "auth",
  async fetch() {
    this.loadMarkers();
  },
  data() {
    return {
      map: null,
      markers: {},
      currentMarker: null,
    };
  },
  mounted() {
    if (this.$store.state.walk.current == undefined)
      this.$router.push('/report#' + this.$route.hash.substr(1));
    this.initMap();
    this.loadMarkers();
  },
  methods: {
    initMap() {
      var latitude = this.$store.state.walk.current.latitude_start;
      var longitude = this.$store.state.walk.current.longitude_start;

      const layer = Tangram.leafletLayer({
        scene: scene_url,
        attribution:
          '<a href="https://nextzen.org" target="_blank">Nextzen</a> | <a href="https://tangrams.readthedocs.io/en/master/" target="_blank">Tangram</a>  | <a href="https://www.openstreetmap.org/copyright" target="_blank"> OSM contributors</a> ',
        maxZoom: 20,
      });

      this.map = L.map("map", { zoomControl: false }).setView(
        [latitude, longitude],
        16
      );

      layer.addTo(this.map);

      L.control
        .zoom({
          position: "topright",
        })
        .addTo(this.map);
    },
    async deleteReport() {
      await this.$axios.delete('data/'+this.currentMarker.data.id + '/')
      this.map.removeLayer(this.currentMarker.point)
      this.$bvModal.hide('modal')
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

      if (this.$store.state.walk.current != null) {
        this.$store.state.walk.current.dataset.forEach(data => {
          if (data.perception != undefined) {
            var marker = L.marker(
              [
                data.latitude,
                data.longitude,
              ],
              {
                icon: perception[data.perception].icon,
              }
            ).addTo(this.map);
            let counter = data.icon_data.length > 1 ? "+" + (data.icon_data.length - 1) + " icons" : "";
            marker.bindPopup(
              "<div class='tooltip-box'>" +
                "<img src='" + data.icon_data[0].image + "' width='45vw' max-width='50px'/>" +
                "<p class='tooltip-title'>" + data.icon_data[0].description 
                + "<br/>" + counter + "</p>" +
                "<img class='delete-image'id='modal' src='https://walkability.walk21.com/img/remove.svg' />" +
              "</div>" +
              "<div class='comment-box' style='border-left: 1px solid " +
                perception[data.perception].color + "' >" +
                "<h1 class='comment-title'>Comments </h1>" +
                "<p class='comment-text'>" +
                (data.comments == null
                  ? "No Comment"
                  : data.comments) +
                "</p>" +
              "</div>",
              {
                closeButton: false
                }
            )

            marker.on("popupopen", (context) => {
              document.getElementById("modal").addEventListener("click", () => {
                this.currentMarker = this.markers[context.popup._source._leaflet_id]
                this.$bvModal.show('modal')
              })
            })
            this.markers[marker._leaflet_id] = {
              point: marker,
              data: data,
            };
          }
        });
      }
    },
  },
  watch: {
    "$route.hash": "$fetch",
  },
};
</script>

<style lang="sass">
.walk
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
.delete-image
  position: absolute
  top: 10px
  right: 10px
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
.walk-title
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
</style>