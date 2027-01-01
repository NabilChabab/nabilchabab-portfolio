import { api } from "@/admin/api";
import { useAdmin } from "@/admin/context";
import {
  contactLink,
  downloadCsv,
  formatDate,
  monthKey,
  monthName,
  parsePeople,
} from "@/admin/helpers";
import { AddButton, Check, Editor, Empty, Field, PageHeader } from "@/admin/ui";
import { PEOPLE } from "@/config/people";
import { Download, ListPlus, MessageCircle } from "lucide-react";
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

const Answers = ({ id }) => {
  const [answers, setAnswers] = useState(null);
  const { markSeen } = useAdmin();

  useEffect(() => {
    let active = true;
    api("GET", `people/${id}`).then((answer) => {
      if (!active) return;
      setAnswers(answer.answers ?? []);
      if (answer.ok) markSeen(id);
    });
    return () => {
      active = false;
    };
  }, [id, markSeen]);

  return answers?.map((sent) => (
    <section
      key={sent.created_at}
      className="rounded-xl border border-hairline p-4"
    >
      <h3 className="font-semibold text-fg">
        {sent.form}, {formatDate(sent.created_at)}
      </h3>
      <dl className="mt-3 space-y-2">
        {sent.answers.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="whitespace-pre-line break-words text-fg">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  ));
};

const PersonEditor = ({ person, type, onClose }) => {
  const { save } = useAdmin();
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
  const link = person && contactLink(person.contact);
  const months = [-1, 0, 1].map(monthKey);

  return (
    <Editor
      title={person?.name ?? "New person"}
      onClose={onClose}
      onSave={() =>
        person
          ? save("PUT", `people/${person.id}`, draft)
          : save("POST", "people", draft)
      }
      onDelete={person && (() => save("DELETE", `people/${person.id}`))}
    >
      <div className="grid gap-5">
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp justify-self-start"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {link.startsWith("mailto:") ? "Write an email" : "Open WhatsApp"}
          </a>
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
          <Field label="List">
            <TypeSelect
              value={draft.type}
              onChange={(next) =>
                set({ type: next, status: PEOPLE[next].statuses[0] })
              }
            />
          </Field>
          <Field label="Status">
            <select
              value={draft.status}
              onChange={(e) => set({ status: e.target.value })}
            >
              {PEOPLE[draft.type].statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </Field>
        </div>
        {draft.type === "student" && (
          <fieldset>
            <legend className="text-sm font-medium text-fg">Paid</legend>
            <div className="flex flex-wrap gap-x-6">
              {months.map((month) => (
                <Check
                  key={month}
                  label={monthName(month)}
                  checked={draft.paid.includes(month)}
                  onChange={(on) =>
                    set({
                      paid: on
                        ? [...draft.paid, month]
                        : draft.paid.filter((item) => item !== month),
                    })
                  }
                />
              ))}
            </div>
          </fieldset>
        )}
        <Field label="My notes" hint="Only you see them.">
          <textarea
            rows={4}
            maxLength={5000}
            value={draft.notes}
            onChange={(e) => set({ notes: e.target.value })}
          />
        </Field>
        {person && <Answers id={person.id} />}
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

const People = () => {
  const { data, save } = useAdmin();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  // null, "new", "import" or the id of a person
  const [open, setOpen] = useState(params.get("open"));
  const type = PEOPLE[params.get("type")] ? params.get("type") : null;
  const onlyNew = params.get("show") === "new";
  const person = data.people.find(({ id }) => id === open);

  const words = search.trim().toLowerCase();
  const shown = data.people.filter(
    (p) =>
      (!type || p.type === type) &&
      (!onlyNew || !p.seen || p.id === open) &&
      (!words ||
        `${p.name} ${p.contact} ${p.status} ${p.notes}`
          .toLowerCase()
          .includes(words)),
  );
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

  return (
    <>
      <PageHeader title="People">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => downloadCsv(shown, `${type ?? "people"}.csv`)}
          disabled={!shown.length}
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Export
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setOpen("import")}
        >
          <ListPlus className="h-4 w-4" aria-hidden="true" />
          Paste a list
        </button>
        <AddButton onClick={() => setOpen("new")}>Add</AddButton>
      </PageHeader>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="-mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {tabs.map(([label, next, active, count]) => (
            <button
              key={label}
              type="button"
              aria-pressed={active}
              onClick={() => setParams(next)}
              className="admin-tab"
            >
              {label} <span className="opacity-70">{count}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label="Search people"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="admin-search"
        />
      </div>

      {shown.length ? (
        <ul className="admin-list">
          {shown.map((p) => (
            <li
              key={p.id}
              className="flex flex-col sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => setOpen(p.id)}
                className="admin-row"
              >
                <span className="min-w-0 grow">
                  <span className="flex items-center gap-2 font-semibold text-fg">
                    <span className="truncate">{p.name}</span>
                    {!p.seen && <span className="admin-new">New</span>}
                  </span>
                  <span className="block truncate text-sm text-muted">
                    {p.contact}, {p.source}
                    {p.type === "student" &&
                      p.paid.includes(monthKey()) &&
                      ", paid this month"}
                  </span>
                </span>
                <span className="shrink-0 text-sm text-muted">
                  {formatDate(p.created_at)}
                </span>
              </button>
              <select
                aria-label={`Status of ${p.name}`}
                value={p.status}
                onChange={(e) =>
                  save("PUT", `people/${p.id}`, {
                    ...p,
                    status: e.target.value,
                  })
                }
                className="admin-status"
              >
                {PEOPLE[p.type].statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>
          {words ? "Nobody matches your search." : "Nobody here yet."}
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
