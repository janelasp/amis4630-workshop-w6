import { Event } from "../types/event";

interface EventCardProps {
    event: Event;
}

export function EventCard({ event }: EventCardProps) {
    const formattedPrice = event.price === 0 ? "Free" : `$${event.price}`;
    return (
        <div>
           <h2>{event.title}</h2> 
           <p>Date: {event.date}</p>
           <p>Location: {event.location}</p>
            <p>Description: {event.description}</p>
           <p>Price: {formattedPrice}</p>
        </div>
    );

}