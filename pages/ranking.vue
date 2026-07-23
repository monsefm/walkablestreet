<template>
   <b-container id="ranking" fluid>
    <div id="map">
        <Loader v-if="mounting" />        
        <div class="ranking">
            <Title v-bind:title="'Ranking'+ user_country" />    
                <b-row align-v="end" style="margin-top:4rem " class="ranking-area justify-content-center">
                  <b-col class="col-sm-12 col-md-4" >
                        <div class="ranking-box" :style="{'height': `${heightboxinfo}px!important`}">
                          <h1 class="ranking-title">Location</h1>
                          <v-select
                            v-if="$store.state.countries.alldata != null && user && (user.profile === 'contributor' || (user.profile === 'licensed' && user.countryCode === 'global'))"
                            v-model="stats_info.country"
                            label="name"
                            :options="$store.state.countries.alldata"
                            @input="setCurrentCountry"
                            placeholder="Select country" 
                            /> 
                            <p class="ranking-title-value" v-else>Not available</p>     
                        </div>
                  </b-col>                  
                  <b-col class="col-sm-12 col-md-4" >                     
                      <div id="set_period_box" class="ranking-box">
                        <h1 class="ranking-title">Set Period</h1>   
                        <VueDatepickerUi 
                          id="set_period"
                          class="set_period"
                          v-model="stats_info.time" 
                          range
                          lang="en"                 
                          placeholder="Select dates"
                          :circle="true"  
                          show-clear-button
                          @change="setCurrentTime"
                          @reset="cleanDatepicker"                                                               
                        />               
                      </div> 
                  </b-col>
                   <b-col class="col-sm-12 col-md-2" >                     
                       <div class="ranking-box" :style="{'height': `${heightboxinfo}px!important`}">
                              <h1 class="ranking-title">Reports</h1>
                              <p class="ranking-title-value" v-if="reports != null">{{ reports }}</p>                            
                        </div>
                  </b-col>
                   <b-col class="col-sm-12 col-md-2" >                     
                      <div class="ranking-box" :style="{'height': `${heightboxinfo}px!important`}">
                            <h1 class="ranking-title">Distance walked</h1> 
                            <p class="ranking-title-value" v-if="distance != null">{{ distance }} Kms</p>                        
                      </div>
                  </b-col>
                </b-row>
                <b-row class="ranking-area justify-content-center">
                    <b-col class="col-sm-12 col-md-4">
                            <div id="ranking-box-bar" class="ranking-box-bar" :style="{'height': `${heightDiv}px!important`}">
                              <h1 class="ranking-title ranking-title2">Ranking 1</h1>
                              <h1 class="ranking-title ">Observations linked to positive experiences</h1>
                              <div class="ranking-overflow" :style="{'height': `${heightRankDiv}px!important`}">                                   
                                  <b-table
                                  id="green_ranking"
                                  thead-class="hidden_header"
                                  :fields="fields"
                                  :items="green.items"                             
                                  fixed
                                  small  
                                  borderless
                                  responsive 
                                  style="width:100%;" 
                                  v-if="green.total_items > 0"                   
                                  >
                                    <template   #cell(icon)="row">
                                        <div>                                         
                                            <b-img class="icon-img" @click="showModalIcon(row.item,green.color,green.total_items)" :style="`height: ${heightDiv/10}px!important; width: ${(heightDiv/7)}px!important;`"   :src="row.item['image']" />                                               
                                        </div>
                                    </template>
                                    <template  #cell(icon_ranking)="row">
                                        <div>
                                          <b-progress height="1.5rem"  :max="green.max" >
                                              <b-progress-bar :style="`background-color:${green.color}!important;`" :value="(row.item['bcount']/green.total_items * 100)" :precision="2">
                                                <span>{{(row.item['bcount']/green.total_items * 100).toFixed(2) }}%</span>
                                              </b-progress-bar>   
                                          </b-progress>
                                      
                                        </div>                               
                                    </template>
                                  </b-table>  
                                 
                                   <b-container class="text-center" v-else-if="green.total_items === 0 && green.loading === true">
                                    <div class="text-center" :style="`margin-top:calc(50% - 20px)`">
                                        <b-img class="norank-img" src="~/assets/icons/no_icon.svg"></b-img>
                                        <p class="norank-text">No icon found for ranking</p>
                                    </div>
                                  </b-container>  
                              </div>                 
                            </div>
                    </b-col>
                     <b-col class="col-sm-12 col-md-4">
                            <div id="ranking-box-bar" class="ranking-box-bar" :style="{'height': `${heightDiv}px!important`}">
                              <h1 class="ranking-title ranking-title2">Ranking 2</h1>
                              <h1 class="ranking-title">Observations linked to experiences with concerns</h1>
                              <div class="ranking-overflow" :style="{'height': `${heightRankDiv}px!important`}">  
                                  <b-table
                                  id="yellow_ranking"
                                  thead-class="hidden_header"
                                  :fields="fields"
                                  :items="yellow.items"                             
                                  fixed
                                  small  
                                  borderless
                                  responsive 
                                  style="width:100%;"  
                                  v-if="yellow.total_items > 0"
                                  >
                                    <template   #cell(icon)="row">
                                        <div>                                         
                                            <b-img class="icon-img mx-1" @click="showModalIcon(row.item, yellow.color,yellow.total_items)" :style="`height: ${heightDiv/10}px!important; width: ${(heightDiv/7)}px!important;`"   :src="row.item['image']" />                                               
                                        </div>
                                    </template>
                                    <template  #cell(icon_ranking)="row">
                                        <div>
                                          <b-progress height="1.5rem"  :max="yellow.max" >
                                              <b-progress-bar :style="`background-color:${yellow.color}!important`" :value="(row.item['bcount']/yellow.total_items * 100)" :precision="2">
                                                <span>{{(row.item['bcount']/yellow.total_items * 100).toFixed(2) }}%</span>
                                              </b-progress-bar>   
                                          </b-progress>
                                      
                                        </div>                               
                                    </template>
                                  </b-table>  
                                  <b-container class="text-center" v-else-if="yellow.total_items === 0 && yellow.loading === true">
                                    <div class="text-center" :style="`margin-top:calc(50% - 20px)`">
                                        <b-img class="norank-img" src="~/assets/icons/no_icon.svg"></b-img>
                                        <p class="norank-text">No icon found for ranking</p>
                                    </div>
                                  </b-container>
                              </div>
                            </div>
                    </b-col>
                     <b-col class="col-sm-12 col-md-4">
                            <div id="ranking-box-bar" class="ranking-box-bar" :style="{'height': `${heightDiv}px!important`}">
                              <h1 class="ranking-title ranking-title2">Ranking 3</h1>
                              <h1 class="ranking-title">Observations linked to negative experiences</h1>
                              <div class="ranking-overflow" :style="{'height': `${heightRankDiv}px!important`}">  
                                  <b-table
                                  id="red_ranking"
                                  thead-class="hidden_header"
                                  :fields="fields"
                                  :items="red.items"                             
                                  fixed
                                  small  
                                  borderless
                                  responsive 
                                  style="width:100%;" 
                                  v-if="red.total_items > 0"                      
                                  >
                                    <template   #cell(icon)="row">
                                        <div>                                         
                                            <b-img class="icon-img" @click="showModalIcon(row.item, red.color,red.total_items)" :style="`height: ${heightDiv/10}px!important; width: ${(heightDiv/7)}px!important;`" :src="row.item['image']" />                                               
                                        </div>
                                    </template>
                                    <template  #cell(icon_ranking)="row">
                                        <div>
                                          <b-progress height="1.5rem"  :max="red.max" >
                                              <b-progress-bar :style="`background-color:${red.color}!important;`" :value="(row.item['bcount']/red.total_items * 100)" :precision="2">
                                                <span>{{(row.item['bcount']/red.total_items * 100).toFixed(2) }}%</span>
                                              </b-progress-bar>   
                                          </b-progress>
                                      
                                        </div>                               
                                    </template>
                                  </b-table> 
                                  <b-container class="text-center" v-else-if="red.total_items === 0 && red.loading === true">
                                    <div class="text-center" :style="`margin-top:calc(50% - 20px)`">
                                        <b-img class="norank-img" src="~/assets/icons/no_icon.svg"></b-img>
                                        <p class="norank-text">No icon found for ranking</p>
                                    </div>
                                  </b-container>                       
                              </div>
                            </div>
                    </b-col>
                </b-row> 
                  <!-- The modal -->                   
                  <b-modal
                      id="modalIcon"
                      class="modal fade modal-icon"
                      title="Icon Info"        
                      hide-footer
                      hide-header
                      size="sm"
                      ref="ref_iconDetail"               
                      >
                      <b-container class="modal-content-elements"> 
                          <b-row class="text-right">
                              <b-col class="col-12" >              
                                <a href="#"  @click='closeModal'><b-img src="@/assets/icons/cross-green.svg" height="11"/></a>
                              </b-col>
                          </b-row>   
                          <div class='tooltip-box-icon'>
                            <img class="py-2" :src="icon.image" :style="`height: ${heightDiv/5}px!important; width: ${(heightDiv/5)}px!important;`" max-width='50px'/>
                            <p class='tooltip-title-icon'>{{icon.description}}<br>({{(icon.bcount/icon.total_items*100).toFixed(2)}}%)</p>              
                          </div>
                          <div class='comment-box-icon' :style="{'border-left': `1px solid ${icon.color}`}">                     
                              <h1 class='comment-title-icon'>Details </h1>
                                <p class='comment-text-icon'>
                                      {{icon.bcount}}/{{icon.total_items}}
                                </p>
                          </div>                    
                      </b-container>                      
                  </b-modal>
        </div>
    </div>
   </b-container>  
