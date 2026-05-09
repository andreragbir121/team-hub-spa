import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import CertificateList from "../components/CertificateList";

export default function MemberProfile() {
  const { memberId } = useParams();

  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMember() {
      try {
        const { data, error } = await supabase
          .from("members")
          .select(`
            *,
            certificates (*)
          `)
          .eq("id", memberId)
          .single();

        if (error) throw error;

        setMember(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMember();
  }, [memberId]);

  if (loading) {
    return <p>Loading member...</p>;
  }

  if (error || !member) {
    return (
      <div>
        <h2>Member not found</h2>
        <Link to="/team">Back to Team</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>{member.name}</h2>
      <p>
        {member.role} - {member.department}
      </p>
      <p>{member.bio}</p>

      <h3>Certificates</h3>
      <CertificateList certificates={member.certificates} />
    </div>
  );
}