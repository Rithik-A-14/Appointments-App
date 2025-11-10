import {Component} from 'react'
import './index.css'
import {format} from 'date-fns'
import {v4 as uuidv4} from 'uuid'
import AppointmentItem from '../AppointmentItem'

class Appointments extends Component {
  state = {
    appointmentsList: [],
    title: '',
    date: '',
    isStarredFilterActive: false,
  }

  handleSubmit = event => {
    event.preventDefault()
    const {title, date} = this.state

    if (title.trim() !== '' && date.trim() !== '') {
      const newAppointment = {
        id: uuidv4(),
        title,
        date: format(new Date(date), 'dd MMMM yyyy, EEEE'),
        starred: false,
      }
      this.setState(prevState => ({
        appointmentsList: [...prevState.appointmentsList, newAppointment],
        title: '',
        date: '',
      }))
    }
  }

  handleStarClick = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(appointment =>
        appointment.id === id
          ? {...appointment, starred: !appointment.starred}
          : appointment,
      ),
    }))
  }

  handleTitleChange = event => {
    this.setState({title: event.target.value})
  }

  handleDateChange = event => {
    this.setState({date: event.target.value})
  }

  handleStarredFilterToggle = () => {
    this.setState(prevState => ({
      isStarredFilterActive: !prevState.isStarredFilterActive,
    }))
  }

  render() {
    const {appointmentsList, title, date, isStarredFilterActive} = this.state

    const filteredAppointments = isStarredFilterActive
      ? appointmentsList.filter(appointment => appointment.starred)
      : appointmentsList

    return (
      <div className="appointments-app-container">
        <div className="appointments-card">
          <h1 className="appointments-title">Add Appointment</h1>
          <div className="appointments-form-section">
            <form className="appointment-form" onSubmit={this.handleSubmit}>
              <div className="input-field">
                <label htmlFor="title" className="label-text">
                  TITLE
                </label>
                <input
                  type="text"
                  className="input-title"
                  id="title"
                  value={title}
                  placeholder="Title"
                  onChange={this.handleTitleChange}
                />
              </div>

              <div className="input-field">
                <label htmlFor="date" className="label-text">
                  DATE
                </label>
                <input
                  type="date"
                  className="input-title"
                  id="date"
                  value={date}
                  onChange={this.handleDateChange}
                />
              </div>

              <button type="submit" className="add-button">
                Add
              </button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              className="appointment-image"
            />
          </div>
          <hr className="divider" />
          <div className="appointments-header">
            <h1 className="appointments-heading">Appointments</h1>
            <button
              type="button"
              className={`starred-filter-btn ${
                isStarredFilterActive ? 'active' : ''
              }`}
              onClick={this.handleStarredFilterToggle}
            >
              Starred
            </button>
          </div>
          <ul className="appointments-list">
            {filteredAppointments.map(appointmentItem => (
              <AppointmentItem
                key={appointmentItem.id}
                appointmentItem={appointmentItem}
                onClickStar={this.handleStarClick}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
