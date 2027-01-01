import { useAdmin } from "@/admin/context";
import { ImagePicker } from "@/admin/Images";
import {
  AddButton,
  Check,
  Editor,
  Empty,
  Field,
  ItemList,
  PageHeader,
} from "@/admin/ui";
import { SectionView } from "@/components/CustomSections";
import { PLACES } from "@/config/places";
import { useState } from "react";

const TYPES = {
  text: "Text, with an image if you want",
  images: "Images or screens",
  form: "A form",
  testimonials: "Testimonials",
};
const NEW = {
  type: "text",
  place: "home-contact",
  title: "",
  text: "",
  images: [],
  formId: "",
  buttonLabel: "",
  buttonLink: "",
};

const SectionEditor = ({ item, onClose }) => {
  const { data, save } = useAdmin();
  const [draft, setDraft] = useState({ ...NEW, ...item.data });
  const [published, setPublished] = useState(item.published ?? false);
  const set = (values) => setDraft((old) => ({ ...old, ...values }));
  const input = (key) => ({
    value: draft[key],
    onChange: (e) => set({ [key]: e.target.value }),
  });
  const body = { kind: "section", data: draft, published };

  const ofKind = (kind) =>
    data.items
      .filter((other) => other.kind === kind)
      .map(({ id, data: values, published: on }) => ({ id, ...values, on }));
  const forms = ofKind("form");
  const chosenForm = forms.find(({ id }) => id === draft.formId);
  const content = {
    forms,
    testimonials: ofKind("testimonial").filter(({ on }) => on),
    images: Object.fromEntries(data.images.map((i) => [i.id, i])),
  };

  return (
    <Editor
      wide
      title={item.data?.title ?? "New section"}
      onClose={onClose}
      onSave={() =>
        item.id
          ? save("PUT", `items/${item.id}`, body)
          : save("POST", "items", body)
      }
      onDelete={item.id && (() => save("DELETE", `items/${item.id}`))}
      preview={
        draft.title && (
          <div className="mt-6 rounded-2xl border border-hairline">
            <p className="border-b border-hairline px-5 py-2 text-sm text-muted">
              Preview
            </p>
            {/* Looks like the site, but its links and form do nothing */}
            <div inert="" className="admin-preview">
              <SectionView section={draft} content={content} compact preview />
            </div>
          </div>
        )
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="What it shows">
          <select {...input("type")}>
            {Object.entries(TYPES).map(([type, label]) => (
              <option key={type} value={type}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Where">
          <select {...input("place")}>
            {Object.entries(PLACES).map(([place, label]) => (
              <option key={place} value={place}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Title" className="sm:col-span-2">
          <input required maxLength={100} {...input("title")} />
        </Field>
        <Field label="Text (optional)" className="sm:col-span-2">
          <textarea rows={5} maxLength={5000} {...input("text")} />
        </Field>
        {draft.type === "form" && (
          <Field
            label="Form"
            className="sm:col-span-2"
            hint={
              !forms.length
                ? "Create it first in Forms."
                : chosenForm && !chosenForm.on
                  ? "This form is hidden. Turn it on in Forms, or the section stays hidden too."
                  : undefined
            }
          >
            <select {...input("formId")}>
              <option value="">Choose</option>
              {forms.map(({ id, title }) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
          </Field>
        )}
        {(draft.type === "text" || draft.type === "images") && (
          <div className="sm:col-span-2">
            <ImagePicker
              label={draft.type === "text" ? "Image (optional)" : "Images"}
              max={draft.type === "text" ? 1 : 12}
              value={draft.images}
              onChange={(images) => set({ images })}
            />
          </div>
        )}
        <Field label="Button (optional)">
          <input
            maxLength={40}
            placeholder="Book a call"
            {...input("buttonLabel")}
          />
        </Field>
        <Field label="Button link">
          <input
            maxLength={500}
            placeholder="https://... or /training"
            required={Boolean(draft.buttonLabel)}
            {...input("buttonLink")}
          />
        </Field>
        <div className="sm:col-span-2">
          <Check
            label="Show it on the site"
            checked={published}
            onChange={setPublished}
          />
        </div>
      </div>
    </Editor>
  );
};

const Sections = () => {
  const { data } = useAdmin();
  const [open, setOpen] = useState(null);
  const items = data.items.filter(({ kind }) => kind === "section");
  return (
    <>
      <PageHeader
        title="Sections"
        lead="New parts for your pages: a concept, screens, a form. Changes are on the site after about a minute."
      >
        <AddButton onClick={() => setOpen({})}>Add</AddButton>
      </PageHeader>
      {items.length ? (
        <ItemList
          items={items}
          onOpen={setOpen}
          describe={({ data: { title, place } }) => ({
            title,
            detail: PLACES[place] ?? "This place does not exist anymore",
          })}
        />
      ) : (
        <Empty>No sections yet.</Empty>
      )}
      {open && <SectionEditor item={open} onClose={() => setOpen(null)} />}
    </>
  );
};

export default Sections;
