import "./admin.css";
import { api, errorText } from "@/admin/api";
import { AdminContext } from "@/admin/context";
import Forms from "@/admin/Forms";
import Images from "@/admin/Images";
import Login from "@/admin/Login";
import Overview from "@/admin/Overview";
import People from "@/admin/People";
import Sections from "@/admin/Sections";
import Testimonials from "@/admin/Testimonials";
import Loading from "@/components/Loading";
import ThemeToggle from "@/components/ThemeToggle";
import {
  ClipboardList,
  ExternalLink,
  Home,
  Image,
  LayoutTemplate,
  LogOut,
  Quote,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";

const PAGES = [
  ["", "Overview", Home, Overview],
  ["people", "People", Users, People],
  ["testimonials", "Testimonials", Quote, Testimonials],
  ["sections", "Sections", LayoutTemplate, Sections],
  ["forms", "Forms", ClipboardList, Forms],
  ["images", "Images", Image, Images],
];

const Admin = () => {
  // loading, out, in or failed
  const [state, setState] = useState("loading");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef();

  const notify = useCallback((text) => {
    clearTimeout(noticeTimer.current);
    setNotice(text);
    noticeTimer.current = setTimeout(() => setNotice(""), 4000);
  }, []);

  const load = useCallback(async () => {
    const answer = await api("GET", "all");
    if (answer.ok) {
      setData(answer);
      setState("in");
    } else if (answer.status === 401 || answer.error === "database") {
      setState("out");
    } else {
      setError(errorText(answer.error));
      // What is on the screen stays there
      setState((old) => (old === "in" ? old : "failed"));
    }
    return answer.ok;
  }, []);

  useEffect(() => {
    document.title = "Dashboard - Nabil Chabab";
    load();
    return () => clearTimeout(noticeTimer.current);
  }, [load]);

  const save = useCallback(
    async (method, path, body, message = "Saved.") => {
      const answer = await api(method, path, body);
      if (answer.ok) {
        await load();
        notify(typeof message === "function" ? message(answer) : message);
      } else {
        notify(errorText(answer.error));
      }
      return answer;
    },
    [load, notify],
  );

  const markSeen = useCallback(
    (id) =>
      setData((old) => ({
        ...old,
        people: old.people.map((person) =>
          person.id === id ? { ...person, seen: true } : person,
        ),
      })),
    [],
  );

  const context = useMemo(
    () => ({ data, save, notify, markSeen }),
    [data, save, notify, markSeen],
  );

  if (state === "loading") return <Loading />;
  if (state === "out") return <Login onLogin={load} />;
  if (state === "failed") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-5 text-center">
        <p className="text-lg text-fg">{error}</p>
        <button type="button" className="btn btn-primary" onClick={load}>
          Try again
        </button>
      </main>
    );
  }

  const logout = async () => {
    const answer = await api("POST", "logout");
    if (answer.ok || answer.status === 401) setState("out");
    else notify(errorText(answer.error));
  };
  const news = {
    people: data.people.filter((person) => !person.seen).length,
    testimonials: data.items.filter((item) => item.data.isNew).length,
  };

  return (
    <AdminContext.Provider value={context}>
      <div className="admin">
        <nav aria-label="Dashboard" className="admin-nav">
          {PAGES.map(([path, label, Icon]) => (
            <NavLink
              key={label}
              to={`/admin/${path}`}
              end={!path}
              className="admin-nav-link"
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{label}</span>
              {news[path] > 0 && (
                <span className="admin-new">{news[path]}</span>
              )}
            </NavLink>
          ))}
          <div className="admin-nav-end">
            <a href="/" className="admin-icon-button" aria-label="See the site">
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
            </a>
            <ThemeToggle className="min-h-11 min-w-11" />
            <button
              type="button"
              onClick={logout}
              className="admin-icon-button"
              aria-label="Log out"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
        <main className="min-w-0 px-4 pb-24 pt-8 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-5xl">
            <Routes>
              {PAGES.map(([path, label, , Page]) => (
                <Route key={label} path={path} element={<Page />} />
              ))}
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </div>
        </main>
      </div>
      <p role="status" className="admin-notice">
        {notice}
      </p>
    </AdminContext.Provider>
  );
};

export default Admin;
