<template>
  <NuxtLink to="/walk# + $store.state.walk.current.name">
    <div :style="'height: 250px; margin: -15px'" id="map2" />
  </NuxtLink>
</template>

<script>
export default {
  data() {
    return {
      map: null,
    };
  },
  mounted() {
    this.initMap();
    this.loadMarkers();
  },
  methods: {
    async initMap() {      
      var latitude = this.$store.state.walk.current.latitude_start;
      var longitude = this.$store.state.walk.current.longitude_start;

      this.map = L.map("map2", {
        zoomControl: false,
        attributionControl: false,
        dragging: false,
        boxZoom: false,
        trackResize: false,
        doubleClickZoom: false,
        scrollWheelZoom: false,
      }).setView([latitude, longitude], 15);
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }
      ).addTo(this.map);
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
        for (
          var i = 0;
          i < this.$store.state.walk.current.dataset.length;
          i++
        ) {
          if (
            this.$store.state.walk.current.dataset[i].perception != undefined
          ) {
            var marker = L.marker(
              [
                this.$store.state.walk.current.dataset[i].latitude,
                this.$store.state.walk.current.dataset[i].longitude,
              ],
              {
                icon: perception[
                  this.$store.state.walk.current.dataset[i].perception
                ].icon,
              }
            ).addTo(this.map);
          }
        }
      }
    },
  },
};
</script>