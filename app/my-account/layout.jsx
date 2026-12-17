import AccountGuard from "@/components/CustomerDashboard/AccountGuard";

export const metadata = {
  title: "My Account | Liaison Bank AMC",

  description:
    "Manage your AMC quotations, payments, invoices and maintenance contracts.",

  robots: {
    index: false,
    follow: false,
  },
};

export default function MyAccountLayout({ children }) {
  return (
    <AccountGuard>
      {children}
    </AccountGuard>
  );
}