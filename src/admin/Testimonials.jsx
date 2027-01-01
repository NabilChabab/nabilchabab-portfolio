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
import { BASE_URL } from "@/config/pages";
import { Copy } from "lucide-react";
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
  const { data, notify } = useAdmin();
  const [open, setOpen] = useState(null);
  const copyLink = () =>
    navigator.clipboard.writeText(`${BASE_URL}/review`).then(
      () => notify("Link copied."),
      () => notify(`Copy it by hand: ${BASE_URL}/review`),
    );
  const items = data.items.filter(({ kind }) => kind === "testimonial");
  return (
    <>
      <PageHeader
        title="Testimonials"
        lead="Send your review link to students and clients. Their words wait here, hidden, until you show them on the site."
      >
        <button type="button" className="btn btn-ghost" onClick={copyLink}>
          <Copy className="h-4 w-4" aria-hidden="true" />
          Copy the review link
        </button>
        <AddButton onClick={() => setOpen({})}>Add</AddButton>
      </PageHeader>
      {items.length ? (
        <ItemList
          items={items}
          onOpen={setOpen}
          describe={({ data: { name, text, isNew } }) => ({
            title: name,
            detail: text,
            isNew,
          })}
        />
      ) : (
        <Empty>
          No testimonials yet. Copy your review link and send it to your
          students and clients: two sentences are enough.
        </Empty>
      )}
      {open && <TestimonialEditor item={open} onClose={() => setOpen(null)} />}
    </>
  );
};

export default Testimonials;
