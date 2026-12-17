import { Suspense } from "react";

import CustomerDashboard from "@/components/CustomerDashboard/CustomerDashboard";

export default function MyAccountPage() {
  return (
    <Suspense
      fallback={
        <div className="cd-loading">
          <h3>Loading your account...</h3>
        </div>
      }
    >
      <CustomerDashboard />
    </Suspense>
  );
}