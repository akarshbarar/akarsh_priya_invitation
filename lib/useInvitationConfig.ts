"use client";

import { useEffect, useState } from "react";
import {
  invitationConfig,
  type InvitationView,
} from "@/config/invitation";
import { getInvitationView } from "./getInvitationView";

export function useInvitationConfig() {
  const [view, setView] = useState<InvitationView>("guest");

  useEffect(() => {
    setView(getInvitationView());
  }, []);

  return {
    view,
    config: invitationConfig[view],
  };
}