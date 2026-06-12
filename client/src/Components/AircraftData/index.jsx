import { useEffect, useState } from 'react'
import { exportToCsv, exportToExcel } from '../../utils/xlsx'
import mainService from '../../services/mainService'
import './aircraft-data.scss'

const AircraftData = ({ aircraft, track }) => {

    const [aircraftData, setAircraftData] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (!aircraft?.icao24) return
        getAircraftData()
    }, [aircraft?.icao24])

    const getAircraftData = async () => {
        try {
            setLoading(true)
            const res = await mainService.getAircraftData({ icao24: aircraft.icao24 })
            setAircraftData(res?.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const dataField = (label, value) => {
        return (
            <div className='data-field'>
                <span className='data-label'>{capitalize(label)}: </span>
                <span className='data-value'>{value || 'N/A'}</span>
            </div>
        )
    }

    const capitalize = (str) => {
        return str.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    }

    return aircraft ? (
        <div className="aircraft-data">
            {dataField('icao24', aircraft.icao24)}
            {dataField('callsign', aircraft.callsign)}
            {dataField('baro_altitude', aircraft.baro_altitude)}
            {dataField('velocity', aircraft.velocity)}
            {dataField('vertical_rate', aircraft.vertical_rate)}


            {loading ? <span>loading...</span> :
                <div>
                    {dataField('owner', aircraftData?.owner)}
                    {dataField('model', aircraftData?.model)}
                    {dataField('registration', aircraftData?.registration)}

                </div>}

            <button onClick={() => exportToExcel({ data: track })}>Export Track Xlsx</button>
            <button onClick={() => exportToCsv({ data: track })}>Export Track CSV</button>

        </div>
    ) : ''
}

export default AircraftData