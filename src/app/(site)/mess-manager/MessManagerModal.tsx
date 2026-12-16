"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ListMessModal from "../../../components/ui/ListMessModal/ListMessModal";

const MODAL_OPEN_DELAY_MS = 300;

/**
 * Opens the List Your Mess enquiry modal after a short delay when navigated to
 * `/mess-manager?list=true` from header/footer actions, and removes the query flag on close.
 */
export default function MessManagerModal() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [delayedOpen, setDelayedOpen] = useState(false);

  const wantsOpen = searchParams.get("list") === "true";

  useEffect(() => {
    if (!wantsOpen) return;

    const timer = window.setTimeout(() => {
      setDelayedOpen(true);
    }, MODAL_OPEN_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
      setDelayedOpen(false);
    };
  }, [wantsOpen]);

  const handleClose = () => {
    setDelayedOpen(false);
    const params = new URLSearchParams(searchParams.toString());
    params.delete("list");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return <ListMessModal isOpen={wantsOpen && delayedOpen} onClose={handleClose} />;
}
