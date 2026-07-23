export const state = () => ({
	all: null,
	current: false,
	mounting: true,
	show_contactform:true,
	show_downloadform:true  

	
});

export const mutations = {
	setCurrent(state, payload) {
		state.current = payload;
	},
	setAll(state, payload) {
		state.all = payload;
	},
	setMounting(state, payload) {
		state.mounting = payload;
	},
	setShow_contactform(state, payload) {
		state.show_contactform = payload;
	},
	setShow_downloadform(state, payload) {
		state.show_downloadform = payload;
	}
	
};