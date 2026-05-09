console.log(
  "SUPABASE URL:",
  import.meta.env.VITE_SUPABASE_URL
);

import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Team() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMembers() {
      const { data, error } = await supabase
        .from("members")
        .select("*")
        .order("name");

      if (error) {
        setError(error.message);
      } else {
        setMembers(data);
      }

      setLoading(false);
    }

    fetchMembers();
  }, []);

  function handleSearch(e) {
    setSearchParams({ q: e.target.value });
  }

  const filteredTeam = members.filter(member =>
    member.name.toLowerCase().includes(query.toLowerCase())
  );

  if (loading) return <p>Loading team...</p>;
  if (error) return <p>Error: {error}</p>;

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
