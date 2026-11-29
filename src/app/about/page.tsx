import { redirect } from "next/navigation";

/** Legacy route — portfolio is a single scroll page. */
export default function AboutPage() {
  redirect("/#about");
}
