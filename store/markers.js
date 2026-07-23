export const state = () => ({
    current: null,
    all: null
  });
  
  export const mutations = {
    setAll(state, payload) {
      state.all = payload;
    },
    setCurrent(state, payload) {
      state.current = payload;
    }
  };
  
  export const actions = {
    async getAll({ commit }) {
      await this.$axios
        .get("dataset/")
        .then(response => {
          commit("setAll", response.data);   
          // console.log('STORE - markers'); 
          // console.log(response.data)     
        })
        .catch(error => {
        });
    },
    async getAllNew({ commit }, user_id) {
      await this.$axios
        .get("datasetNew/?user_profile="+user_id)
        .then(response => {
          commit("setAll", response.data);               
        })
        .catch(error => {
          console.log(error)
        });
    },
    async getAllPublic({ commit }) {
      await this.$axios
        .get("dataset_public/")
        .then(response => {
          commit("setAll", response.data);  
        })
        .catch(error => {
          console.log(error)
        });
    }
  };
  