</template>

<script>
import Title from "@/components/Title";
import scene_url from "../assets/map/scene.yaml";
import Error from "@/components/ErrorMessage"
import 'vue-datepicker-ui/lib/vuedatepickerui.css';
import VueDatepickerUi from 'vue-datepicker-ui';
import Loader from "@/components/Loader";

export default {
  middleware: "auth",
  components: {
    Title,
    Error,
    VueDatepickerUi,
    Loader 
  },
  data() {
    return {            
      distance: null,
      reports: null,
      user: null,

      ranking_error: "This account doesn't have reports for ranking",
      heightweb: document.documentElement.scrollHeight,
      heightboxinfo: '67',
      stats_info:{
        country:'',
        time:[null,null]
      },
      fields: [                         
                { key: 'id', thClass: 'd-none', tdClass: 'd-none' },    
                { key: 'bcount', thClass: 'd-none', tdClass: 'd-none' }, 
                { key: 'tag', thClass: 'd-none', tdClass: 'd-none' },   
                { key: 'description', thClass: 'd-none', tdClass: 'd-none' },   
                { key: 'image', thClass: 'd-none', tdClass: 'd-none' },              
                { key: 'icon', tdClass: 'col-icon'},
                { key: 'icon_ranking', tdClass: 'col-icon-ranking'}                     
            ],
      green:{
        items: [],
        max: 0,
        total_items: 0,
        color: "#20CE88",
        loading: false
      },
      yellow:{
        items: [],
        max: 0,
        total_items: 0,
        color: "#FF6700",
        loading: false
      },
      red:{
        items: [],
        max: 0,
        total_items: 0,
        color: "#CE2020"
      },
      icon: {
            tag: "",
            description: "",
            bcount: 0,
            total_items: 0,
            image: '',            
            color: ''
      } ,
      mounting: true, 
      show_rankings: false,   
      user_country: (this.$store.state.login.profile === 'licensed' && this.$store.state.login.countryCode !== 'global')?' ('+this.$store.state.login.country+')':"",                
      
    };
  },
  async fetch() {  },
  async mounted() {

    this.heightboxinfo = document.getElementById('set_period_box').clientHeight;   

    this.user = this.$auth.$storage.getUniversal("user");
    await this.initMap();     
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
    await this.getRanking();

    this.mounting = false;
    this.show_rankings = true;
           
   },
  methods: {
    async loadSummary(location='', set_time=[null,null]) {      
      var user = this.$auth.$storage.getUniversal("user");
      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      
      let request = req_1 + req_2;
    
      await this.$axios.get("statusSR/?user="+user.id+request).then((response) => {
        this.distance = response.data.distance_total;
        this.reports = response.data.cant_points_total;
              
      });
       
    },

    async initMap(){     
      const layer = Tangram.leafletLayer({
        scene: scene_url,
        attribution:
          '<a href="https://nextzen.org" target="_blank">Nextzen</a> | <a href="https://tangrams.readthedocs.io/en/master/" target="_blank">Tangram</a>  | <a href="https://www.openstreetmap.org/copyright" target="_blank"> OSM contributors</a> ',
        maxZoom: 20,
      });
      var map = L.map("map", {
        
        zoomControl: false,
        attributionControl: true,
        dragging: true,
        boxZoom: false,
        trackResize: false,
        doubleClickZoom: false,
        scrollWheelZoom: true,
      }).setView([18.642797, -20.194866],
        3);
      layer.addTo(map);
    },
    async getRanking(location='', set_time=[null,null]) {
      let user = this.$auth.$storage.getUniversal("user");

      let req_1 = (location && Object.entries(location).length > 0)?'&iso2='+location['iso2']:'';
      let req_2 = (set_time[0] !== null && set_time[1] !== null)?'&date_from='+set_time[0]+'&date_to='+set_time[1]:'';
      let request = req_1 + req_2;
      
      await this.$axios.get("/ranking_icon/?mode=sr&user="+user.id+request)
      .then((response) => {  
        
        this.cleanData();
       
        //Green   
        if(response.data['green'].length > 0){  
            response.data['green'].forEach(item => {      
                  this.green.items.push(
                              {   
                                id: item.id,                                                      
                                bcount: item.bcount,                             
                                tag: item.tag,    
                                description: item.description,                             
                                image: item.image 
                  })
            });
            this.green.max = ((this.green.items[0].bcount/response.data['totalgreen']*100));         
            this.green.total_items = response.data['totalgreen']; 
        }
        else{
          this.green.loading = true;
        }        

        //Yellow 
        if(response.data['yellow'].length > 0){  
            response.data['yellow'].forEach(item => {      
                  this.yellow.items.push(
                              {   
                                id: item.id,                                                      
                                bcount: item.bcount,                             
                                tag: item.tag,    
                                description: item.description,                             
                                image: item.image 
                  })
            });
            this.yellow.max = ((this.yellow.items[0].bcount/response.data['totalyellow']*100));         
            this.yellow.total_items = response.data['totalyellow'];    
        }
        else{
          this.yellow.loading = true;
        }

        //Red          
        if(response.data['red'].length > 0){    
            response.data['red'].forEach(item => {      
                  this.red.items.push(
                              {   
                                id: item.id,                                                      
                                bcount: item.bcount,                             
                                tag: item.tag,    
                                description: item.description,                             
                                image: item.image 
                  })
            });
            this.red.max = ((this.red.items[0].bcount/response.data['totalred']*100));         
            this.red.total_items = response.data['totalred'];
        }
        else{
          this.red.loading = true;
        }
      });
    }, 
    async setLocationData(){
      console.log('setLocationData')
      var user = this.$auth.$storage.getUniversal("user");
       await this.$axios.get("/countries/?mode=cd&user="+user.id).then((response) => {
        this.$store.commit("countries/setAllData", response.data);
      }); 
    },  
    async reloadStats(){ 
        var from = null;
        var to = null;

        await this.cleanData();    

        if(this.stats_info.time[0] !== null && this.stats_info.time[1] !== null){
            const months = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
            let day_from = (this.stats_info.time[0].getDate()<10)?'0'+String(this.stats_info.time[0].getDate()):this.stats_info.time[0].getDate();
            let day_to = (this.stats_info.time[1].getDate()<10)?'0'+String(this.stats_info.time[1].getDate()):this.stats_info.time[1].getDate() 
    
            from = months[this.stats_info.time[0].getMonth()]+'/'+day_from+'/'+this.stats_info.time[0].getFullYear()
            to = months[this.stats_info.time[1].getMonth()]+'/'+day_to+'/'+this.stats_info.time[1].getFullYear();
        }
       
        this.reports = '';
        this.distance = '';  
        var user = this.$auth.$storage.getUniversal("user");     
        if(user && user.countryCode === 'global' && this.$store.state.status.all.report && !this.stats_info.country && this.stats_info.time[0] === null && this.stats_info.time[1] === null ){
            
            this.distance = this.$store.state.status.all.distance;
            this.reports = this.$store.state.status.all.report;    
        }
        else{
            this.loadSummary(this.stats_info.country, [from,to]);
         }     
        
        this.getRanking(this.stats_info.country, [from,to]);
    },
    cleanSelect(){
      this.stats_info.country = {};
      this.reloadStats();
    },
    cleanDatepicker(){
      this.stats_info.time[0] = null;
      this.stats_info.time[1] = null;
      this.reloadStats();
    },
    setCurrentTime(val){
      console.log(val)
      if(this.stats_info.time[0] !== null && this.stats_info.time[1] !== null ){
          this.reloadStats();
      }      
    },
    setCurrentCountry(val){
       this.reloadStats();
    },
    showModalIcon(item, color, total){    
      this.icon.tag = item['tag'];
      this.icon.description = item['description'];
      this.icon.bcount = item['bcount'];
      this.icon.image = item['image'];  
      this.icon.total_items = total;
      this.icon.color = color;

      this.$bvModal.show("modalIcon");
    },    
    closeModal(){     
            this.$bvModal.hide("modalIcon")
    },
    cleanData(){
        this.green.loading = false;
        this.green.items = [];
        this.green.max = 0;
        this.green.total_items = 0;        

        this.yellow.loading = false;
        this.yellow.items = [];
        this.yellow.max = 0;
        this.yellow.total_items = 0;  

        this.red.loading = false;
        this.red.items = [];
        this.red.max = 0;
        this.red.total_items = 0;  
    }
  },
  computed:{
    heightRank: function(){        
      return (this.heightweb) / 2 - 60
    },
    heightRankDiv: function(){        
      return (this.heightweb) / 2
    },
    heightDiv: function(){
      return (this.heightweb) / 2 + 70
    }    
  }
};
</script>

