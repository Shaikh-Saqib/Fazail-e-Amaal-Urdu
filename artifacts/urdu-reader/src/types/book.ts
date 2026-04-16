export interface Section {
  title: string;
  content: string;
}

export interface Chapter {
  title: string;
  sections: Section[];
}

export interface Book {
  title: string;
  chapters: Chapter[];
}
