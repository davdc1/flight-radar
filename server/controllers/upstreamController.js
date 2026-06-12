const openskyTokenManager = require('../services/openskyTokenManager');
const axios = require('axios');

const endpoints = {
    test: 'https://opensky-network.org/api/tracks/all',
    allStates: 'https://opensky-network.org/api/states/all',
    aircraftData: 'https://opensky-network.org/api/metadata/aircraft/icao/',
    track: 'https://opensky-network.org/api/tracks/all',
    flightsByAircraft: 'https://opensky-network.org/api/flights/aircraft',
    apiKey: 'https://auth.opensky-network.org/auth/realms/opensky-network/protocol/openid-connect/token'
}

const test = async (obj) => {
    try {
        const response = await axios.get(endpoints.test, { params: obj });
        return response.data
    } catch (error) {
        console.error(error);
        return error
    }
}

const getTrack = async ({ icao24, time }) => {
    try {
        const token = await openskyTokenManager.getToken()


        const response = await axios.get(endpoints.track, {
            params: { icao24, time },
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log('response.data', response.data);
        return response.data
    } catch (error) {
        console.error(error);
        return error
    }
}

const getAircraftsInRange = async ({ lamin, lomin, lamax, lomax }) => {
    try {

        const response = await axios.get(endpoints.allStates, {
            params: { lamin, lomin, lamax, lomax }
        });

        return response.data
    } catch (error) {
        console.error(error);
        return error
    }
}

const getAircraftData = async (icao24) => {
    try {
        console.log('icao', icao24);
        const response = await axios.get(`${endpoints.aircraftData}${icao24}`);
        return response.data
    } catch (error) {
        console.error(error);
        return error
    }
}

const getAircraftHistory = async ({ icao24, begin, end }) => {
    try {
        const token = await openskyTokenManager.getToken()


        const response = await axios.get(endpoints.flightsByAircraft, {
            params: { icao24, begin, end },
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log('response.data', response.data);
        return response.data
    } catch (error) {
        console.error(error);
        return error
    }
}

module.exports = {
    getAircraftsInRange,
    getAircraftData,
    getTrack,
    test,
    getAircraftHistory
}
