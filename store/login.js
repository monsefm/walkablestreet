export const state = () => ({  
    username: "",
    profile: "",
    countryCode: "", 
    country: "",
    last_usercontext: "",
    last_walkcontext:"",
    point_status: null,
    point_status_aux: null,
    alert: false,    
  });
  
  export const mutations = {   
    putUsername(state, payload){
        state.username = payload;
    },
  
    putProfile(state, payload){
      state.profile = payload;
    },
  
    putCountryCode(state, payload){
      state.countryCode = payload;
    },
    putCountry(state, payload){
      state.country = payload;
    },
  
    putLastUsercontext(state, payload){
      state.last_usercontext = payload;
    },
  
    putLastWalkcontext(state, payload){
      state.last_walkcontext = payload;
    },
  
    putPointStatus(state, payload){
      state.point_status = payload;
    },

    putPointStatusAux(state, payload){
      state.point_status_aux = payload;
    },

    putAlert(state, payload){
      state.alert = payload;
    },
  
  
    logout(state) {      
      state.username = ""
      state.profile = ""
      state.countryCode = ""
      state.country = ""
      state.last_usercontext = ""
      state.last_walkcontext = ""
      state.point_status = ""
      state.alert = false
    }
  
  };
  