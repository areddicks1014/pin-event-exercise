import { useState, useRef, useEffect } from 'react'
import './App.scss'
import eventsJson from './assets/events.json';
import { createPortal } from "react-dom";
import EventListItem from './components/EventListItem/EventListItem';
import EventDetailsModal from './components/EventDetailsModal/EventDetailsModal';

// since this project is fairly small and not fetching data, I will define/manage state here at the 'top' level instead of creating extra files for state management as we would likely do in a much larger (or more complex) project

export type EventItem = {
  name: string,
  time: Date,
  location: string,
  image: string,
  category: string,
  pinned: boolean
};

const initialEvents = eventsJson.map((event) => {
  const newEvent: EventItem = {
    ...event,
    time: new Date(event.time),
    pinned: false
  }
  return newEvent;
});

function App() {
  const [events, setEvents] = useState<EventItem[]>(initialEvents);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const currentSelectedEvent = events.find(e => e.name === selectedEvent?.name) || null;

  const pinnedEvents = events.filter((event) => event.pinned);
  const sortedEvents = events.sort((a, b) => a.time.getTime() - b.time.getTime());


  useEffect(() => {
    console.log('events', events);
    console.log('pinned events', pinnedEvents);
  }, [events, pinnedEvents]);
  
  function handlePinEvent(event: EventItem) {
    console.log('pin event', event);
    const newEvents = events.map((e) => {
      if (e.name === event.name) {
        return {...e, pinned: !e.pinned}
      }
      return e;
    });
    setEvents(newEvents);
  }

  function handleEventClick(event: EventItem) {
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
              sortedEvents.sort((a, b) => a.time.getTime() - b.time.getTime()).map((event) => 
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
