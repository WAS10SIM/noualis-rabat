// Standalone demo: WhatsApp number kept in localStorage (owner sets it in footer).
export const api = {
  getSettings: async (_a: Record<string, never>) => ({ whatsapp: localStorage.getItem("noualis-whatsapp") || "" }),
  setWhatsapp: async (a: { whatsapp: string }) => { localStorage.setItem("noualis-whatsapp", a.whatsapp); return { ok: true }; },
};
