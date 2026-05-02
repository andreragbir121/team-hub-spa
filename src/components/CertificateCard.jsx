import useCertStatus from "../hooks/useCertStatus";

export default function CertificateCard({ cert }) {
  const { status, color, daysLeft } = useCertStatus(cert.expiry);

  return (
    <div className="cert-card" data-status={color}>
      <h4 className="cert-title">{cert.name}</h4>

      <p className="cert-issuer">
        Issued by: {cert.issuer}
      </p>

      <p className="cert-expiry">
        Expiry: {cert.expiry} - {status}
      </p>

      <small className="cert-days">
        {daysLeft} days remaining
      </small>

      <div className="cert-image-wrapper">
        {cert.imageUrl ? (
          <img
            src={cert.imageUrl}
            alt={cert.name}
            className="cert-image"
          />
        ) : (
          <div className="cert-image-placeholder">
            No Certificate Image
          </div>
        )}
      </div>
    </div>
  );
}