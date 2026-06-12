import './slide-up.scss'

const SlideUp = ({ show, renderComponent }) => {
    return (
        <div className={`slide-up ${show ? 'show' : ''}`}>
            {renderComponent}
        </div>
    )
}

export default SlideUp
