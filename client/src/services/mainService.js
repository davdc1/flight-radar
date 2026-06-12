import axios from "axios";

const mainService = {
    test: (payload) => axios.post('/api/test', payload),
    getAircraftsInRange: (payload) => axios.post('/api/getAircraftsInRange', payload),
    getAircraftData: (payload) => axios.post('/api/getAircraftData', payload),
    getTrack: (payload) => axios.post('/api/getTrack', payload),
    getAircraftHistory: (payload) => axios.post('/api/getAircraftHistory', payload)
}


export default mainService;