import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import airplaneIcon from '../../assets/svgs/airplaneIcon.svg'
import './map.scss'
import 'mapbox-gl/dist/mapbox-gl.css';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

const MapComp = ({ center, aircrafts, planeClick, closeOnOutClick, selectedAircraft, track, onLoad }) => {

    const containerRef = useRef(null)
    const mapRef = useRef(null)
    const markersRef = useRef(new Map())
    const selectedMarkerRef = useRef(null)

    useEffect(() => {

        if (!center?.lat || !center?.lon) return

        mapRef.current = new mapboxgl.Map({
            container: containerRef.current,
            style: 'mapbox://styles/mapbox/streets-v11',
            projection: 'globe',
            center: [center?.lon, center?.lat],
            zoom: 6
        });

        addTrackLayer()

        return () => mapRef.current.remove();
    }, [center])

    useEffect(() => {

        if (!mapRef.current) return

        mapRef.current.on('style.load', () => {
            mapRef.current.setFog({});
        });

        mapRef.current.on('click', closeOnOutClick);

        return () => {
            mapRef.current.off('click', closeOnOutClick);
        };
    }, [mapRef.current])

    useEffect(() => {
        setMarkers()
    }, [aircrafts])

    useEffect(() => {

        selectedMarkerRef.current?.getElement()?.classList.remove('selected')

        if (selectedAircraft) {
            const marker = markersRef.current.get(selectedAircraft)
            marker?.getElement()?.classList.add('selected')
            selectedMarkerRef.current = marker
        } else {
            selectedMarkerRef.current = null
        }

    }, [selectedAircraft])

    useEffect(() => {
        if (!track) {
            clearTrack()
            return
        }
        updateTrack(track)
    }, [track])

    const setMarkers = () => {
        aircrafts?.forEach(aircraft => {

            if (markersRef.current.has(aircraft.icao24)) {
                markersRef.current.get(aircraft.icao24)
                    .setLngLat([aircraft.longitude, aircraft.latitude])
                    .setRotation(aircraft.heading - 45)

            } else {
                const imgEl = airplane(aircraft)

                const marker = new mapboxgl.Marker({
                    element: imgEl,
                    rotation: aircraft.heading - 45,
                    anchor: 'center'
                })
                    .setLngLat([aircraft.longitude, aircraft.latitude])
                    .addTo(mapRef.current);

                markersRef.current.set(aircraft.icao24, marker)
            }
        });
    }

    const airplane = (aircraft) => {
        const imgEl = document.createElement('img')
        imgEl.src = airplaneIcon
        imgEl.style.width = '20px'
        imgEl.style.height = '20px'
        imgEl.className = 'airplane-marker'
        imgEl.dataset.icao24 = aircraft.icao24
        imgEl.addEventListener('click', onPlaneClick)

        return imgEl
    }

    const addTrackLayer = () => {
        mapRef.current.on('load', () => {
            mapRef.current.addSource('flight-track', {
                type: 'geojson',
                data: {
                    type: 'FeatureCollection',
                    features: []
                }
            });

            mapRef.current.addLayer({
                id: 'flight-track-line',
                type: 'line',
                source: 'flight-track',
                layout: {
                    'line-join': 'round',
                    'line-cap': 'round'
                },
                paint: {
                    'line-color': '#00b3ff',
                    'line-width': 3
                }
            });

            onLoad?.();
        });
    }

    const trackToJSon = (track) => {
        return {
            type: 'Feature',
            geometry: {
                type: 'LineString',
                coordinates: track?.path?.filter((e) => e[1] !== null && e[2] !== null).map((e) => [e[2], e[1]])
            }
        }
    }

    const updateTrack = (track) => {
        const source = mapRef.current?.getSource('flight-track');
        if (!source) return;

        source.setData({
            type: 'FeatureCollection',
            features: [trackToJSon(track)]
        });
    };

    const clearTrack = () => {

        console.log('clearTrack');
        mapRef.current?.getSource('flight-track')?.setData({
            type: 'FeatureCollection',
            features: []
        });
    }


    const onPlaneClick = (e) => {
        e.stopPropagation()
        const icao24 = e.target.dataset?.icao24
        planeClick?.(icao24)
    }

    return (
        <div className="map-wrapper" ref={containerRef}>
        </div>
    )
}

export default MapComp