<style lang="sass" >
.ranking
  z-index: 401
  position: relative
  width: calc(65vw)
  margin: 0.5rem auto
  height: 95vh
  .ranking-area
    align-content: center
    .ranking-box
      background: #FFFFFF
      box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
      border-radius: 5px
      padding: 0.5rem 1rem 0.05rem
    .ranking-title
      font-style: normal
      font-weight: 600
      font-size: 11px
      line-height: 12px
      color: #A0A09C
    .ranking-title-value
      font-style: bold
      font-weight: 600
      font-size: 16px
      line-height: 10px
      color: #A0A09C
    .value-hidden
      visibility: hidden
    .ranking-title2
      margin-top:0.5rem      
    .ranking-box-bar, .ranking-box-circle
      margin-top: 1rem      
      background: #FFFFFF
      border-radius: 5px
      padding: 6px 1.5rem   
    .ranking-overflow
      overflow-y: auto!important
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
    margin-right: 2rem!important
    margin-bottom: 1rem!important
    padding-left: 35px!important
    height: auto!important
    width: calc(15vw + 10px)
    font-size: calc(0.37vw + 7px)
    color: #A0A09C!important
    font-weight: bold
    font-family: 'Raleway'
  .v-calendar .input-field svg
    transform: translateY(-100%)!important
    color: #A0A09C!important
  .v-calendar .input-field .clearButton svg
    height: 10px!important
  .hidden_header
    display: none
  .col-icon
    width: 35%!important
    text-align: center
  .col-icon-ranking   
    display: table-cell!important
    vertical-align: middle!important
  .progress-bar
    color: #001968
    font-weight: bold 
    overflow: initial!important
    text-align: left!important   
  .progress-bar span
    margin-left: 0.5rem!important
  .icon-img
    cursor: pointer
.tooltip-box-icon
  width: 100%
  display: flex
.tooltip-title-icon
  font-weight: bold
  font-size: 17px
  margin: 0px 10px 0px 20px!important
  color: #001968
.comment-box-icon
  padding: 0 10px
.comment-title-icon
  font-weight: 500
  font-size: 16px
  color: #001968
  margin: 10px 0
.comment-text-icon
  font-size: 12px
  color: #686866
  margin: 10px 0 18px !important
.modal-body
  padding: 0.4rem 0.4rem 0.4rem 0.2rem!important
.norank-img
  width: 3vw
.norank-text
  font-weight: bold
  font-size: 16px
  color: #001968
  margin: 10px auto  
</style>


