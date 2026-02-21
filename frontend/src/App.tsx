import { events } from "./data/events";
import { EventList } from "./components/EventList";
import { TicketCounter } from "./components/TicketCounter";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>OSU Event Finder</h1>
      <EventList events={events} />

      <hr /> 
      
      <TicketCounter eventTitle="OSU Football Game" availableTickets={100} />
    </div>
  );
}

export default App;
