import './plane-marker.scss'
import airplaneIcon from '../../assets/svgs/airplaneIcon.svg'

const PlaneMarker = ({ aircraft }) => {
    return (
        <div className="plane-marker">
            <img src={airplaneIcon} alt="airplane" style={{ transform: `rotate(${aircraft.heading}deg)` }} />
        </div>
    )
}

export default PlaneMarker