import { useAdmin } from "@/admin/context";
import { formatDate, monthKey, monthName } from "@/admin/helpers";
import { Empty, PageHeader } from "@/admin/ui";
import { PEOPLE } from "@/config/people";
import { Link } from "react-router-dom";

const Overview = () => {
  const { data } = useAdmin();
  const { people, items } = data;
  const count = (test) => people.filter(test).length;
  const active = people.filter(
    (p) => p.type === "student" && p.status === "Active",
  );
  const paid = active.filter((p) => p.paid.includes(monthKey())).length;
  const hidden = items.filter(
    (item) => item.kind === "testimonial" && !item.published,
  ).length;
  const unread = count((p) => !p.seen);

  const facts = [
    [unread, "to read", "/admin/people?show=new"],
    [
      count((p) => p.type === "workshop"),
      "from the workshop",
      "/admin/people?type=workshop",
    ],
    [active.length, "active students", "/admin/people?type=student"],
    [
      count((p) => p.type === "client" && !["Won", "Lost"].includes(p.status)),
      "open client requests",
      "/admin/people?type=client",
    ],
  ];

  return (
    <>
      <PageHeader
        title="Hello Chef"
        lead={
          unread
            ? "Someone is waiting for your answer."
            : "Nobody is waiting for your answer."
        }
      />
      <ul className="grid grid-cols-2 border-y border-hairline lg:grid-cols-4">
        {facts.map(([number, label, link]) => (
          <li key={label}>
            <Link to={link} className="block px-2 py-5 hover:bg-surface-3">
              <span className="font-display block text-5xl text-fg">
                {number}
              </span>
              <span className="text-muted">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="mt-6 space-y-2 text-fg">
        {active.length > 0 && (
          <li>
            {monthName(monthKey())}: {paid} of {active.length} active students
            paid.
          </li>
        )}
        {hidden > 0 && (
          <li>
            <Link to="/admin/testimonials" className="underline">
              {hidden === 1 ? "1 testimonial is" : `${hidden} testimonials are`}{" "}
              hidden
            </Link>
            .
          </li>
        )}
      </ul>

      <h2 className="mb-4 mt-10 text-xl font-semibold text-fg">Last people</h2>
      {people.length ? (
        <ul className="admin-list">
          {people.slice(0, 6).map((person) => (
            <li key={person.id}>
              <Link
                to={`/admin/people?open=${person.id}`}
                className="admin-row"
              >
                <span className="min-w-0 grow">
                  <span className="block truncate font-semibold text-fg">
                    {person.name}
                  </span>
                  <span className="block truncate text-sm text-muted">
                    {PEOPLE[person.type].label}, {person.status}
                  </span>
                </span>
                <span className="shrink-0 text-sm text-muted">
                  {formatDate(person.created_at)}
                </span>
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
