import './CalendarDateWidget.scss'

export default function CalendarDateWidget(props: {date: Date, size: 'small' | 'large'}) {
  return (
    <div className={`calendar-date-widget ${props.size}`}>
      <span className="color-bar"></span>
        <p className="month">{props.date.toLocaleString('default', { month: 'short' })}</p>
        <p className="day">{props.date.getDate()}</p>
    </div>
  )
}