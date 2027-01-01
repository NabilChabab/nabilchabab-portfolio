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
import { Testimonial } from "@/components/CustomSections";
import { useState } from "react";

const NEW = { name: "", role: "", text: "", photo: "", consent: false };

const TestimonialEditor = ({ item, onClose }) => {
  const { data, save } = useAdmin();
  const [draft, setDraft] = useState({ ...NEW, ...item.data });
  const [published, setPublished] = useState(item.published ?? false);
  const set = (values) => setDraft((old) => ({ ...old, ...values }));
  const body = { kind: "testimonial", data: draft, published };
  const images = Object.fromEntries(data.images.map((i) => [i.id, i]));

  return (
    <Editor
      title={item.data?.name ?? "New testimonial"}
      onClose={onClose}
      onSave={() =>
        item.id
          ? save("PUT", `items/${item.id}`, body)
          : save("POST", "items", body)
      }
      onDelete={item.id && (() => save("DELETE", `items/${item.id}`))}
    >
      <div className="grid gap-5">
        <Field label="Their words" hint="Exactly what they wrote.">
          <textarea
            required
            rows={4}
            maxLength={1000}
            value={draft.text}
            onChange={(e) => set({ text: e.target.value })}
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name">
            <input
              required
              maxLength={80}
              value={draft.name}
              onChange={(e) => set({ name: e.target.value })}
            />
          </Field>
          <Field label="Who they are">
            <input
              maxLength={120}
              placeholder="Student at ISTA"
              value={draft.role}
              onChange={(e) => set({ role: e.target.value })}
            />
          </Field>
        </div>
        <ImagePicker
          label="Photo (optional)"
          max={1}
          value={draft.photo ? [draft.photo] : []}
          onChange={([photo = ""]) => set({ photo })}
        />
        <div>
          <Check
            label="They said yes to show their words and name"
            checked={draft.consent}
            onChange={(consent) => set({ consent })}
          />
          <Check
            label="Show it on the site"
            checked={published}
            onChange={setPublished}
          />
        </div>
        {draft.text && draft.name && (
          <Testimonial item={draft} images={images} />
        )}
      </div>
    </Editor>
  );
};

const Testimonials = () => {
  const { data } = useAdmin();
  const [open, setOpen] = useState(null);
  const items = data.items.filter(({ kind }) => kind === "testimonial");
  return (
    <>
      <PageHeader
        title="Testimonials"
        lead="They appear in the testimonials section of the home page. You can move or rename it in Sections."
      >
        <AddButton onClick={() => setOpen({})}>Add</AddButton>
      </PageHeader>
      {items.length ? (
        <ItemList
          items={items}
          onOpen={setOpen}
          describe={({ data: { name, text } }) => ({
            title: name,
            detail: text,
          })}
        />
      ) : (
        <Empty>
          No testimonials yet. Ask your students after the workshop: two
          sentences are enough.
        </Empty>
      )}
      {open && <TestimonialEditor item={open} onClose={() => setOpen(null)} />}
    </>
  );
};

export default Testimonials;
