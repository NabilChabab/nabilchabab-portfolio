/** Paper order ticket, the same one as in the LinkedIn posts. */
const Ticket = ({ title, lines, note, className = "" }) => (
  <div className={`ticket ${className}`}>
    <p className="ticket-title">{title}</p>
    <ul>
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
    {note && <p className="ticket-note">{note}</p>}
  </div>
);

export default Ticket;
