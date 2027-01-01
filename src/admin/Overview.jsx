import Avatar from "@/components/Avatar";
import { useAdmin } from "@/admin/context";
import { formatAgo, monthKey, monthName } from "@/admin/helpers";
import { Chip } from "@/admin/Status";
import { Empty, PageHeader } from "@/admin/ui";
import { PEOPLE, TONES } from "@/config/people";
import { Link } from "react-router-dom";

const Overview = () => {
  const { data } = useAdmin();
  const { people, items } = data;
  const count = (test) => people.filter(test).length;
  const active = people.filter(
    (p) => p.type === "student" && p.status === "Active",
  );
  const paid = active.filter((p) => p.paid.includes(monthKey())).length;
  const reviews = items.filter(
    (item) => item.kind === "testimonial" && item.data.isNew,
  ).length;
  const unread = count((p) => !p.seen);

  const waiting = [
    unread > 0 && [
      unread === 1 ? "1 person to answer" : `${unread} people to answer`,
      "/admin/people?show=new",
    ],
    reviews > 0 && [
      reviews === 1 ? "1 new review" : `${reviews} new reviews`,
      "/admin/testimonials",
    ],
    active.length > paid && [
      `${monthName(monthKey())}: ${active.length - paid} of ${active.length} active students did not pay`,
      "/admin/people?type=student&status=Active",
    ],
  ].filter(Boolean);

  return (
    <>
      <PageHeader
        title="Hello Chef"
        lead={
          waiting.length ? "This needs you:" : "Nothing is waiting for you."
        }
      />
      {waiting.length > 0 && (
        <ul className="-mt-2 mb-8 flex flex-wrap gap-2">
          {waiting.map(([text, link]) => (
            <li key={link}>
              <Link to={link} className="btn btn-ghost">
                {text}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {Object.entries(PEOPLE).map(([type, { label, statuses }]) => (
          <section key={type} className="admin-card">
            <h2 className="text-muted-soft">
              <Link to={`/admin/people?type=${type}`} className="admin-open">
                {label}
              </Link>
            </h2>
            <p className="font-display mt-1 text-6xl text-fg">
              {count((p) => p.type === type)}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {statuses.map((status) => {
                const number = count(
                  (p) => p.type === type && p.status === status,
                );
                return (
                  <li key={status}>
                    <Link
                      to={`/admin/people?${new URLSearchParams({ type, status })}`}
                      className="chip-status chip-button"
                      data-tone={number ? TONES[status] : "off"}
                    >
                      {status} {number}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <h2 className="mb-4 mt-10 text-xl font-semibold text-fg">Last people</h2>
      {people.length ? (
        <ul className="admin-list">
          {people.slice(0, 6).map((person) => (
            <li key={person.id}>
              <Link
                to={`/admin/people?open=${person.id}`}
                className="admin-row"
              >
                <Avatar name={person.name} />
                <span className="min-w-0 grow">
                  <span className="block truncate font-semibold text-fg">
                    {person.name}
                  </span>
                  <span className="block truncate text-sm text-muted">
                    {PEOPLE[person.type].label}, {formatAgo(person.created_at)}
                  </span>
                </span>
                <Chip tone={TONES[person.status]}>{person.status}</Chip>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>
          Every form of the site will arrive here. For the students you already
          have, open People and paste your list.
        </Empty>
      )}
    </>
  );
};

export default Overview;
