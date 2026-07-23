<template>
  <div>
    <b-row class="incident" cols="5">
      <b-col class="col-12 incident-title"> Most reported incidents </b-col>
      <b-col v-for="(incident, index) in incidents" :key="index">
        <b-img class="incident-icon" :src="incident.image" />
      </b-col>
    </b-row>
    <b-row class="comment" cols="2">
      <b-col class="col-12 comment-title"> Comments </b-col>
      <b-col
        class="comment-text"
        v-for="(comment, index) in comments"
        :key="index"
      >
        <b-img class="comment-icon" src="@/assets/icons/comment.svg" />
        {{ comment }}
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  data() {
    return {
      incidents: null,
      comments: null,
    };
  },
  mounted() {
    this.loadIncidents();
  },
  methods: {
    async loadIncidents() {
      let header = {
        headers : {
          'Authorization': this.$auth.$storage._state["_token.local"]
        }
      };
      await this.$axios
        .get("ranking_icon/?walkcontext=" + this.$store.state.walk.current.id, header)
        .then((response) => {
          this.incidents = response.data.ranking_list;
          this.comments = response.data.comments;
          //   this.distance = response.data.distance_total;
          //   this.reports = response.data.cant_points_total;
          //   this.time = response.data.duration_total;
        });
    },
  },
};
</script>

<style lang="sass">
.incident
  text-align: center
  border-bottom: 0.5px solid #CCCCCC
  margin: 1rem
  padding-bottom: 1rem
  .incident-title
    font-weight: 600
    font-size: calc(0.222vw + 14px)
    color: #001968
    text-align: initial
    margin-bottom: 2rem
  .incident-icon
    max-width: 100px
    width: 5vw
    min-width: 78px
    max-height: 80px
    height: 7vh
    min-height: 60px
    margin: 0.5rem 0
    text-align: center
.comment
  margin: 1rem
  .comment-title
    font-weight: 600
    font-size: 14px
    color: #001968
    margin-bottom: 1rem
  .comment-text
    font-weight: 500
    font-size: 14px
    color: #9D9D9D
    margin: 0.5rem 0
  .comment-icon
    margin-right: 1rem
</style>