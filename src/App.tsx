import { useState, useRef, useEffect, forwardRef, type RefObject } from 'react'
import './App.scss'
import eventsJson from './assets/events.json';
import { createPortal } from "react-dom";

// since this project is fairly small and not fetching data, I will define/manage state here at the 'top' level instead of creating extra files for state management as we would likely do in a much larger (or more complex) project

type Event = {
  name: string,
  time: Date,
  location: string,
  image: string,
  category: string,
  pinned: boolean
};

const loremIpsum = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."

const initialEvents = eventsJson.map((event) => {
  const newEvent: Event = {
    ...event,
    time: new Date(event.time),
    pinned: false
  }
  return newEvent;
});

function CalendarDateWidget(props: {date: Date, size: 'small' | 'large'}) {
  return (
    <div className={`calendar-date-widget ${props.size}`}>
      <span className="color-bar"></span>
        <p className="month">{props.date.toLocaleString('default', { month: 'short' })}</p>
        <p className="day">{props.date.getDate()}</p>
    </div>
  )
}

function EventListItem(props: {event: Event, onItemClick: () => void}) {
  const event = props.event;

  return (
    <>
    <button className={"event-list-item" + (event.pinned ? ' pinned' : '')} onClick={() => props.onItemClick()}>
      <img src={event.image} alt={event.name}></img>
      <div className="event-details">
        <h3>{event.name}</h3>
        <p>{event.time.toLocaleString()}</p>
        <p>{event.location}</p>
      </div>
      <CalendarDateWidget date={event.time} size="large"></CalendarDateWidget>
      <div className="pin-icon">
        <span className="material-symbols--push-pin-outline svg-icon"></span>
      </div>
    </button>
    </>
  )
}

type EventDetailsModalProps = {
  id: string,
  onClose: () => void,
  event: Event,
  onEventPin: (event: Event) => void,
  show: boolean,
};

const EventDetailsModal = forwardRef<HTMLDialogElement, EventDetailsModalProps>(
  function EventDetailsModal({ id, onClose, event, onEventPin, show }, ref) {
    useEffect(() => {
      const dialog = (ref as RefObject<HTMLDialogElement>)?.current;
      if (dialog) {
        if (show) {
          dialog.showModal();
        } else {
          dialog.close();
        }
      }
    }, [show, ref]);

    return (
        <dialog id={id} ref={ref} className="event-details-modal" onClose={onClose}>
          <img src={event.image} alt={event.name} height={328} width={568}></img>
          <div className="actions">
            <button className="base pin" onClick={() => onEventPin(event)}>
              {event.pinned ? 
                <span className="label"><span className="material-symbols--push-pin svg-icon"></span> Unpin</span>
                :
                <span className="label"><span className="material-symbols--push-pin-outline svg-icon"></span> Pin</span>
              }
            </button>
            <button className="base icon close" onClick={onClose} aria-label="Close Icon Button"><span className="material-symbols--close-small-rounded">close</span></button>
          </div>
          <div className="event-info">
            <div className="event-header">
              <CalendarDateWidget date={event.time} size="large"></CalendarDateWidget>
              <div className="event-details">
                <h1>{event.name}</h1>
                <p>{event.time.toLocaleString()}</p>
                <p>{event.location}</p>
              </div>
            </div>
            <div className="event-description">
              <p>{loremIpsum}</p>
            </div>
          </div>
          <div className="modal-footer">
            <button className="base done" onClick={onClose}>Done</button>
          </div>
        </dialog>
    )
  }
);

function App() {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const currentSelectedEvent = events.find(e => e.name === selectedEvent?.name) || null;

  const pinnedEvents = events.filter((event) => event.pinned);

  useEffect(() => {
    console.log('events', events);
    console.log('pinned events', pinnedEvents);
  }, [events, pinnedEvents]);
  
  function handlePinEvent(event: Event) {
    console.log('pin event', event);
    const newEvents = events.map((e) => {
      if (e.name === event.name) {
        return {...e, pinned: !e.pinned}
      }
      return e;
    });
    setEvents(newEvents);
  }

  function handleEventClick(event: Event) {
    console.log('set selected event', event);
    setSelectedEvent(event);
  }

  

  return (
    <>
    <div className="page-grid">
      <div className="page-header full-width">
        <h1>Welcome back!</h1>
      </div>
      <div className="content">
        <h1>My Events</h1>
        { pinnedEvents?.length > 0 && 
          <div className="pinned-events">
            <h2>Pinned</h2>
            <div className="event-list pinned-list">
              { 
                pinnedEvents.map((event) => 
                  <EventListItem onItemClick={() => handleEventClick(event)} event={event} key={event.name} ></EventListItem>
              )}
            </div>
          </div>
        }
        <div className="events">
          <h2>Events</h2>
          <div className="event-list">
            { events &&
              events.map((event) => 
                <EventListItem onItemClick={() => handleEventClick(event)} event={event} key={event.name} ></EventListItem>
            )}
          </div>
        </div>
      </div>
    </div>
    { currentSelectedEvent && createPortal( // Render the modal via portal if an event is selected
      <EventDetailsModal id="eModal" ref={dialogRef} onEventPin={handlePinEvent} event={currentSelectedEvent} show={!!currentSelectedEvent} onClose={() => setSelectedEvent(null)}></EventDetailsModal>,
      document.body as HTMLElement
    )}
    </>
  )
}

export default App
