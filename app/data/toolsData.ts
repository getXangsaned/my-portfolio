export type Tool = {
  name: string;
  color: string; // background color for the card
  imgSrc: string; // path to image in public folder
};

export const tools: Tool[] = [
  { name: "ClickUp", color: "#000000", imgSrc: "/icons8-clickup-96.png" },
  { name: "Notion", color: "#000000", imgSrc: "/icons8-notion-96.png" },
  { name: "Slack", color: "#000000", imgSrc: "/icons8-slack-96.png" },
  { name: "WhatsApp", color: "#000000", imgSrc: "/icons8-whatsapp-96.png" },
  { name: "Zapier", color: "#000000", imgSrc: "/icons8-zapier-96.png" },
  { name: "Zoom", color: "#000000", imgSrc: "/icons8-zoom-96.png" },
  { name: "Fathom", color: "#000000", imgSrc: "/Fathom.png" },
];
