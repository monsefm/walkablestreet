export const state = () => ({
	current: null,
	all: null,
	item: null,
	count: null,
	currentpage: 1,
	next: null,
	prev: null,
});

export const mutations = {
	setCurrent(state, payload) {
		state.current = payload;
	},
	setAll(state, payload) {
		state.all = payload;
	},
	setItem(state, payload) {
		state.item = payload;
	},
	setCount(state, payload) {
		state.count = payload;
	},
	setCurrentPage(state, payload) {
		state.currentpage = payload;
	},
	setPrev(state, payload) {
		state.prev = payload;
	},
	setNext(state, payload) {
		state.next = payload;
	},
	cleanData(state){
		state.current = null;	
		state.all = null;
		state.item = null;
		state.count = null;
		state.currentpage = null;
		state.prev = null;
		state.next = null;	
	}	
};

export const actions = {
	async loadReports({commit, state}, user){		
		await this.$axios.get("infoReport2/?user="+user)
		.then((response) => {
			
			commit('setAll', response.data.result)
			commit('setItem', response.data.result)
			commit('setCount', response.data.page.count)
			commit('setNext', response.data.page.has_next)
			commit('setPrev', response.data.page.has_previous)
			commit('setCurrentPage', response.data.page.current)
		})
		.catch(error => {
			 
			commit('setAll', null); 
			commit('setItem', null);
			commit('setCount', null)
			commit('setNext', null)
			commit('setPrev', null)
			commit('setCurrentPage', null)
		})
	},
	async goPage({commit, state}, params){		
		
		if(params['newPage'] && params['user']){
			await this.$axios.get("infoReport2/?user="+params['user']+"&page="+params['newPage'])
			.then((response) => {
				
				commit('setAll', response.data.result); 
				commit('setItem', response.data.result);
				commit('setCount', response.data.page.count)
				commit('setNext', response.data.page.has_next)
				commit('setPrev', response.data.page.has_previous)
				commit('setCurrentPage', response.data.page.current)
			})
			.catch(error => {
				 
				commit('setAll', null); 
				commit('setItem', null);
				commit('setCount', null)
				commit('setNext', null)
				commit('setPrev', null)
				commit('setCurrentPage', null)
			})
		}
		else{
				commit('setAll', null); 
				commit('setItem', null);
				commit('setCount', null)
				commit('setNext', null)
				commit('setPrev', null)
				commit('setCurrentPage', null)
		}
					
	}
}


