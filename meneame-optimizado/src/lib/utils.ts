/**
 * Formate un nombre avec des séparateurs de milliers
 */
export function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toString();
}

/**
 * Formate une date en temps relatif (hace X minutos/horas/días)
 */
export function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - new Date(date).getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffMin < 1) {
    return "hace un momento";
  } else if (diffMin < 60) {
    return `hace ${diffMin} ${diffMin === 1 ? "minuto" : "minutos"}`;
  } else if (diffHour < 24) {
    return `hace ${diffHour} ${diffHour === 1 ? "hora" : "horas"}`;
  } else if (diffDay < 7) {
    return `hace ${diffDay} ${diffDay === 1 ? "día" : "días"}`;
  } else if (diffDay < 30) {
    const weeks = Math.floor(diffDay / 7);
    return `hace ${weeks} ${weeks === 1 ? "semana" : "semanas"}`;
  } else if (diffDay < 365) {
    const months = Math.floor(diffDay / 30);
    return `hace ${months} ${months === 1 ? "mes" : "meses"}`;
  } else {
    const years = Math.floor(diffDay / 365);
    return `hace ${years} ${years === 1 ? "año" : "años"}`;
  }
}

/**
 * Génère un slug à partir d'un titre
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Tronque un texte à une longueur donnée
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
}

/**
 * Classe conditionnelle helper (type clsx simplifié)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
