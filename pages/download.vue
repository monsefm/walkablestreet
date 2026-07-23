<template>
    <b-container id="download-page" fluid>
        <div id="map">
            <Loader v-if="mounting" />            
            <div class="download-page">
                <Title v-bind:title="'Download'"></Title>
                <div class="download-form" v-if="!show_error && (mounting=== false && $store.state.options.show_downloadform === true) || (mounting=== true && first==1)" >
                    <b-row class="download-box justify-content-center">
                        <b-col class="download-col col-6">          
                            <h1 class="download-text">                            
                            Get all or <br />
                            filtered data! 
                            </h1>
                        </b-col>
                        <b-col class="download-col col-6">
                            <b-img class="download-icon" src="@/assets/images/download.svg" />
                        </b-col>
                        <b-col class="download-col col-6">  
                            <b-form-group class="download-form-group"  v-if="user && user.countryCode === 'global'">
                                <v-select
                                v-if="$store.state.countries.alldata != null"
                                v-model="form_download.country"
                                label="name"
                                :options="$store.state.countries.alldata"                               
                                placeholder="Select country"
                                class="download-select"                                               
                                /> 
                            </b-form-group>                              
                            <b-form-group class="download-form-group">
                                <v-select                                
                                v-model="form_download.user"
                                label="username"
                                :options="user_list"                               
                                placeholder="Select user" 
                                class="download-select"                                 
                                /> 
                            </b-form-group>   
                            <b-form-group class="download-form-group" style="margin-bottom: 2rem;">
                                <VueDatepickerUi 
                                id="set_period"
                                class="set_period"
                                v-model="form_download.time" 
                                range
                                lang="en"                 
                                placeholder="Select dates"
                                :circle="true"  
                                show-clear-button   
                                position="top"                              
                                @reset="cleanDatepicker"                                                               
                                /> 
                            </b-form-group>                      
                            <p class="feedback">{{ feedback }}</p>
                            <b-button style="color: #20CE88; border-color: #20CE88;" @click="DownloadData()">
                                <Download class="download-btn"  /> 
                                 Download Data 
                            </b-button> 
                        </b-col>
                    </b-row>
                </div>
            </div>
        </div>
    </b-container>
</template>


<script>
import scene_url from "../assets/map/scene_nolabels.yaml"
import 'vue-datepicker-ui/lib/vuedatepickerui.css';
import VueDatepickerUi from 'vue-datepicker-ui';
import Download from "@/assets/icons/download";
import Loader from "@/components/Loader";
export default {
    middleware: "auth",
    components: {        
        VueDatepickerUi,
        Download,
        Loader 
    },
    data(){
        return{
        feedback: "",
        mounting: true,               
        show_error: false,
        v_error:[],        
        form_download:{
            user: '',
            country:'',
            time:[null,null]            
        },
        contact_error: "Please enter a ",
        success_message:"",
        user_list: [],
        user: this.$auth.$storage.getUniversal("user"),
        first: 0
        }       
    },
    fetch(){this.$store.commit("options/setShow_downloadform", false);}, 
    mounted(){        

        this.setLocationData();
        this.setUsersData();
        
        const layer = Tangram.leafletLayer({
        scene: scene_url,
        attribution:
            '<a href="https://nextzen.org" target="_blank">Nextzen</a> | <a href="https://tangrams.readthedocs.io/en/master/" target="_blank">Tangram</a>  | <a href="https://www.openstreetmap.org/copyright" target="_blank"> OSM contributors</a> ',
        maxZoom: 20,
        })
        var map = L.map("map", {
        zoomControl: false,
        attributionControl: false,
        dragging: false,
        boxZoom: false,
        trackResize: false,
        doubleClickZoom: false,
        scrollWheelZoom: false,
        }).setView([51.505, -0.09], 13)
        layer.addTo(map)
        this.edit = false

        this.mounting = false;
        this.$store.commit("options/setShow_downloadform", true); 
        this.first = 1;
    },
    methods:{
        async setLocationData(){            
            var user = this.$auth.$storage.getUniversal("user");
            await this.$axios.get("/countries/?mode=cd&user="+user.id).then((response) => {
                this.$store.commit("countries/setAllData", response.data);
            }); 
        }, 
        async setUsersData(){            
            var user = this.$auth.$storage.getUniversal("user");
            await this.$axios.get("/getusers/?mode=ud&user="+user.id).then((response) => {
                this.user_list =  response.data;                
            }); 
        },         
        cleanDatepicker(){
            this.form_download.time[0] = null;
            this.form_download.time[1] = null;            
        },
        async DownloadData(){
            this.$store.commit("options/setMounting", true); 
            this.mounting = true;
            var user = this.$auth.$storage.getUniversal("user");
            if (user != null) {
                let config = {
                    headers : {
                    'Authorization': this.$auth.$storage._state["_token.local"]
                    },
                    responseType: 'blob'
                };  
                
                var reqs = [];
                var from = null;
                var to = null;

                if(this.form_download.user && Object.entries(this.form_download.user).length > 0){
                        reqs.push('user='+this.form_download.user['id']);
                }
                
                if(this.form_download.country && Object.entries(this.form_download.country).length > 0){
                    reqs.push('iso2='+this.form_download.country['iso2']);
                }
                if(this.form_download.time[0] !== null && this.form_download.time[1] !== null){
                    const months = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
                    let day_from = (this.form_download.time[0].getDate()<10)?'0'+String(this.form_download.time[0].getDate()):this.form_download.time[0].getDate();
                    let day_to = (this.form_download.time[1].getDate()<10)?'0'+String(this.form_download.time[1].getDate()):this.form_download.time[1].getDate() 
            
                    from = months[this.form_download.time[0].getMonth()]+'/'+day_from+'/'+this.form_download.time[0].getFullYear()
                    to = months[this.form_download.time[1].getMonth()]+'/'+day_to+'/'+this.form_download.time[1].getFullYear();
                    reqs.push('date_from='+from+"&date_to="+to);
                }
                var request = '';
                var i;
                for(i=0; i<reqs.length; i++){  
                    if(i==0){request = '&';}                 
                    request = request + reqs[i] + '&';
                }
                console.log('request: '+request.slice(0, request.length - 1)); 
                await this.$axios.get("csv_webreportL/?userp="+user.id+request.slice(0, request.length - 1),config)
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
                    
                })
                .catch(error =>{
                    console.log(error)
                })
                .finally(()=>{
                    this.form_download.country = null;
                    this.form_download.user = null;  
                    if(this.form_download.time[0] !== null && this.form_download.time[1] !== null){
                        var set_period = document.getElementById('set_period').getElementsByTagName('input');
                        set_period[0].value = "";
                    }
                    
                    this.$store.commit("options/setMounting", false);  
                    this.mounting = false;
                });
            }
        } 

    }
}
</script>


