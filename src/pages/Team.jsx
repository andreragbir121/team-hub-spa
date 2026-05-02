import { Link, useSearchParams } from "react-router-dom";
import { TEAM } from "../data/team";

export default function Team() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const filteredTeam = TEAM.filter(member =>
    member.name.toLowerCase().includes(query.toLowerCase())
  );

  function handleSearch(e) {
    setSearchParams({ q: e.target.value });
  }

  return (
    <div>
      <h2>Team Members</h2>

      <input
        type="text"
        placeholder="Search by name..."
        value={query}
        onChange={handleSearch}
      />

      <ul>
        {filteredTeam.map(member => (
          <li key={member.id}>
            <Link to={`/team/${member.id}`}>
              {member.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}