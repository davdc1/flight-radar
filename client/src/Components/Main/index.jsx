import { useEffect, useRef, useState } from 'react'
import AircraftData from '../AircraftData'
import MapComp from '../MapComp'
import SlideUp from '../SlideUp'
import mainService from '../../services/mainService'
import './main.scss'

const Main = () => {

    const [data, setData] = useState()
    const [loading, setLoading] = useState(false)
    const [locationCoords, setLocationCoords] = useState({ lat: null, lon: null })
    const [showSlideUp, setShowSlideUp] = useState(null)
    const [track, setTrack] = useState()
    const [mapLoaded, setMapLoaded] = useState(false)
    const [distance, setDistance] = useState(200)
    const [icao24Track, setIcao24Track] = useState('')
    // const [loadingTrack, setLoadingTrack] = useState(false)

    const showSlideUpRef = useRef(showSlideUp)

    useEffect(() => {
        setTimeout(() => getLocation(), 500)
    }, [])

    useEffect(() => {
        showSlideUpRef.current = showSlideUp
    }, [showSlideUp])

    const getLocation = () => {
        if (navigator.geolocation) {
            const options = {
                enableHighAccuracy: false,
                timeout: 5000,
                maximumAge: 0
            };

            navigator.geolocation.getCurrentPosition(showPosition, declineLocation, options);
        } else {
            console.log("Geolocation is not supported by this browser.");
        }
    }

    const showPosition = (position) => {
        setLocationCoords({ lat: position.coords.latitude, lon: position.coords.longitude })
    }

    const declineLocation = (error) => {
        setLocationCoords(defaultLocation())
        console.log("Location not available", error);
    }

    const calculateCoorDis = (distance) => {

        const latDelta = distance / 111;
        const lonDelta = distance / (111 * Math.cos(locationCoords.lat * Math.PI / 180));

        return { latDelta, lonDelta };
    }

    const defaultLocation = () => {
        return { lat: 32.001250055432614, lon: 34.873441998989634 }
    }

    const handleDistanceInput = ({ target: { value } }) => {

        if (!value) {
            setDistance('')
            return
        }

        value = value.replace(/[^0-9]/g, '')

        setDistance(Number(value))

    }

    const handleIcao24Input = ({ target: { value } }) => {

        if (!value) {
            setIcao24Track('')
            return
        }

        value = value.replace(/[^0-9a-fA-F]/g, '')

        setIcao24Track(value)

    }

    const getData = async () => {
        try {

            const { latDelta, lonDelta } = calculateCoorDis(distance)
            let coords = locationCoords

            if (locationCoords.lat === null || locationCoords.lon === null) {
                coords = defaultLocation()
            }

            const payload = {
                lamin: coords.lat - latDelta,
                lamax: coords.lat + latDelta,
                lomin: coords.lon - lonDelta,
                lomax: coords.lon + lonDelta
            }

            setLoading(true)

            let res = await mainService.getAircraftsInRange(payload)

            // { longitude, latitude, heading }

            let aircrafts = res?.data?.states?.map(state => {
                return {
                    icao24: state[0],
                    longitude: state[5],
                    latitude: state[6],
                    heading: state[10],
                    velocity: state[9],
                    baro_altitude: state[7],
                    callsign: state[1],
                    time: state[3],
                    origin: state[2],
                    vertical_rate: state[11],
                    geo_altitude: state[13],
                    category: state[17],
                }
            })


            setData(aircrafts)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const getTrack = async (icao24) => {
        try {
            let res = await mainService.getTrack({ icao24, time: 0 })
            setTrack(res?.data)
        } catch (error) {
            console.log(error)
        }
    }

    const getTest = async () => {
        // try {
        //     // setLoading(true)

        //     let now = Math.floor(Date.now() / 1000)
        //     let yesterday = now - (30 * 60 * 60)

        //     console.log('now', now);
        //     console.log('yesterday', yesterday);

        //     let res = await mainService.getAircraftHistory({ icao24: '7380C2', begin: yesterday, end: now })
        //     console.log('res.data', res?.data);
        //     // setTrack(res?.data)
        // } catch (error) {
        //     console.log(error)
        // } finally {
        //     // setLoading(false)
        // }
    }

    const planeClick = (icao24) => {

        if (!icao24 || showSlideUpRef.current?.icao24 == icao24) {
            setShowSlideUp(null)
            setTrack(null)
            return
        }

        const aircraft = data?.find(aircraft => aircraft.icao24 === icao24)
        getTrack(icao24)
        setShowSlideUp(aircraft)
    }

    const outClick = () => {
        setShowSlideUp(null)
        setTrack(null)
    }



    return (
        <div className="test-page-wrapper">

            <div className='upper'>
                {mapLoaded ?
                    <div className='inputs'>

                        <div className='by-aircraft'>
                            <button className='get-data-btn' onClick={() => planeClick(icao24Track)}>Get Track By Aircraft</button>
                            <input type="text" value={icao24Track} onChange={handleIcao24Input} placeholder="ICAO24" />
                        </div>

                        <div className='range-data'>
                            <button className='get-data-btn' onClick={getData} disabled={loading}>Get All Flights In Range</button>
                            <input type="text" value={distance} onChange={handleDistanceInput} placeholder='Distance' />
                            <label htmlFor="distance">Km</label>
                        </div>
                    </div>
                    : 'Loading...'}
            </div>
            <div className='middle'>
                <MapComp
                    center={locationCoords}
                    aircrafts={data}
                    planeClick={planeClick}
                    selectedAircraft={showSlideUp?.icao24}
                    closeOnOutClick={outClick}
                    track={track}
                    onLoad={() => setMapLoaded(true)}
                />
                <SlideUp show={showSlideUp} renderComponent={<AircraftData track={track} aircraft={showSlideUp} />} />
            </div>
            <div className='lower'>

            </div>


        </div>
    )
}

export default Main 