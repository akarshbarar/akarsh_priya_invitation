export type InvitationView = "bride" | "groom" | "guest";

export type SectionVisibility = {
  story: boolean;
  gallery: boolean;
  venue: boolean;
  rsvp: boolean;
  guestbook: boolean;
  music: boolean;
  closing: boolean;
};

export const invitationConfig: Record<
  InvitationView,
  {
    sections: SectionVisibility;
  }
> = {
  guest: {
    sections: {
      story: false,
      gallery: true,
      venue: true,
      rsvp: true,
      guestbook: true,
      music: true,
      closing: true,
    },
  },

  bride: {
    sections: {
      story: false,
      gallery: true,
      venue: true,
      rsvp: true,
      guestbook: true,
      music: true,
      closing: true,
    },
  },

  groom: {
    sections: {
      story: true,
      gallery: true,
      venue: true,
      rsvp: true,
      guestbook: true,
      music: true,
      closing: true,
    },
  },
};