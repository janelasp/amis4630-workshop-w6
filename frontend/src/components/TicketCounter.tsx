import { useState } from "react";

interface TicketCounterProps {
  eventTitle: string;
  availableTickets: number;
}
export function TicketCounter({ eventTitle, availableTickets }: TicketCounterProps) {
  const [ticketCount, setTicketCount] = useState(0);

  const increment = () => {
    if (ticketCount < availableTickets) {
      setTicketCount(ticketCount + 1);
    }
  };

  const decrement = () => {
    if (ticketCount > 0) {
      setTicketCount(ticketCount - 1);
    }
  }
  
  return (
    <div>
      <h3>{eventTitle}</h3>
      <p>Available Tickets: {availableTickets}</p>
      <p>Selected Tickets: {ticketCount}</p>
      <button onClick={decrement} disabled={ticketCount === 0}>-</button>
      <button onClick={increment} disabled={ticketCount === availableTickets}>+</button>

      {ticketCount >  0 && (
        <p>{ticketCount} ticket(s) selected for {eventTitle}.</p>
      )}
    </div>
  );
}
