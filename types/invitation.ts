export interface QuinceañeraInfo {
  name: string;
  fullName: string;
  parents: string;
  godparents?: string;
  // Campos de compatibilidad opcionales
  groom?: string;
  bride?: string;
  groomFull?: string;
  brideFull?: string;
  groomParents?: string;
  brideParents?: string;
}

export type CoupleInfo = QuinceañeraInfo;

export interface EventInfo {
  misa: EventDetail;
  recepcion: EventDetail;
  // compatibilidad
  akad?: EventDetail;
  reception?: EventDetail;
}

export interface EventDetail {
  name: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  city: string;
  mapsUrl: string;
  mapsLabel: string;
}

export interface GiftInfo {
  bankName: string;
  accountHolder: string;
  accountNumber: string;
}

export interface StoryItem {
  year: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface InvitationData {
  quinceanera: QuinceañeraInfo;
  couple: QuinceañeraInfo; // compatibilidad
  event: EventInfo;
  gift: GiftInfo;
  story: StoryItem[];
  gallery: GalleryImage[];
  hashtag: string;
  themeColor: string;
}

export type AttendanceStatus = "attending" | "not_attending" | "maybe";

export interface RsvpPayload {
  name: string;
  attendance: AttendanceStatus;
  guestCount: number;
  message: string;
}

export interface GuestbookPayload {
  name: string;
  message: string;
}

export interface GuestbookEntry {
  timestamp: string;
  name: string;
  message: string;
}
