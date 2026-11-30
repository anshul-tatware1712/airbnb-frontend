export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface LegalDocumentData {
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}
