export type SectionId = "top" | "films" | "studio" | "game" | "finnel" | "work" | "experience" | "contact";

/** The clips on the navigation timeline, in page order. `short` is for phones. */
export const sections: { id: SectionId; label: string; short?: string; color: string; text: string }[] = [
  { id: "top", label: "Start", color: "#FFC629", text: "#17111F" },
  { id: "films", label: "Films", color: "#5A3F8C", text: "#FFFFFF" },
  { id: "studio", label: "Studio", color: "#A9573A", text: "#FFFFFF" },
  { id: "game", label: "Game", color: "#1F4FD8", text: "#FFFFFF" },
  { id: "finnel", label: "Finnel", color: "#0C7A50", text: "#FFFFFF" },
  { id: "work", label: "Client work", short: "Work", color: "#ECEAF3", text: "#17111F" },
  { id: "experience", label: "Career", color: "#E5412D", text: "#17111F" },
  { id: "contact", label: "Contact", color: "#FFC629", text: "#17111F" },
];
