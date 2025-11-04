import type { EventItem } from "../../App";
import CalendarDateWidget from "../CalendarDateWidget/CalendarDateWidget";
import "./EventListItem.scss";

function EventListItem(props: {event: EventItem, onItemClick: () => void}) {
  const event = props.event;

  return (
    <>
    <button className={"event-list-item" + (event.pinned ? ' pinned' : '')} onClick={() => props.onItemClick()}>
      <img src={event.image} alt={event.name}></img>
      <div className="event-details">
        <h3>{event.name}</h3>
        <p>{event.time.toLocaleString()}</p>
        <p>{event.location}</p>
        <span className="event-category-chip">{event.category}</span>
      </div>
      <CalendarDateWidget date={event.time} size="large"></CalendarDateWidget>
      <span className="event-category-chip">{event.category}</span>
      <div className="pin-icon">
        <span className="material-symbols--push-pin-outline svg-icon"></span>
      </div>
    </button>
    </>
  )
}

export default EventListItem;