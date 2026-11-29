import { redirect } from "next/navigation";

/** Legacy index — featured work lives on the home page. Case studies stay at /work/[slug]. */
export default function WorkIndexPage() {
  redirect("/#work");
}
