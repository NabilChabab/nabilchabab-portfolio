import { api } from "@/admin/api";
import Avatar from "@/admin/Avatar";
import { useAdmin } from "@/admin/context";
import {
  contactLink,
  downloadCsv,
  formatAgo,
  formatContact,
  formatDate,
  monthKey,
  monthName,
  parsePeople,
} from "@/admin/helpers";
import { Chip, StatusMenu, StatusPicker } from "@/admin/Status";
import {
  AddButton,
  Editor,
  Empty,
  Field,
  PageHeader,
  ToolButton,
} from "@/admin/ui";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { PEOPLE, TONES } from "@/config/people";
import { Copy, Download, ListPlus, Mail, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const TypeSelect = ({ value, onChange }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)}>
    {Object.entries(PEOPLE).map(([type, { label }]) => (
      <option key={type} value={type}>
        {label}
      </option>
    ))}
  </select>
);

/** Opens WhatsApp or an email. Nothing when the contact is neither. */
const ContactButton = ({ person, label }) => {
  const link = contactLink(person.contact);
  if (!link) return null;
  const isMail = link.startsWith("mailto:");
  const text = isMail ? "Write an email" : "Open WhatsApp";
  const Icon = isMail ? Mail : WhatsAppIcon;
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label ? undefined : `${text}: ${person.name}`}
      title={label ? undefined : text}
      className={label ? "btn btn-whatsapp" : "admin-icon-button"}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
      {label && text}
    </a>
  );
};

/** Paid or not this month, for the students. One click changes it. */
const PaidButton = ({ person }) => {
  const { changePerson } = useAdmin();
  const month = monthKey();
  const paid = person.paid.includes(month);
  // Nobody owes me a month before they start or after they stop
  if (!paid && person.status !== "Active") return null;
  return (
    <button
      type="button"
      aria-pressed={paid}
      aria-label={`${person.name} paid ${monthName(month)}`}
      onClick={() =>
        changePerson(
          person,
          {
            paid: paid
              ? person.paid.filter((item) => item !== month)
              : [...person.paid, month],
          },
          paid ? "Marked as not paid." : "Marked as paid.",
        )
      }
      className="chip-status chip-button"
      data-tone={paid ? "green" : "off"}
    >
      {paid ? "Paid" : "Not paid"}
    </button>
  );
};

const Status = ({ person }) => {
  const { changePerson } = useAdmin();
  return (
    <StatusMenu
      person={person}
      onChange={(status) =>
        changePerson(person, { status }, `${person.name}: ${status}.`)
      }
    />
  );
};

const Name = ({ person }) => (
  <span className="flex min-w-0 items-center gap-2">
    <span className="truncate font-semibold text-fg">{person.name}</span>
    {!person.seen && <span className="admin-new">New</span>}
  </span>
);

