import { redirect } from "next/navigation";

/** Legacy route — contact lives on the home page. */
export default function ContactPage() {
  redirect("/#contact");
}
