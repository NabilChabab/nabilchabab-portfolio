import { useAdmin } from "@/admin/context";
import {
  AddButton,
  Check,
  Editor,
  Empty,
  Field,
  ItemList,
  PageHeader,
} from "@/admin/ui";
import { BASE_URL } from "@/config/pages";
import { PEOPLE } from "@/config/people";
import { Copy, Plus, X } from "lucide-react";
import { useState } from "react";

const QUESTIONS = {
  short: "Short answer",
  long: "Long answer",
  choice: "Choices",
};
const NEW = {
  title: "",
  slug: "",
  intro: "",
  button: "Send",
  thanks: "Thank you! I will reply soon.",
  type: "client",
  questions: [],
};

const toSlug = (title) =>
  title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

const QuestionEditor = ({ number, question, onChange, onRemove }) => (
  <fieldset className="grid gap-4 rounded-xl border border-hairline p-4 sm:grid-cols-2">
    <legend className="sr-only">Question {number}</legend>
    <Field label={`Question ${number}`}>
      <input
        required
        maxLength={150}
        value={question.label}
        onChange={(e) => onChange({ label: e.target.value })}
      />
    </Field>
    <Field label="Answer">
      <select
        value={question.type}
        onChange={(e) => onChange({ type: e.target.value })}
      >
        {Object.entries(QUESTIONS).map(([type, label]) => (
          <option key={type} value={type}>
            {label}
          </option>
        ))}
      </select>
    </Field>
    {question.type === "choice" && (
      <Field label="Choices, one per line" className="sm:col-span-2">
        <textarea
          required
          rows={3}
          value={question.options.join("\n")}
          onChange={(e) => onChange({ options: e.target.value.split("\n") })}
        />
      </Field>
    )}
    <Check
      label="They must answer"
      checked={question.required}
      onChange={(required) => onChange({ required })}
    />
    <button
      type="button"
      onClick={onRemove}
      className="btn btn-ghost justify-self-start sm:justify-self-end"
    >
      <X className="h-4 w-4" aria-hidden="true" />
      Remove
    </button>
  </fieldset>
);

const FormEditor = ({ item, onClose }) => {
  const { save, notify } = useAdmin();
  const [draft, setDraft] = useState({ ...NEW, ...item.data });
  const [published, setPublished] = useState(item.published ?? false);
  const set = (values) => setDraft((old) => ({ ...old, ...values }));
  const input = (key) => ({
    value: draft[key],
    onChange: (e) => set({ [key]: e.target.value }),
  });
  const setQuestion = (id, values) =>
    set({
      questions: draft.questions.map((question) =>
        question.id === id ? { ...question, ...values } : question,
      ),
    });
  const body = { kind: "form", data: draft, published };
  const link = `${BASE_URL}/f/${draft.slug}`;

  return (
    <Editor
      wide
      title={item.data?.title ?? "New form"}
      onClose={onClose}
      onSave={() =>
        item.id
          ? save("PUT", `items/${item.id}`, body)
          : save("POST", "items", body)
      }
      onDelete={item.id && (() => save("DELETE", `items/${item.id}`))}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Title">
          <input
            required
            maxLength={100}
            value={draft.title}
            onChange={(e) =>
              set({
                title: e.target.value,
                // The address follows the title until the form is saved
                ...(!item.id && { slug: toSlug(e.target.value) }),
              })
            }
          />
        </Field>
        <Field label="The answers go to">
          <select {...input("type")}>
            {Object.entries(PEOPLE).map(([type, { label }]) => (
              <option key={type} value={type}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Address" hint={link}>
            <input required maxLength={60} {...input("slug")} />
          </Field>
          {item.published && (
            <button
              type="button"
              className="btn btn-ghost mt-3"
              onClick={() =>
                navigator.clipboard.writeText(link).then(
                  () => notify("Link copied."),
                  () => notify("The link was not copied. Select it by hand."),
                )
              }
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              Copy the link
            </button>
          )}
        </div>
        <Field label="Text at the top (optional)" className="sm:col-span-2">
          <textarea rows={3} maxLength={1000} {...input("intro")} />
        </Field>
        <div className="grid gap-4 sm:col-span-2">
          <p className="text-fg">
            The name and the contact are always asked. Add your own questions:
          </p>
          {draft.questions.map((question, index) => (
            <QuestionEditor
              key={question.id}
              number={index + 1}
              question={question}
              onChange={(values) => setQuestion(question.id, values)}
              onRemove={() =>
                set({
                  questions: draft.questions.filter((q) => q !== question),
                })
              }
            />
          ))}
          {draft.questions.length < 15 && (
            <button
              type="button"
              className="btn btn-ghost justify-self-start"
              onClick={() =>
                set({
                  questions: [
                    ...draft.questions,
                    {
                      id: crypto.randomUUID().replaceAll("-", "").slice(0, 8),
                      label: "",
                      type: "short",
                      required: false,
                      options: [],
                    },
                  ],
                })
              }
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add a question
            </button>
          )}
        </div>
        <Field label="Button">
          <input maxLength={40} {...input("button")} />
        </Field>
        <Field label="Message after sending">
          <input maxLength={300} {...input("thanks")} />
        </Field>
        <div className="sm:col-span-2">
          <Check
            label="Open: people can use this form"
            checked={published}
            onChange={setPublished}
          />
        </div>
      </div>
    </Editor>
  );
};

const Forms = () => {
  const { data } = useAdmin();
  const [open, setOpen] = useState(null);
  const items = data.items.filter(({ kind }) => kind === "form");
  return (
    <>
      <PageHeader
        title="Forms"
        lead="Each form has its own link to share. You can also put it on a page with a section."
      >
        <AddButton onClick={() => setOpen({})}>Add</AddButton>
      </PageHeader>
      {items.length ? (
        <ItemList
          items={items}
          onOpen={setOpen}
          describe={({ data: { title, slug } }) => ({
            title,
            detail: `/f/${slug}`,
          })}
        />
      ) : (
        <Empty>
          No forms yet. Your contact, training and workshop forms already work
          without this page.
        </Empty>
      )}
      {open && <FormEditor item={open} onClose={() => setOpen(null)} />}
    </>
  );
};

export default Forms;
