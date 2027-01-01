import { PEOPLE, TONES } from "@/config/people";
import { Check, ChevronDown } from "lucide-react";
import { useId, useRef } from "react";

export const Chip = ({ tone = "gray", children }) => (
  <span className="chip-status" data-tone={tone}>
    {children}
  </span>
);

/** A chip that opens the list of statuses. Changes at once. */
export const StatusMenu = ({ person, onChange }) => {
  const id = useId();
  const button = useRef(null);
  const menu = useRef(null);
  const { statuses } = PEOPLE[person.type];

  const open = () => {
    const list = menu.current;
    list.showPopover();
    // Under the chip, or above it at the bottom of the screen
    const from = button.current.getBoundingClientRect();
    const { offsetHeight: height, offsetWidth: width } = list;
    const below = from.bottom + 6;
    const top =
      below + height < window.innerHeight - 8 ? below : from.top - height - 6;
    list.style.top = `${Math.max(8, top)}px`;
    list.style.left = `${Math.max(8, Math.min(from.left, window.innerWidth - width - 8))}px`;
    list.querySelector('[aria-checked="true"]').focus();
  };

  const close = () => {
    menu.current.hidePopover();
    button.current.focus();
  };

  const handleKeys = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (e.key === "Tab") close();
    if (!step) return;
    e.preventDefault();
    const options = [...menu.current.children];
    const next = options.indexOf(document.activeElement) + step;
    options[(next + options.length) % options.length].focus();
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-controls={id}
        aria-label={`Status of ${person.name}: ${person.status}`}
        onClick={open}
        className="chip-status chip-button"
        data-tone={TONES[person.status]}
      >
        {person.status}
        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <div
        ref={menu}
        id={id}
        role="menu"
        popover="auto"
        tabIndex={-1}
        onKeyDown={handleKeys}
        className="status-menu"
      >
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            role="menuitemradio"
            aria-checked={status === person.status}
            onClick={() => {
              close();
              if (status !== person.status) onChange(status);
            }}
          >
            <Chip tone={TONES[status]}>{status}</Chip>
            {status === person.status && (
              <Check className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ))}
      </div>
    </>
  );
};

/** All the statuses as chips, the chosen one in color. For the windows. */
export const StatusPicker = ({ type, value, onChange }) => {
  const name = useId();
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-fg">Status</legend>
      <div className="flex flex-wrap gap-2">
        {PEOPLE[type].statuses.map((status) => (
          <label key={status} className="chip-choice">
            <input
              type="radio"
              name={name}
              checked={value === status}
              onChange={() => onChange(status)}
              className="sr-only"
            />
            <span
              className="chip-status"
              data-tone={value === status ? TONES[status] : "off"}
            >
              {status}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};
