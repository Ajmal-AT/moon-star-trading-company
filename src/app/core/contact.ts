export const telUrl = (phone: string): string =>
    `tel:${phone}`;

export function whatsappUrl(
    phone: string,
    message: string
): string {

    const number = phone.replace(/\D/g, '');

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}