// Silku's Little Universe — photo gallery manifest
// 27 original photos copied from the supplied ZIP without visual edits.
// Add real captions, dates, and categories only when Gautam confirms them.

export type MemoryCategory =
  | "school-days"
  | "favourite-moments"
  | "little-memories"
  | "forever-us"
  | "uncategorized";

export type Memory = {
  id: string;
  src: string;
  title: string;
  caption: string;
  date: string | null; // Use YYYY-MM-DD when known
  category: MemoryCategory;
  alt: string;
  originalFile: string;
  width: number;
  height: number;
};

export const memories: Memory[] = [
  {"id": "memory-01", "src": "/memories/photo-01.jpeg", "title": "Memory 01", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 01", "originalFile": "photo 1.jpeg", "width": 4080, "height": 3060},
  {"id": "memory-02", "src": "/memories/photo-02.jpeg", "title": "Memory 02", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 02", "originalFile": "photo 2.jpeg", "width": 720, "height": 1280},
  {"id": "memory-03", "src": "/memories/photo-03.jpeg", "title": "Memory 03", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 03", "originalFile": "photo 3.jpeg", "width": 720, "height": 1280},
  {"id": "memory-04", "src": "/memories/photo-04.jpeg", "title": "Memory 04", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 04", "originalFile": "photo 4.jpeg", "width": 960, "height": 1280},
  {"id": "memory-05", "src": "/memories/photo-05.jpeg", "title": "Memory 05", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 05", "originalFile": "photo 5.jpeg", "width": 960, "height": 1280},
  {"id": "memory-06", "src": "/memories/photo-06.jpeg", "title": "Memory 06", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 06", "originalFile": "photo 6.jpeg", "width": 899, "height": 1599},
  {"id": "memory-07", "src": "/memories/photo-07.jpeg", "title": "Memory 07", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 07", "originalFile": "photo 7.jpeg", "width": 899, "height": 1599},
  {"id": "memory-08", "src": "/memories/photo-08.jpeg", "title": "Memory 08", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 08", "originalFile": "photo 8.jpeg", "width": 1440, "height": 1440},
  {"id": "memory-09", "src": "/memories/photo-09.jpeg", "title": "Memory 09", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 09", "originalFile": "photo 9.jpeg", "width": 1280, "height": 1600},
  {"id": "memory-10", "src": "/memories/photo-10.jpeg", "title": "Memory 10", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 10", "originalFile": "photo 10.jpeg", "width": 1599, "height": 899},
  {"id": "memory-11", "src": "/memories/photo-11.jpeg", "title": "Memory 11", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 11", "originalFile": "photo 11.jpeg", "width": 1599, "height": 899},
  {"id": "memory-12", "src": "/memories/photo-12.jpeg", "title": "Memory 12", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 12", "originalFile": "photo 12.jpeg", "width": 899, "height": 1599},
  {"id": "memory-13", "src": "/memories/photo-13.jpeg", "title": "Memory 13", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 13", "originalFile": "photo 13.jpeg", "width": 1040, "height": 780},
  {"id": "memory-14", "src": "/memories/photo-14.jpeg", "title": "Memory 14", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 14", "originalFile": "photo 14.jpeg", "width": 960, "height": 1280},
  {"id": "memory-15", "src": "/memories/photo-15.jpeg", "title": "Memory 15", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 15", "originalFile": "photo 15.jpeg", "width": 899, "height": 1599},
  {"id": "memory-16", "src": "/memories/photo-16.jpeg", "title": "Memory 16", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 16", "originalFile": "photo 16.jpeg", "width": 780, "height": 1040},
  {"id": "memory-17", "src": "/memories/photo-17.jpeg", "title": "Memory 17", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 17", "originalFile": "photo 17.jpeg", "width": 899, "height": 1599},
  {"id": "memory-18", "src": "/memories/photo-18.jpeg", "title": "Memory 18", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 18", "originalFile": "photo 18.jpeg", "width": 864, "height": 1184},
  {"id": "memory-19", "src": "/memories/photo-19.jpeg", "title": "Memory 19", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 19", "originalFile": "photo 19.jpeg", "width": 752, "height": 1128},
  {"id": "memory-20", "src": "/memories/photo-20.jpeg", "title": "Memory 20", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 20", "originalFile": "photo 20.jpeg", "width": 720, "height": 1280},
  {"id": "memory-21", "src": "/memories/photo-21.jpeg", "title": "Memory 21", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 21", "originalFile": "photo 21.jpeg", "width": 1440, "height": 1440},
  {"id": "memory-22", "src": "/memories/photo-22.jpeg", "title": "Memory 22", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 22", "originalFile": "photo 22.jpeg", "width": 1440, "height": 1440},
  {"id": "memory-23", "src": "/memories/photo-23.jpeg", "title": "Memory 23", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 23", "originalFile": "photo 23.jpeg", "width": 1440, "height": 1440},
  {"id": "memory-24", "src": "/memories/photo-24.jpeg", "title": "Memory 24", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 24", "originalFile": "photo 24.jpeg", "width": 1440, "height": 1440},
  {"id": "memory-25", "src": "/memories/photo-25.jpeg", "title": "Memory 25", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 25", "originalFile": "photo 25.jpeg", "width": 1080, "height": 1440},
  {"id": "memory-26", "src": "/memories/photo-26.jpeg", "title": "Memory 26", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 26", "originalFile": "photo 26.jpeg", "width": 720, "height": 1280},
  {"id": "memory-27", "src": "/memories/photo-27.jpeg", "title": "Memory 27", "caption": "", "date": null, "category": "uncategorized", "alt": "Photo memory 27", "originalFile": "photo 27.jpeg", "width": 596, "height": 1060},
];
