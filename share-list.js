export function prepareShare(title, date, body) {
  const button = document.getElementById('share-whatsapp');
  button.hidden = false;
  button.onclick = () => {
    const text = title + ' · ' + date + '\n\n' + body;
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  };
}
