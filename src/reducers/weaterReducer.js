import {SET_MESSAGE, SET_WEATHER} from "../actions/weatherActions.js";


const defaultState = {
    weather: {},
    message: "Enter city names",
    location: {
        lat: 31.7683,
        lon: 35.2137
    }
}

export const weatherReducer = (state= defaultState,  action) => {
    switch (action.type) {
        case SET_WEATHER:
            return {...state, weather: action.payload};
        case SET_MESSAGE:
            return {...state, message: action.payload};
            default: return state;
    }
}