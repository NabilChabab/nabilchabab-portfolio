/** Invisible field for robots. api/contact.js ignores forms that fill it in. */
const HoneypotField = (props) => (
  <input
    type="text"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    aria-hidden="true"
    className="absolute -left-[9999px] h-px w-px opacity-0"
    {...props}
  />
);

export default HoneypotField;
