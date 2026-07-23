export const state = () => ({
    all:{
      report: null,
      distance: null,
      duration: null,
      um: null
    }
    
  });
  
  export const mutations = {
    setAllReport(state, payload) {
      state.all.report = payload;
    },
    setAllDistance(state, payload) {
      state.all.distance = payload;
    },
    setAllDuration(state, payload) {
      state.all.duration = payload;
    },
    setAllUm(state, payload) {
      state.all.um = payload;
    }
  };
  
  