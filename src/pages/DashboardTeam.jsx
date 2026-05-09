import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function DashboardTeam() {
  const [members, setMembers] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    department: "",
    bio: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchMembers() {
      const { data, error } = await supabase
        .from("members")
        .select("*")
        .order("name");

      if (!error) setMembers(data);
    }

    fetchMembers();
  }, []);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const { name, role, department, bio } = formData;

    const { error } = await supabase.from("members").insert([
      {
        name,
        role,
        department,
        bio,
      },
    ]);

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
      setFormData({
        name: "",
        role: "",
        department: "",
        bio: "",
      });

      // Refresh list after insert
      const { data } = await supabase
        .from("members")
        .select("*")
        .order("name");

      setMembers(data);
    }

    setLoading(false);
  }

  return (
    <div>
      <h2>Dashboard - Team</h2>

      {/* Existing team list (optional but recommended) */}
      <ul>
        {members.map(member => (
          <li key={member.id}>
            <Link to={`/team/${member.id}`}>
              {member.name}
            </Link>
          </li>
        ))}
      </ul>

      <hr />

      <h3>Add New Member</h3>

   <form className="add-member-form" onSubmit={handleSubmit}>
  <div className="form-grid">
    <input
      name="name"
      placeholder="Name"
      value={formData.name}
      onChange={handleChange}
      required
    />

    <input
      name="role"
      placeholder="Role"
      value={formData.role}
      onChange={handleChange}
      required
    />

    <input
      name="department"
      placeholder="Department"
      value={formData.department}
      onChange={handleChange}
      required
    />
  </div>

  <textarea
    name="bio"
    placeholder="Bio"
    value={formData.bio}
    onChange={handleChange}
    required
  />

  <div className="form-actions">
    <button type="submit" disabled={loading}>
      {loading ? "Adding..." : "Add Member"}
    </button>
  </div>
</form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>Member added successfully!</p>}
    </div>
  );
}