const PeopleTable = ({ people, type, onOpen }) => (
  <div className="admin-table-box">
    <table className="admin-table">
      <thead>
        <tr>
          <th scope="col">Person</th>
          {!type && <th scope="col">List</th>}
          <th scope="col">Status</th>
          {type === "student" && <th scope="col">{monthName(monthKey())}</th>}
          <th scope="col" className="w-full">
            Notes
          </th>
          <th scope="col">Added</th>
          <th scope="col">
            <span className="sr-only">Contact</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {people.map((person) => (
          <tr key={person.id}>
            <td>
              {/* Its ::after covers the row, so the whole row opens the person */}
              <button
                type="button"
                onClick={() => onOpen(person.id)}
                className="admin-open flex w-48 items-center xl:w-60 gap-3 text-left"
              >
                <Avatar name={person.name} />
                <span className="min-w-0">
                  <Name person={person} />
                  <span className="block truncate text-sm text-muted">
                    {formatContact(person.contact)}
                  </span>
                </span>
              </button>
            </td>
            {!type && (
              <td className="text-muted-soft">{PEOPLE[person.type].label}</td>
            )}
            <td>
              <Status person={person} />
            </td>
            {type === "student" && (
              <td>
                <PaidButton person={person} />
              </td>
            )}
            <td>
              <span className="line-clamp-2 text-sm text-muted">
                {person.notes}
              </span>
            </td>
            <td className="text-sm text-muted">
              {formatAgo(person.created_at)}
            </td>
            <td>
              <ContactButton person={person} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const PeopleCards = ({ people, type, onOpen }) => (
  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
    {people.map((person) => (
      <li key={person.id} className="admin-card">
        <button
          type="button"
          onClick={() => onOpen(person.id)}
          className="admin-open flex w-full items-center gap-3 text-left"
        >
          <Avatar name={person.name} size="admin-avatar-big" />
          <span className="min-w-0">
            <Name person={person} />
            <span className="block truncate text-sm text-muted">
              {formatContact(person.contact)}
            </span>
          </span>
        </button>
        {person.notes && (
          <p className="mt-3 line-clamp-2 text-sm text-muted-soft">
            {person.notes}
          </p>
        )}
        <p className="mt-3 text-sm text-muted">
          {type ? "Added" : `${PEOPLE[person.type].label}, added`}{" "}
          {formatAgo(person.created_at)}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <Status person={person} />
          {person.type === "student" && <PaidButton person={person} />}
          <span className="ml-auto">
            <ContactButton person={person} />
          </span>
        </div>
      </li>
    ))}
  </ul>
);

const useIsWide = () => {
  const [query] = useState(() => window.matchMedia("(min-width: 1024px)"));
  const [wide, setWide] = useState(query.matches);
  useEffect(() => {
    const update = () => setWide(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [query]);
  return wide;
};

/** What the person sent, last first, then when they were added. */
const History = ({ person }) => {
  const { id, source, created_at: added } = person;
  const [answers, setAnswers] = useState([]);
  const { markSeen } = useAdmin();

  useEffect(() => {
    let active = true;
    api("GET", `people/${id}`).then((answer) => {
      if (!active || !answer.ok) return;
      setAnswers(answer.answers);
      markSeen(id);
    });
    return () => {
      active = false;
    };
  }, [id, markSeen]);

  return (
    <section>
      <h3 className="text-sm font-medium text-fg">History</h3>
      <ol className="admin-history">
        {answers.map((sent) => (
          <li key={sent.created_at}>
            <p className="font-semibold text-fg">
              Sent the form “{sent.form}”
              <span className="font-normal text-muted">
                , {formatDate(sent.created_at)}
              </span>
            </p>
            <dl className="mt-2 grid gap-2">
              {sent.answers.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="whitespace-pre-line break-words text-fg">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
        {/* A form adds the person by itself: it is already in the list */}
        {(source === "Imported" || source === "Added by me") && (
          <li>
            <p className="font-semibold text-fg">
              {source === "Imported" ? "Added from a list" : "Added by you"}
              <span className="font-normal text-muted">
                , {formatDate(added)}
              </span>
            </p>
          </li>
        )}
      </ol>
    </section>
  );
};

const PersonEditor = ({ person, type, onClose }) => {
  const { save, notify } = useAdmin();
  const [draft, setDraft] = useState(
    person ?? {
      type,
      status: PEOPLE[type].statuses[0],
      name: "",
      contact: "",
      notes: "",
      paid: [],
    },
  );
  const set = (values) => setDraft((old) => ({ ...old, ...values }));
  const months = [-2, -1, 0, 1].map(monthKey);

  return (
    <Editor
      title={person?.name ?? "New person"}
      header={
        <div className="flex min-w-0 items-center gap-4">
          <Avatar name={draft.name || "?"} size="admin-avatar-huge" />
          <div className="min-w-0">
            <h2 className="truncate text-xl font-semibold text-fg">
              {draft.name || "New person"}
            </h2>
            <div className="mt-1 flex items-center gap-2 text-sm text-muted">
              <Chip tone={TONES[draft.status]}>{draft.status}</Chip>
              {PEOPLE[draft.type].label}
            </div>
          </div>
        </div>
      }
      onClose={onClose}
      onSave={() =>
        person
          ? save("PUT", `people/${person.id}`, draft)
          : save("POST", "people", draft)
      }
      onDelete={person && (() => save("DELETE", `people/${person.id}`))}
    >
      <div className="grid gap-6">
        {person && (
          <div className="btn-row">
            <ContactButton person={person} label />
            <button
              type="button"
              data-safe
              className="btn btn-ghost"
              onClick={() =>
                navigator.clipboard.writeText(person.contact).then(
                  () => notify("Contact copied."),
                  () => notify("The contact was not copied."),
                )
              }
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              Copy contact
            </button>
          </div>
        )}
        <StatusPicker
          type={draft.type}
          value={draft.status}
          onChange={(status) => set({ status })}
        />
        {draft.type === "student" && (
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-fg">
              Months paid
            </legend>
            <div className="flex flex-wrap gap-2">
              {months.map((month) => {
                const paid = draft.paid.includes(month);
                return (
                  <label key={month} className="chip-choice">
                    <input
                      type="checkbox"
                      checked={paid}
                      onChange={() =>
                        set({
                          paid: paid
                            ? draft.paid.filter((item) => item !== month)
                            : [...draft.paid, month],
                        })
                      }
                      className="sr-only"
                    />
                    <span
                      className="chip-status"
                      data-tone={paid ? "green" : "off"}
                    >
                      {monthName(month)}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name">
            <input
              required
              maxLength={80}
              value={draft.name}
              onChange={(e) => set({ name: e.target.value })}
            />
          </Field>
          <Field label="WhatsApp or email">
            <input
              required
              maxLength={120}
              value={draft.contact}
              onChange={(e) => set({ contact: e.target.value })}
            />
          </Field>
          <Field label="List" className="sm:col-span-2">
            <TypeSelect
              value={draft.type}
              onChange={(next) =>
                set({ type: next, status: PEOPLE[next].statuses[0] })
              }
            />
          </Field>
        </div>
        <Field label="My notes" hint="Only you see them.">
          <textarea
            rows={4}
            maxLength={5000}
            value={draft.notes}
            onChange={(e) => set({ notes: e.target.value })}
          />
        </Field>
        {person && <History person={person} />}
      </div>
    </Editor>
  );
};

const ImportEditor = ({ type: firstType, onClose }) => {
  const { save } = useAdmin();
  const [type, setType] = useState(firstType);
  const [text, setText] = useState("");
  const { people, wrong } = parsePeople(text);

  return (
    <Editor
      title="Paste a list"
      saveLabel={people.length ? `Add ${people.length} people` : "Add"}
      onClose={onClose}
      onSave={() =>
        people.length
          ? save(
              "POST",
              "people/import",
              { type, people },
              ({ added, skipped }) =>
                `${added} added${skipped ? `, ${skipped} already there` : ""}.`,
            )
          : { ok: false, error: "Paste at least one name with a contact." }
      }
    >
      <div className="grid gap-5">
        <Field label="List">
          <TypeSelect value={type} onChange={setType} />
        </Field>
        <Field
          label="People"
          hint="One person per line: the name, then the number or the email."
        >
          <textarea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={"Name, 06 00 00 00 00\nName, name@example.com"}
          />
        </Field>
        {wrong.length > 0 && (
          <p className="text-fg">
            No contact found in: {wrong.slice(0, 5).join("; ")}
            {wrong.length > 5 && ` and ${wrong.length - 5} more`}. These lines
            will not be added.
          </p>
        )}
      </div>
    </Editor>
  );
};

/** The chosen tab can be outside of the screen on a phone. */
const showTab = (tab) => {
  const row = tab?.parentElement;
  if (row)
    row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
};

const SORTS = {
  newest: ["Newest first", (a, b) => b.created_at - a.created_at],
  name: ["Name", (a, b) => a.name.localeCompare(b.name)],
  status: [
    "Status",
    (a, b) =>
      a.type.localeCompare(b.type) ||
      PEOPLE[a.type].statuses.indexOf(a.status) -
        PEOPLE[b.type].statuses.indexOf(b.status),
  ],
};

const People = () => {
  const { data } = useAdmin();
  const wide = useIsWide();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  // null, "new", "import" or the id of a person
  const [open, setOpen] = useState(params.get("open"));
  const type = Object.hasOwn(PEOPLE, params.get("type") ?? "")
    ? params.get("type")
    : null;
  const status = type && params.get("status");
  const onlyNew = params.get("show") === "new";
  const person = data.people.find(({ id }) => id === open);

  const inTab = data.people.filter(
    (p) => (!type || p.type === type) && (!onlyNew || !p.seen || p.id === open),
  );
  const words = search.trim().toLowerCase();
  const shown = inTab
    .filter(
      (p) =>
        (!status || p.status === status) &&
        (!words ||
          `${p.name} ${p.contact} ${formatContact(p.contact)} ${p.status} ${p.notes}`
            .toLowerCase()
            .includes(words)),
    )
    .sort(SORTS[sort][1]);

  const tabs = [
    ["All", {}, !type && !onlyNew, data.people.length],
    [
      "To read",
      { show: "new" },
      onlyNew,
      data.people.filter((p) => !p.seen).length,
    ],
    ...Object.entries(PEOPLE).map(([key, { label }]) => [
      label,
      { type: key },
      type === key,
      data.people.filter((p) => p.type === key).length,
    ]),
  ];

  const close = () => {
    setOpen(null);
    if (params.has("open")) setParams({}, { replace: true });
  };
  const View = wide ? PeopleTable : PeopleCards;

  return (
    <>
      <PageHeader title="People">
        <ToolButton
          icon={Download}
          disabled={!shown.length}
          onClick={() => downloadCsv(shown, `${type ?? "people"}.csv`)}
        >
          Export
        </ToolButton>
        <ToolButton icon={ListPlus} onClick={() => setOpen("import")}>
          Paste a list
        </ToolButton>
        <AddButton onClick={() => setOpen("new")}>Add</AddButton>
      </PageHeader>

      <div className="admin-tabs">
        {tabs.map(([label, next, active, count]) => (
          <button
            key={label}
            type="button"
            aria-pressed={active}
            ref={active ? showTab : undefined}
            onClick={() => setParams(next)}
            className="admin-tab"
          >
            {label} <span className="opacity-70">{count}</span>
          </button>
        ))}
      </div>

      <div className="my-4 flex gap-2 sm:gap-3">
        <label className="admin-search">
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search people"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <select
          aria-label="Order"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="admin-sort"
        >
          {Object.entries(SORTS).map(([key, [label]]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {type && (
        <div className="mb-4 flex flex-wrap gap-2">
          {PEOPLE[type].statuses.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={status === item}
              onClick={() =>
                setParams(status === item ? { type } : { type, status: item })
              }
              className="chip-status chip-button"
              data-tone={!status || status === item ? TONES[item] : "off"}
            >
              {item} {inTab.filter((p) => p.status === item).length}
            </button>
          ))}
        </div>
      )}

      {shown.length ? (
        <View people={shown} type={type} onOpen={setOpen} />
      ) : (
        <Empty>
          {words
            ? "Nobody matches your search."
            : onlyNew
              ? "You read everything."
              : "Nobody here yet."}
        </Empty>
      )}

      {open === "import" && (
        <ImportEditor type={type ?? "workshop"} onClose={close} />
      )}
      {open === "new" && (
        <PersonEditor type={type ?? "student"} onClose={close} />
      )}
      {person && (
        <PersonEditor key={person.id} person={person} onClose={close} />
      )}
    </>
  );
};

export default People;
