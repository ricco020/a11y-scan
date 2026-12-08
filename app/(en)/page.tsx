import { permanentRedirect } from "next/navigation";
// 308: Google kept "/" as canonical while it answered 307, and filed /en (x-default) as its duplicate (URL Inspection 08/12).
export default function Home() { permanentRedirect("/en"); }
