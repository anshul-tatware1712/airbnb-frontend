export interface SearchDraft {
  country: string | null;
  checkIn: string | null;
  checkOut: string | null;
  guests: number;
}

export interface SearchFieldProps {
  draft: SearchDraft;
  onChange: (patch: Partial<SearchDraft>) => void;
}
