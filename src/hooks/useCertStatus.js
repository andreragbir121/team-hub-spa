import { useMemo } from "react";

export default function useCertStatus(expiryDate) {
  return useMemo(() => {
    const today = new Date();
    const expiry = new Date(expiryDate);

    const daysLeft = Math.ceil(
      (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (daysLeft < 0) {
      return {
        status: "Expired",
        color: "red",
        daysLeft,
      };
    }

    if (daysLeft <= 30) {
      return {
        status: "Expiring",
        color: "orange",
        daysLeft,
      };
    }

    return {
      status: "Valid",
      color: "green",
      daysLeft,
    };
  }, [expiryDate]);
}