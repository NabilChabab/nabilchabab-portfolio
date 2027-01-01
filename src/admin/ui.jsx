import { errorText } from "@/admin/api";
import { useAdmin } from "@/admin/context";
import { Chip } from "@/admin/Status";
import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export const PageHeader = ({ title, lead, children }) => (
  <header className="mb-5 sm:mb-6">
    <div className="flex items-center justify-between gap-3">
      <h1 className="font-display text-4xl text-fg max-[359px]:text-3xl sm:text-5xl">
        {title}
      </h1>
      <div className="flex gap-2">{children}</div>
    </div>
    {lead && <p className="mt-2 max-w-xl text-muted">{lead}</p>}
  </header>
);

/** A second button of a page. Only its icon on a phone. */
export const ToolButton = ({ icon: Icon, children, ...props }) => (
  <button
    type="button"
    className="btn btn-ghost justify-center max-sm:w-11 max-sm:px-0"
    {...props}
  >
    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
    <span className="max-sm:sr-only">{children}</span>
  </button>
);

export const AddButton = ({ children, ...props }) => (
  <button type="button" className="btn btn-primary max-[359px]:px-3" {...props}>
    <Plus className="h-4 w-4" aria-hidden="true" />
    {children}
  </button>
);

export const Empty = ({ children }) => (
  <p className="rounded-2xl border border-dashed border-hairline-strongest p-8 text-center text-muted">
    {children}
  </p>
);

export const Field = ({ label, hint, className = "", children }) => (
  <label className={`field ${className}`}>
    {label}
    {children}
    {hint && (
      <span className="mt-1.5 block text-sm font-normal text-muted">
        {hint}
      </span>
    )}
  </label>
);

export const Check = ({ label, checked, onChange }) => (
  <label className="flex min-h-11 cursor-pointer items-center gap-3 text-fg">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="admin-check"
    />
    {label}
  </label>
);

/** Asks once more before it deletes. */
const DeleteButton = ({ onDelete, disabled }) => {
  const [sure, setSure] = useState(false);
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => (sure ? onDelete() : setSure(true))}
      onBlur={() => setSure(false)}
      className="btn admin-danger"
    >
      {sure ? "Delete for good?" : "Delete"}
    </button>
  );
};

/**
 * A window to edit something. onSave and onDelete resolve to { ok, error };
 * the window closes itself when they work. preview can have its own form, so it
 * stays outside of the one that saves. header replaces the title.
 */
export const Editor = ({
  title,
  onClose,
  onSave,
  onDelete,
  saveLabel = "Save",
  wide,
  header,
  preview,
  children,
}) => {
  const ref = useRef(null);
  const formId = useId();
  const changed = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const close = () => {
    if (!changed.current || window.confirm("Close without saving?")) onClose();
  };
  const run = async (action) => {
    setBusy(true);
    setError("");
    const answer = await action();
    setBusy(false);
    if (answer.ok) onClose();
    else setError(errorText(answer.error));
  };

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      className={`admin-dialog ${wide ? "admin-dialog-wide" : ""}`}
    >
      <div className="flex max-h-[inherit] flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3 sm:px-7">
          {header ?? (
            <h2 className="truncate text-xl font-semibold text-fg">{title}</h2>
          )}
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="admin-icon-button -mr-2"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="grow overflow-y-auto px-5 py-6 sm:px-7">
          <form
            id={formId}
            onSubmit={(e) => {
              e.preventDefault();
              run(onSave);
            }}
            onChange={() => (changed.current = true)}
            onClick={(e) => {
              // Images and questions are added with buttons
              if (e.target.closest("button:not([data-safe])")) {
                changed.current = true;
              }
            }}
          >
            {children}
          </form>
          {preview}
        </div>
        <div className="admin-dialog-end">
          <button
            type="submit"
            form={formId}
            disabled={busy}
            className="btn btn-primary disabled:opacity-60"
          >
            {busy ? "Saving..." : saveLabel}
          </button>
          {onDelete && (
            <DeleteButton disabled={busy} onDelete={() => run(onDelete)} />
          )}
          <p role="alert" className="admin-error">
            {error}
          </p>
        </div>
      </div>
    </dialog>
  );
};

export const Published = ({ on }) => (
  <Chip tone={on ? "green" : "gray"}>{on ? "On the site" : "Hidden"}</Chip>
);

/** A list of things on the site, with arrows to change their order. */
export const ItemList = ({ items, onOpen, describe }) => {
  const { data, save } = useAdmin();

  const move = (index, step) => {
    const ids = items.map(({ id }) => id);
    [ids[index], ids[index + step]] = [ids[index + step], ids[index]];
    const others = data.items
      .filter(({ id }) => !ids.includes(id))
      .map(({ id }) => id);
    save("POST", "items/order", { ids: [...ids, ...others] });
  };

  return (
    <ul className="admin-list">
      {items.map((item, index) => {
        const { title, detail, isNew, avatar } = describe(item);
        return (
          <li key={item.id} className="flex items-center pr-2 sm:pr-4">
            <button
              type="button"
              onClick={() => onOpen(item)}
              className="admin-row"
            >
              {avatar}
              <span className="min-w-0 grow">
                <span className="flex items-center gap-2 font-semibold text-fg">
                  <span className="truncate">{title}</span>
                  {isNew && <span className="admin-new">New</span>}
                </span>
                <span className="block truncate text-sm text-muted">
                  {detail}
                </span>
              </span>
              <Published on={item.published} />
            </button>
            {[
              [-1, "up", ArrowUp, index === 0],
              [1, "down", ArrowDown, index === items.length - 1],
            ].map(([step, name, Icon, disabled]) => (
              <button
                key={name}
                type="button"
                disabled={disabled}
                onClick={() => move(index, step)}
                aria-label={`Move ${title} ${name}`}
                className="admin-icon-button"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </button>
            ))}
          </li>
        );
      })}
    </ul>
  );
};
