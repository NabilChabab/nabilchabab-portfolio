import { useEffect, useState } from "react";

const EMPTY = { sections: [], testimonials: [], forms: [], images: {} };
let request;

/** What I published from the dashboard. Empty if the server does not answer. */
const loadContent = () => {
  request ??= fetch("/api/content", { signal: AbortSignal.timeout(8000) })
    .then((response) => (response.ok ? response.json() : EMPTY))
    .then((content) => ({ ...EMPTY, ...content }))
    .catch(() => EMPTY);
  return request;
};

/** null until the answer is here. */
export const useContent = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    let active = true;
    loadContent().then((loaded) => active && setContent(loaded));
    return () => {
      active = false;
    };
  }, []);

  return content;
};
