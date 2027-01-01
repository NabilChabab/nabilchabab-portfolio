import { api, errorText } from "@/admin/api";
import avatar from "@/assets/chef.webp";
import { useState } from "react";
import { Link } from "react-router-dom";

const ERRORS = {
  limit: "Too many codes asked. Wait one hour.",
  send: "The email was not sent. Check the SMTP settings on Cloudflare.",
  database: "The database is not connected on Cloudflare yet.",
  expired: "This code is too old or used. Ask for a new one.",
  code: "Wrong code. Look again in the email.",
};
const message = (error) => ERRORS[error] ?? errorText(error);

const Login = ({ onLogin }) => {
  const [login, setLogin] = useState(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (path, body, next) => {
    setBusy(true);
    setError("");
    const answer = await api("POST", path, body);
    setBusy(false);
    if (answer.ok) next(answer);
    else setError(message(answer.error));
  };
  const askCode = () =>
    run("login", {}, ({ id }) => {
      setLogin(id);
      setCode("");
    });

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-10">
      <div className="h-36 w-36 overflow-hidden rounded-full bg-[#ff6a3d]">
        <img
          src={avatar}
          alt=""
          className="mt-3 w-full scale-[1.35] origin-top"
        />
      </div>
      <h1 className="section-title mt-8">Chef only</h1>
      {login ? (
        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault();
            run("login/check", { id: login, code }, onLogin);
          }}
        >
          <label className="field">
            The 8 numbers from your email
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              autoFocus
              maxLength={12}
              className="text-2xl tracking-widest"
            />
          </label>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={busy}
              className="btn btn-primary disabled:opacity-60"
            >
              Open the kitchen
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={askCode}
              className="btn btn-ghost"
            >
              Send a new code
            </button>
          </div>
        </form>
      ) : (
        <>
          <p className="mt-4 text-lg text-muted-soft">
            No password here. I send a code to the inbox of the site, and it
            works for 10 minutes.
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={askCode}
            className="btn btn-primary mt-6 self-start disabled:opacity-60"
          >
            {busy ? "Sending..." : "Send me a code"}
          </button>
        </>
      )}
      <p role="alert" className="admin-error mt-4">
        {error}
      </p>
      <Link to="/" className="mt-8 self-start text-muted underline">
        Back to the site
      </Link>
    </main>
  );
};

export default Login;
