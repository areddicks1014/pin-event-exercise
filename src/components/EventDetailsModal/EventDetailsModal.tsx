import { forwardRef, useEffect, type RefObject } from "react";
import CalendarDateWidget from "../CalendarDateWidget/CalendarDateWidget";
import type { EventItem } from "../../App";
import "./EventDetailsModal.scss";

const loremIpsum = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."

type EventDetailsModalProps = {
  id: string,
  onClose: () => void,
  event: EventItem,
  onEventPin: (event: EventItem) => void,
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
          <span className="event-category-chip">{event.category}</span>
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
                <h1 className="name">{event.name}</h1>
                <p className="date">{event.time.toLocaleString()}</p>
                <p className="location">{event.location}</p>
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

export default EventDetailsModal;