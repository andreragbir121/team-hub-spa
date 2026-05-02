import { useParams, Link } from "react-router-dom";
import { TEAM } from "../data/team";
import CertificateList from "../components/CertificateList";

export default function MemberProfile() {
  const { memberId } = useParams();
  const member = TEAM.find(m => m.id === memberId) || null;

  if (!member) {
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
        {member.role} - {member.dept}
      </p>
      <p>{member.bio}</p>

      <h3>Certificates</h3>
      <CertificateList certificates={member.certs} />
    </div>
  );
}