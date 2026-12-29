export const MOTRACK_WA_NUMBER = "6281249175576";
export const MOTRACK_WA_DISPLAY = "+62 812-4917-5576";

export function createWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${MOTRACK_WA_NUMBER}?text=${encodedMessage}`;
}
