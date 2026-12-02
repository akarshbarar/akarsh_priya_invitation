import type { InvitationView } from "@/config/invitation";

export function getInvitationView(): InvitationView {
  if (typeof window === "undefined") {
    return "guest";
  }

  const params = new URLSearchParams(window.location.search);
  const view = params.get("view");

  if (view === "bride" || view === "groom" || view === "guest") {
    return view;
  }

  return "guest";
}