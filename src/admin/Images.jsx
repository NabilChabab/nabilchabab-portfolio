import { useAdmin } from "@/admin/context";
import { prepareImage } from "@/admin/helpers";
import { Editor, Empty, Field, PageHeader } from "@/admin/ui";
import { Upload } from "lucide-react";
import { useState } from "react";

/** onAdded receives the ids of the new images. */
const UploadButton = ({ multiple, onAdded }) => {
  const { save } = useAdmin();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const upload = async (e) => {
    const files = [...e.target.files];
    e.target.value = "";
    setBusy(true);
    setError("");
    const ids = [];
    const failed = [];
    for (const file of files) {
      const image = await prepareImage(file).catch(() => null);
      const alt = file.name.replace(/\.\w+$/, "").replace(/[-_]+/g, " ");
      const answer = image && (await save("POST", "images", { ...image, alt }));
      if (answer?.ok) ids.push(answer.id);
      else failed.push(file.name);
    }
    setBusy(false);
    if (failed.length) {
      setError(
        `Not added: ${failed.join(", ")}. Use a JPG, PNG or WebP image.`,
      );
    }
    if (ids.length) onAdded?.(ids);
  };

  return (
    <div>
      <label className="btn btn-ghost cursor-pointer focus-within:outline focus-within:outline-2">
        <Upload className="h-4 w-4" aria-hidden="true" />
        {busy ? "Adding..." : multiple ? "Add images" : "Add an image"}
        <input
          type="file"
          accept="image/*"
          multiple={multiple}
          disabled={busy}
          onChange={upload}
          className="sr-only"
        />
      </label>
      <p role="alert" className="admin-error mt-2 empty:hidden">
        {error}
      </p>
    </div>
  );
};

/** Choose images from the library. max 1: choosing another one replaces it. */
export const ImagePicker = ({ label, value, onChange, max = 12 }) => {
  const { data } = useAdmin();
  const toggle = (id) => {
    if (value.includes(id)) onChange(value.filter((item) => item !== id));
    else onChange(max === 1 ? [id] : [...value, id].slice(0, max));
  };

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-fg">{label}</legend>
      <UploadButton
        multiple={max > 1}
        onAdded={(ids) =>
          onChange(
            max === 1 ? ids.slice(0, 1) : [...value, ...ids].slice(0, max),
          )
        }
      />
      {data.images.length > 0 && (
        <ul className="mt-3 flex max-h-56 flex-wrap gap-2 overflow-y-auto p-1">
          {data.images.map(({ id, alt }) => {
            const position = value.indexOf(id);
            return (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={position >= 0}
                  aria-label={alt || "Image"}
                  onClick={() => toggle(id)}
                  className="admin-pick"
                >
                  <img src={`/media/${id}`} alt="" loading="lazy" />
                  {position >= 0 && <span>{position + 1}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </fieldset>
  );
};

const ImageEditor = ({ image, onClose }) => {
  const { save } = useAdmin();
  const [alt, setAlt] = useState(image.alt);
  return (
    <Editor
      title="Image"
      onClose={onClose}
      onSave={() => save("PUT", `images/${image.id}`, { alt })}
      onDelete={() => save("DELETE", `images/${image.id}`)}
    >
      <img
        src={`/media/${image.id}`}
        alt={image.alt}
        className="mx-auto max-h-[45vh] rounded-xl"
      />
      <Field
        className="mt-6"
        label="What the image shows"
        hint="For Google and for people who cannot see it."
      >
        <input
          value={alt}
          maxLength={200}
          onChange={(e) => setAlt(e.target.value)}
        />
      </Field>
      <p className="mt-4 text-sm text-muted">
        {image.width} × {image.height}, {Math.round(image.size / 1024)} KB
      </p>
    </Editor>
  );
};

const Images = () => {
  const { data } = useAdmin();
  const [open, setOpen] = useState(null);
  return (
    <>
      <PageHeader
        title="Images"
        lead="Screens, photos and pictures for your sections and testimonials. They are made lighter for you."
      >
        <UploadButton multiple />
      </PageHeader>
      {data.images.length ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {data.images.map((image) => (
            <li key={image.id}>
              <button
                type="button"
                onClick={() => setOpen(image)}
                className="block w-full text-left"
              >
                <img
                  src={`/media/${image.id}`}
                  alt={image.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl border border-hairline object-cover"
                />
                <span className="mt-1.5 block truncate text-sm text-muted">
                  {image.alt || "No description"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>No images yet. Add your first screens.</Empty>
      )}
      {open && <ImageEditor image={open} onClose={() => setOpen(null)} />}
    </>
  );
};

export default Images;
