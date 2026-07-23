export const state = () => ({
    current: null,
    all: null,
    alldata: null
  });
  
  export const mutations = {
    setAll(state, payload) {
      state.all = payload;
    },
    setAllData(state, payload) {
      state.alldata = payload;
    },
    setCurrent(state, payload) {
      state.current = payload;
    }
  };
  
  export const actions = {
    async getAll({ commit }) {
      await this.$axios
        .get("country/")
        .then(response => {
          commit("setAll", response.data);             
        })
        .catch(error => {
            console.log(error);
        });
    },
    async getAllData({ commit }) {
      await this.$axios
        .get("countries/?mode=cd")
        .then(response => {
          commit("setAllData", response.data);             
        })
        .catch(error => {
            console.log(error);
        });
    }
  };