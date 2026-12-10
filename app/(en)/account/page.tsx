import type { Metadata } from "next";
import AccountPanel from "../../AccountPanel";
export const metadata: Metadata = { title: "Your monitoring account | Site Access Check", robots: { index: false, follow: false } };
export default function AccountPage() {
  return (
    <div className="wrap">
      <div className="nav"><a className="brand" href="/">Site<span>Access</span>Check</a></div>
      <section style={{ padding: "40px 0 60px", maxWidth: 720 }}>
        <h1>Your weekly monitoring</h1>
        <p className="muted">Sign in with the email used at checkout. You will receive a one-time code valid for 10 minutes. Weekly scans of your monitored pages are visible only here, after sign-in.</p>
        <AccountPanel />
      </section>
    </div>
  );
}