<style lang="sass" >
.download-page
    z-index: 401
    position: relative
    width: calc(60vw)
    margin: .5rem auto
    height: 95vh
    .download-box
        background: #FFFFFF
        box-shadow: 0px 0px 24px rgba(0, 0, 0, 0.04)
        border-radius: 20px
        padding: 35px 30px 40px
        margin: 0
        align-content: center 
        .download-col
            text-align: center
            align-self: center
        .download-text
            font-weight: bold
            font-size: calc(0.222vw + 26px)
            color: #001968
            text-align: left
            margin: auto
            width: 60%
        .download-icon
            width: 50%         
        .download-form-group 
            margin-top: 2rem!important                 
            .v-select 
                justify-content: center  
                .vs__search                    
                    color: #A0A09C!important                    
                    font-size: calc(0.222vh + 12px)            
                    font-family: 'Raleway'   
                    padding: 0!important    
                    border: none                           
                .vs__search:focus                   
                    box-shadow: none!important
                .vs__search::placeholder
                    color: #495057!important
                    font-size: calc(0.222vw + 12px) 
                    font-weight: normal!important                   
                .vs__dropdown-menu
                    max-height: 250px!important                                
                .vs__dropdown-toggle
                    background: rgba(255, 255, 255, 0.33)                    
                    border: none
                    border-bottom: 1px solid #A0A09C
                    border-radius: 0
                    padding: 0
                    padding-bottom: calc(0.222vh + 7px)                
                .vs__dropdown-option
                    color: #A0A09C  
                .vs__dropdown-option--highlight                    
                    color: #FFFFFF                                  
                .vs__selected
                    font-size: calc(0.37vw + 7px)
                    color: #A0A09C!important
                    font-weight: bold
                    font-family: 'Raleway'                    
                .vs__open-indicator
                    fill: #A0A09C
                .vs__clear
                    fill: #A0A09C 
            .v-calendar
                width: 100%
                font-size: calc(0.222vh + 12px)
            .v-calendar .input-field.long 
                padding: 0
                font-size: calc(0.222vh + 12px)            
            .v-calendar .input-field input
                width: 100%!important
                border: none!important
                border-bottom: 1px solid #A0A09C!important    
                border-radius: 0                          
                font-size: calc(0.222vh + 12px)
                color: #A0A09C!important
                font-weight: bold
                font-family: 'Raleway'
                height: 40px!important
                padding-left: 0!important
                margin-right: 0!important
            .v-calendar .input-field input::placeholder
                color: #495057!important
                font-size: calc(0.222vw + 12px)  
                font-weight: normal 
            .v-calendar .input-field svg                
                color: #A0A09C!important           
            .v-calendar .input-field svg.datepicker
                display: none!important                    
            .v-calendar .input-field .clearButton svg
                height: 10px!important 
        .feedback
            font-size: calc(0.222vw + 10px)
            font-weight: bold
            color: #BC31EA
            height: 22px  
        .btn
            min-width: 180px
            width: 50%!important
            background-color: transparent
            border: 3px solid #20CE88
            border-radius: 24px
            font-weight: bold
            color: #20CE88
            font-size: calc(0.222vw + 16px) 
            .download-btn
                height: 19px!important  
                width: auto!important              
                margin: 0!important                
                margin: 0 5px 0 -5px     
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
.slide-fade-enter-active
  transition: all 0.3s ease-out
.slide-fade-leave-active 
  transition: all .8s cubic-bezier(1.0, 0.5, 0.8, 1.0)
.slide-fade-enter, .slide-fade-leave-to, .slide-fade-leave-active 
  transform: translateY(-40px)                    
</style>
