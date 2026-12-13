import Icon from "./Icon";
import { bookingUrl } from "../services/data";

export default function Appointment() {
  return (
    <aside className="container appointment-wrap" aria-label="Book a conversation"><div className="appointment-card"><div className="appointment-icon"><Icon name="calendar" size={28} /></div><div><p className="eyebrow">SOME THINGS ARE BETTER OVER A CALL</p><h2>Let’s put a little time on the calendar.</h2><p>Have an idea in mind? Pick a time and let’s talk it through.</p></div><a className="button button-dark" href={bookingUrl} target="_blank" rel="noopener noreferrer">Book a conversation <Icon size={18} /></a></div></aside>
  );
}
