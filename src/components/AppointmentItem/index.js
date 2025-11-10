import './index.css'

const AppointmentItem = props => {
  const {appointmentItem, onClickStar} = props
  const {id, title, date, starred} = appointmentItem

  const handleStarClick = () => {
    onClickStar(id)
  }

  return (
    <li className="appointment-item">
      <div className="item-header">
        <p className="item-title">{title}</p>
        <button
          type="button"
          className="star-button"
          data-testid="star"
          onClick={handleStarClick}
        >
          <img
            src={
              starred
                ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'
            }
            alt="star"
            className="star-icon"
          />
        </button>
      </div>
      <p className="appointment-date">Date: {date}</p>
    </li>
  )
}

export default AppointmentItem
