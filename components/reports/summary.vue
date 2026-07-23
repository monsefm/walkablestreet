<template>
  <b-row class="summary">
    <b-col :cols="cols">
      <div class="summary-box">
        <h1 class="subtitle">
          <Distance />
          Distance
        </h1>
        <p class="value" v-if="distance != null">{{ distance }}</p>
        <p class="um">KMS</p>
      </div>
    </b-col>
    <b-col :cols="cols">
      <div class="summary-box">
        <h1 class="subtitle">
          <Report />
          Reports
        </h1>
        <p class="value" v-if="reports != null">{{ reports }}</p>
        <p class="um">NOTES</p>
      </div>
    </b-col>
    <b-col :cols="cols">
      <div class="summary-box">
        <h1 class="subtitle">
          <b-img class="icon" src="~/assets/icons/time.svg" />
          Time
        </h1>
        <p class="value" v-if="time != null">{{ time }}</p>
        <p class="um">{{um}}</p>
      </div>
    </b-col>
  </b-row>
</template>

<script>
import Distance from "@/assets/icons/distance";
import Report from "@/assets/icons/report";
export default {
  components: {
    Distance,
    Report,
  },
  props: ["cols"],
  data() {
    return {
      distance: 0,
      reports: 0,
      time: '00:00:00',
      um: 'Time',
      user: null
    };
  },
  mounted() {
    this.user = this.$auth.$storage.getUniversal("user");
    if(this.user && this.user.countryCode ==='global' && this.$store.state.status.all.report && this.$store.state.status.all.distance && this.$store.state.status.all.duration && this.$store.state.status.all.um){
        
              this.distance = this.$store.state.status.all.distance;
              this.reports = this.$store.state.status.all.report;
              this.time = this.$store.state.status.all.duration;
              this.um = this.$store.state.status.all.um;
    }
    else{
      // console.log(this.$store.state.status.all.report)
      // console.log(this.$store.state.status.all.distance)
      // console.log(this.$store.state.status.all.duration)
      // console.log(this.$store.state.status.all.um)
        this.loadSummary();
    }
    
  },
  methods: {
    async loadSummary() {
      var user = this.$auth.$storage.getUniversal("user");     

      await this.$axios.get("statusNEW/?user="+user.id).then((response) => {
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
  },
  watch: {
    '$store.state.walk.all': async function () {
      await this.loadSummary();
    }
  }
};
</script>

<style lang="sass">
.summary
  .summary-box
    background: #FFFFFF
    box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
    border-radius: 20px
    padding: 1.5rem
    .subtitle
      font-weight: 600
      font-size: calc(0.222vw + 12px)
      color: #A0A09C
      .icon
        height: 22px
        margin-right: 0.5rem
        vertical-align: bottom
    .value
      font-weight: 600
      font-size: calc(0.222vw + 40px)
      line-height: 18px
      text-align: center
      color: #A0A09C
      margin: 1rem 0
    .um
      font-weight: 600
      font-size: calc(0.222vw + 12px)
      text-align: center
      color: #A0A09C
      margin: 0
</style>