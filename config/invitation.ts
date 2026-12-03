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

type InvitationViewConfig = {
  heroImage: string;
  sections: SectionVisibility;
};

export const invitationConfig: Record<
  InvitationView,
  InvitationViewConfig
> = {
  guest: {
    heroImage: "/images/couple/hero.jpeg",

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

  bride: {
    heroImage:"/images/couple/couple.png",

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
    heroImage: "/images/couple/couple.png",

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
};