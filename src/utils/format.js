export function formatPrice(amount) {
  const num = Number(amount);
  if (Number.isNaN(num)) {
    return `${amount} грн`;
  }
  return `${num.toLocaleString("uk-UA")} грн`;
}

export function formatMemory(mb) {
  const num = Number(mb);
  if (Number.isNaN(num)) {
    return `${mb} МБ`;
  }
  if (num >= 1000 && num % 1000 === 0) {
    return `${num / 1000} ГБ (${num.toLocaleString("uk-UA")} МБ)`;
  }
  return `${num.toLocaleString("uk-UA")} МБ`;
}
