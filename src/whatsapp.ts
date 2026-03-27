export type WhatsAppStore = 'leblon' | 'ipanema'

const WA_E164: Record<WhatsAppStore, string> = {
  leblon: '5521985697152',
  ipanema: '5521972387932',
}

/** Texto exibido no site por loja */
export const WHATSAPP_DISPLAY: Record<WhatsAppStore, string> = {
  leblon: '+55 21 98569-7152',
  ipanema: '+55 21 97238-7932',
}

/**
 * Link wa.me. `store` padrão: Leblon (catálogos genéricos).
 */
export function whatsappHref(message: string, store: WhatsAppStore = 'leblon'): string {
  return `https://wa.me/${WA_E164[store]}?text=${encodeURIComponent(message)}`
}
