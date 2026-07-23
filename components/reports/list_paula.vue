<template>
  <div class="list-box">
    
      <b-row >
        <b-col >
          <h1  class="subtitle">
            <Report />
            Reports List       
          </h1>
        </b-col>
        <!--b-col >
          
            <h1 class="subtitle">
            <Report />
            Download Reports       
          </h1>
          
        </b-col-->
      </b-row>
    
    <!--b-row class="list-name justify-content-center">
      <b-col class="col-1 column-title">
        <b-img class="icon" src="~/assets/icons/letter.svg" />
      </b-col>
      <b-col class="col-2 column-title">
        <Distance />
      </b-col>
      <b-col class="col-3 column-title">
        <b-img class="icon" src="~/assets/icons/time.svg" />
      </b-col>
      <b-col class="col-2">
        <b-img class="icon" src="~/assets/icons/flag.svg" />
      </b-col>
      <b-col class="col-1">
        <b-img class="icon" src="~/assets/icons/weather.svg" />
      </b-col>
    </b-row-->
    <b-table
      striped
      sticky-header
      hover
      :items="$store.state.walk.item"
      :fields="fields"
      class="list-row"
      v-if="user != null"
    >
      <template #cell(index)="data">
        <p>{{ data.index + 1 }}</p>
      </template>
      <template #cell(name)="data">
        <p>Walk {{ data.value }}</p>
      </template>
      <template #cell(distance)="data">
        <p>{{ data.value }} km</p>
      </template>
      <template #cell(Delete)="data" v-if="user.profile != 'licensed'">
        <b-button @click="setCurrentReport(data.item.name); $bvModal.show('modal-'+data.item.name)">
          <b-img src="@/assets/icons/cross.svg" height="11"/>
        </b-button>
        <!-- The modal -->
        <b-modal :id="'modal-'+data.item.name" hide-footer hide-header centered>
          <b-img src="@/assets/icons/delete.svg" style="margin: 1rem 40%; width: 20%"/>
          <h1 style="text-align: center; font-size: 32px; margin: 1rem 0" v-if="data.item.reports == 0"> Delete walk </h1>
          <h1 style="text-align: center; font-size: 32px; margin: 1rem 0" v-else> Are you sure? </h1>
          <p style="text-align: center; font-size: 14px; color: #696969" v-if="data.item.reports == 0"> This walk has 0 reports, we recommend to delete it</p>
          <p style="text-align: center; font-size: 14px; color: #696969" v-else> You are about to delete a walk with {{data.item.reports}} reports </p>
          <div style="text-align: center; margin: 1rem 0">
            <b-button style="width: 25%; margin-right: 1rem; background-color: #c1c1c1; border-color: #c1c1c1" @click="$bvModal.hide('modal-'+data.item.name)">Cancel</b-button>
            <b-button style="width: 25%; background-color: #EB5757; border-color: #EB5757" @click="deleteWalk(data);">Delete</b-button>
          </div>
        </b-modal>
      </template>
      <template #cell(Action)="data">
        <b-button @click="setCurrentReport(data.item.name); $router.push({ path: '/report', hash: '' + val })">
          <b-img src="@/assets/icons/arrow-right.svg" />
        </b-button>
      </template>
    </b-table>
  </div>
</template>

<script>
import Distance from "@/assets/icons/distance";
import Report from "@/assets/icons/report";
export default {
  components: {
    Distance,
    Report,
  },
  methods: {
    async setCurrentReport(val) {
      await this.$store.commit("walk/setCurrent", {
        ...this.$store.state.walk.all[val - 1],
        name: val,
      });

      console.log(val)
    },
    async deleteWalk(walk){
      await this.$axios.delete("walkcontext/"+this.$store.state.walk.current.id+"/")
      this.loadReports();
      this.$bvModal.hide('modal-'+walk.item.name);
    },
    async loadReports() {
      let user = this.$auth.$storage.getUniversal("user");
      if (user != null) {
        let header = {
          headers : {
            'Authorization': this.$auth.$storage._state["_token.local"]
          }
        };
        
          await this.$axios
          .get("walkcontext/?user=" + user.id, header)
          .then((response) => {
            var items = [];
            this.$store.commit("walk/setAll", response.data);
            for (var i = 0; i < response.data.length; i++) {
              items.push({
                name: i + 1,
                distance: response.data[i].distance,
                time: response.data[i].duration_walk,
                reports: response.data[i].dataset.length,
                weather: response.data[i].weather_codition,
              });
            }
            this.$store.commit("walk/setItem", items);
          });
        
      }
    },
    
  },
  data() {
    return {
      // Note 'isActive' is left out and will not appear in the rendered table
      fields: [
        { key: "index", name: "ID" },
        { key: "name", name: "Name", sortable: true },
        { key: "distance", name: "Distance", sortable: true },
        { key: "time", name: "Time", sortable: true },
        { key: "reports", name: "Reports", sortable: true },
        { key: "weather", name: "Weather", sortable: true },
        "Delete",
        "Action",
      ],
      user: null,
    };
  },
  mounted(){
    this.user = this.$auth.$storage.getUniversal("user");
    
  }
};
</script>

<style lang="sass">
.list-box
  background: #FFFFFF
  box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
  border-radius: 20px
  padding: 15px 30px
  margin: 1rem 0
  height: 61.5vh
  .list-row
    min-height: 50vh
  .subtitle
    margin: 1rem 0
    font-weight: 600
    font-size: calc(0.222vw + 12px)
    line-height: 14px
    color: #A0A09C
  .table th, .table td
    font-weight: 600
    font-size: calc(0.222vw + 12px)
    text-align: center
    color: #A0A09C
  .btn
    background: transparent
    border: none
  .modal-content
    border-radius: 20px
  .table pr
    font-weight: 600
    font-size: calc(0.222vw + 12px)
    text-align: right
    color: #A0A09C
      
</style>