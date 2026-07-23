<template>
  <div class="list-box">   
      <b-row class="content-align">        
        <b-col class="col-sm-12 col-md-4 d-flex justify-content-start" >
          <h1  class="subtitle">
            <Report />
            Reports List       
          </h1>
        </b-col>  
        <b-col class="col-sm-12 col-md-4 d-flex justify-content-center">
             <b-pagination
              v-model="currentPage"
              :total-rows="rows"
              per-page="100"
              aria-controls="my_reports"
              first-number
              last-number
              ></b-pagination> 
        </b-col> 
        <b-col class="col-sm-12 col-md-4 d-flex justify-content-end" >
          <div v-if="user !== null && user.profile === 'contributor'">            
              <button class="subtitle btn-w" @click="DownloadData()">
                  <Download />
                  Download Data 
              </button>          
          </div>
        </b-col>       
      </b-row>            
    <b-table
      striped
      sticky-header
      hover
      :items="$store.state.walk.item"
      :fields="fields"      
      class="list-row"
      :per-page="perPage"
      :current-page="currentPage"   
      v-if="user != null"
    >
      <!-- <template #cell(index)="data">
        <p>{{ data.index + 1 }}</p>
      </template> -->
      <template #cell(name)="data">
        <p>Walk {{ data.value }}</p>
      </template>
      <template #cell(distance)="data">
        <p>{{ data.value }} km</p>
      </template>
      <template #cell(delete)="data">
        <b-button v-if="user.profile === 'contributor'" @click="$bvModal.show('modal-'+data.item.name)">
          <b-img src="@/assets/icons/cross.svg" height="11"/>
        </b-button>
        <div v-else>
          Not available
        </div>
        <!-- The modal -->
        <b-modal :id="'modal-'+data.item.name" hide-footer hide-header centered>
          <b-img src="@/assets/icons/delete.svg" style="margin: 1rem 40%; width: 20%"/>
          <h1 style="text-align: center; font-size: 32px; margin: 1rem 0" v-if="data.item.reports == 0"> Delete walk{{data.item.name}} </h1>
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
          <b-button  @click="showCurrentReport_2(data.item)">
            <b-img src="@/assets/icons/arrow-right.svg" />
          </b-button>  
      </template>
    </b-table>  
  </div>  
</template>

<script>
import Distance from "@/assets/icons/distance";
import Report from "@/assets/icons/report";
import Download from "@/assets/icons/download";
export default {
  components: {
    Distance,
    Report,
    Download
  },    
  methods: {    
    async showCurrentReport_2(row){      
      
      this.$store.commit("options/setCurrent", true);   
      this.$store.commit("walk/setCurrent", null); 
     
      
      let user = this.$auth.$storage.getUniversal("user");
      if (user != null) {
          let header = {
            headers : {
              'Authorization': this.$auth.$storage._state["_token.local"]
            }
          };
          
          await this.$axios
            .get("walkcontext/"+row['name']+"/", header)
            .then((response) => {          
                this.$store.commit("walk/setCurrent", {
                  ...response.data,
                  name: response.data.id,
                });               
            });            
      }
    },
    async deleteWalk(walk){
      console.log(walk);
      await this.$axios.delete("walkcontext/"+walk.item.name+"/")
      // this.$store.commit("walk/cleanData"); infoReport2    
      this.loadReports();
          this.$bvModal.hide('modal-'+walk.item.name);
    },
    async loadReports() { 
        console.log("loadReports")
      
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
    async DownloadData(){
        this.$store.commit("options/setMounting", true); 
        // this.mounting = true;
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
  },
  data() {
    return {
      mounting: true,
      user: null,   
      fields: [
        { key: "index", name: "ID" },
        { key: "pos", name: "Pos" , sortable: false, thClass: 'd-none', tdClass: 'd-none' },
        { key: "name", name: "Name", sortable: true },
        { key: "pos", name: "Pos" , sortable: false, thClass: 'd-none', tdClass: 'd-none' },
        { key: "distance", name: "Distance", sortable: true },
        { key: "time", name: "Time", sortable: true },
        { key: "reports", name: "Reports", sortable: true },
        { key: "weather", name: "Weather", sortable: true },
        { key: 'country', label:"Country", sortable: true, thClass: ((this.$store.state.login.profile === 'licensed' && this.$store.state.login.countryCode !== 'global' )?'d-none':'text-left'), tdClass: ((this.$store.state.login.profile === 'licensed' && this.$store.state.login.countryCode !== 'global')?'d-none':'text-left')},
        { key: 'delete', label:"Delete", sortable: false, thClass: ((this.$store.state.login.profile !== 'licensed')?'text-left':'d-none'), tdClass: ((this.$store.state.login.profile !== 'licensed')?'text-left':'d-none') },
        "Action",
      ],       
      perPage: 100,
      currentPage: 1,      
     
    };
  },
  beforeMount(){   
  },
  mounted(){  
    console.log("List");  
    this.user = this.$auth.$storage.getUniversal("user"); 
  },
  computed: {
     rows() {
        var rows_table = (this.$store.state.walk.item)?this.$store.state.walk.item.length:0;
        return rows_table
      },
    // currentPage:{
    //   get: function(){
    //       return this.$store.state.walk.currentpage 
    //   },
    //   set: function(newPage){
    //       var params = {
    //         'newPage': newPage,
    //         'user': this.user.id
    //       }
    //       this.$store.dispatch('walk/goPage', params)
    //   }
    // }
     
    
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
  .btn, .btn-w
    background: transparent
    border: none
  .modal-content
    border-radius: 20px
  .table pr
    font-weight: 600
    font-size: calc(0.222vw + 12px)
    text-align: right
    color: #A0A09C 
  .content-align
    align-content: center!important
      
</style>