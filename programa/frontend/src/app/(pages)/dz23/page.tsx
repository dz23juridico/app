import { redirect } from "next/navigation";

/**
 * The former /dz23 page was a synthetic overview and used the legacy Mike
 * chrome. The real DZ23 program shell is the canonical entry point now; keep
 * this alias so an old bookmark cannot reopen the legacy frame.
 */
export default function DZ23AliasPage() {
    redirect("/dz23-program");
}
