import { createContext, useContext } from "react";

/**
 * data: { people, items, images } of the whole dashboard.
 * save(method, path, body, message): changes something, then reads data again.
 *   Resolves to the answer, { ok, error }.
 */
export const AdminContext = createContext(null);
export const useAdmin = () => useContext(AdminContext);
