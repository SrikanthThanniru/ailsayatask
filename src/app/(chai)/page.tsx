import { redirect } from "next/navigation";

/** Default entry: open Saved (book detail) like the design mock. */
export default function IndexPage() {
  redirect("/saved");
}
