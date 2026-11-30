export interface StayDates {
  checkIn: string | null;
  checkOut: string | null;
}

export interface SearchDraft extends StayDates {
  country: string | null;
  guests: number;
}

export interface SearchFieldProps {
  draft: SearchDraft;
  onChange: (patch: Partial<SearchDraft>) => void;
}
