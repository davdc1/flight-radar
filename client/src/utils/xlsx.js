import * as XLSX from 'xlsx'

// OpenSky track shape: { icao24, callsign, path: [[time, lat, lon, altitude, heading, on_ground], ...] }
const trackToRows = (track) => {
    if (!track?.path?.length) return null
    return track.path.map(([time, latitude, longitude, baro_altitude, heading, on_ground]) => ({
        iso_time: time ? new Date(time * 1000).toISOString() : '',
        unix_time: time,
        latitude,
        longitude,
        baro_altitude,
        heading,
        on_ground
    }))
}

export const exportToExcel = ({ data: track }) => {

    const rows = trackToRows(track)
    if (!rows) return console.warn('exportToExcel: no track path data')

    const worksheet = XLSX.utils.json_to_sheet(rows)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Track')
    XLSX.writeFile(workbook, `track_icao24-${track.icao24}_callsign-${track.callsign}.xlsx`)
}

export const exportToCsv = ({ data: track }) => {

    const rows = trackToRows(track)
    if (!rows) return console.warn('exportToCsv: no track path data')

    const worksheet = XLSX.utils.json_to_sheet(rows)
    const csv = XLSX.utils.sheet_to_csv(worksheet)

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `track_icao24-${track.icao24}_callsign-${track.callsign}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
}






