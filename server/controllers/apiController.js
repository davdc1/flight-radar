const upstreamController = require('./upstreamController');

const test = async ({ req, res }) => {
    try {
        console.log('test', req.body);

        let data = await upstreamController.test(req.body)

        console.log('data tracks', data);


        return res.status(200).send(data);
    } catch (error) {
        console.log('test error', error);
        res.status(500).send('Internal Server Error');
    }
}

const getTrack = async ({ req, res }) => {
    try {
        console.log('getTrack', req.body);

        let data = await upstreamController.getTrack(req.body)

        return res.status(200).send(data);
    } catch (error) {
        console.log('getTrack error', error);
        res.status(500).send('Internal Server Error');
    }
}

const getAircraftsInRange = async ({ req, res }) => {
    try {
        console.log('getAircraftsInRange', req.body);

        let data = await upstreamController.getAircraftsInRange(req.body)

        return res.status(200).send(data);
    } catch (error) {
        console.log('getAircraftsInRange error', error);
        res.status(500).send('Internal Server Error');
    }
}

const getAircraftData = async ({ req, res }) => {
    try {
        console.log('getAircraftData', req.body);

        let data = await upstreamController.getAircraftData(req.body?.icao24)

        return res.status(200).send(data);
    } catch (error) {
        console.log('getAircraftData error', error);
        res.status(500).send('Internal Server Error');
    }
}

const getAircraftHistory = async ({ req, res }) => {
    try {
        console.log('getAircraftHistory', req.body); // ica024, begin, end

        let data = await upstreamController.getAircraftHistory(req.body)

        return res.status(200).send(data);
    } catch (error) {
        console.log('getAircraftHistory error', error);
        res.status(500).send('Internal Server Error');
    }
}

module.exports = {
    test,
    getTrack,
    getAircraftsInRange,
    getAircraftData,
    // getAircraftHistory
}