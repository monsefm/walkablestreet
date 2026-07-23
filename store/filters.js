export const state = () => ({
	default: {
        city: null,
        perception: [
            { item: 'green', name: 'Good' }, 
            { item: 'yellow', name: 'Concern' }, 
            { item: 'red', name: 'Problem' },
        ],    
        gender: [
            { item: 'man', name: 'Men' }, 
            { item: 'woman', name: 'Women' }, 
            { item: 'other', name: 'Other' },
        ],
        ability: [
            { item: 'able', name: 'Able' }, 
            { item: 'impaired', name: 'Impaired' },
            { item: 'assisted', name: 'Assisted' },
        ],
        age: [
            { item: 'child', name: 'Child' },
            { item: 'teenager', name: 'Teenager' },
            { item: 'adult', name: 'Adult' },
            { item: 'elderly', name: 'Elderly' },
        ],
        decision: [
            { item: 'necessity', name: 'Necessity' },
            { item: 'choice', name: 'Choice' },
        ],
        groupSize: [
            { item: 'alone', name: 'Alone' },
            { item: 'with_a_dependent', name: 'With a dependent' },
            { item: 'group', name: 'Group' },
        ],
        purpose: [
            { item: 'transport', name: 'Transport' },
            { item: 'leisure', name: 'Leisure' },
        ],
        familiarity: [
            { item: 'local', name: 'Local' },
            { item: 'visitor', name: 'Visitor' },
        ],
        icons: {
            green: [
                {item: 1, name: "Designed for people"}, 
                {item: 2, name: "Appropiate speed"},
                {item: 3, name: "Secure"},
                {item: 4, name: "Supported & directed"},
                {item: 5, name: "The path"},
                {item: 6, name: "Sufficient space"},
                {item: 7, name: "Path quality"},
                {item: 8, name: "Safe crossing"},
                {item: 9, name: "Clean air & peaceful"},
                {item: 10, name: "Protection from weather"},
                {item: 11, name: "Lighting, seating or ramps"},
                {item: 12, name: "Trees & visual interest"},
            ],
            yellow: [
                {item: 13, name: "Designed for traffic, not people"}, 
                {item: 14, name: "Speed of traffic"},
                {item: 15, name: "Driver behaviour"},
                {item: 16, name: "Fear of crime"},
                {item: 17, name: "Harassment"},
                {item: 18, name: "No path"},
                {item: 19, name: "Unsufficient space or poor path quality"},
                {item: 20, name: "Unsafe crossing"},
                {item: 21, name: "Dirty, noisy or poor air quality"},
                {item: 22, name: "Poor drainage or protection from weather"},
                {item: 23, name: "No lighting, seating or ramps"},
                {item: 24, name: "Insufficient trees or visual interest"},
            ],
            red: [
                {item: 25, name: "Designed for traffic, not people"}, 
                {item: 26, name: "Speed of traffic"},
                {item: 27, name: "Driver behaviour"},
                {item: 28, name: "Fear of crime"},
                {item: 29, name: "Harassment"},
                {item: 30, name: "No path"},
                {item: 31, name: "Unsufficient space or poor path quality"},
                {item: 32, name: "Unsafe crossing"},
                {item: 33, name: "Dirty, noisy or poor air quality"},
                {item: 34, name: "Poor drainage or protection from weather"},
                {item: 35, name: "No lighting, seating or ramps"},
                {item: 36, name: "Insufficient trees or visual interest"},
            ]
        }
    },
    user: {
        city: null,
        perception: ['green', 'yellow', 'red'],
        gender: ['man', 'woman', 'other'],
        ability: ['able', 'impaired', 'assisted'],
        age: ['child', 'teenager', 'adult', 'elderly'],
        decision: ['necessity', 'choice'],
        groupSize: ['alone', 'with_a_dependent', 'group'],
        purpose: ['transport', 'leisure'],
        familiarity: ['local', 'visitor'],
        icons: {
            green: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
            yellow: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
            red: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36]
        }
    },
    flag: false,
});

export const mutations = {
	setPerception(state, payload) {
		state.user.perception = payload;
	},
    setContext(state, payload){
        state.user.gender = payload.gender;
        state.user.ability = payload.ability;
        state.user.age = payload.age;
        state.user.decision = payload.decision;
        state.user.groupSize = payload.groupSize;
        state.user.purpose = payload.purpose;
        state.user.familiarity = payload.familiarity;
    },
    setIcons(state, payload){
        state.user.icons[payload.color] = payload.icons
    },
	setFlag(state, payload) {
		state.flag = payload;
	},
	setItem(state, payload) {
		state.item = payload;
	},
};

export const actions = {
};