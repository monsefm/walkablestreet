export const state = () => ({
    current: null,
    helper: null,
  });
  
  export const mutations = {
    setCurrent(state, payload) {
      state.current = payload;
    },
    setHelp(state, payload) {
      state.helper = payload;
    }
  };
  
  export const actions = {
  };
  