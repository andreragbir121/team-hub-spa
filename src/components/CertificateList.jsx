import CertificateCard from "./CertificateCard";

export default function CertificateList({ certificates }) {
  return (
    <div className="cert-grid">
      {certificates.map((cert) => (
        <CertificateCard key={cert.id} cert={cert} />
      ))}
    </div>
  );
}