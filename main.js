// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker registrado', reg))
            .catch(err => console.error('Error al registrar SW', err));
    });
}
// Interactivity Functions
function toggleAccom(element) {
    const list = element.nextElementSibling;
    const span = element.querySelector('span');
    const isOpen = list.style.display === 'block';
    list.style.display = isOpen ? 'none' : 'block';
    if (span) span.textContent = isOpen ? '▼' : '▲';
}
function toggleFaq(element) {
    const answer = element.nextElementSibling;
    const span = element.querySelector('span');
    const isOpen = answer.style.display === 'block';
    answer.style.display = isOpen ? 'none' : 'block';
    span.textContent = isOpen ? '+' : '-';
}
// Handle Reserva Form
document.getElementById('reservaForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const inputs = this.querySelectorAll('input');
    const name = inputs[0].value;
    const origen = inputs[1].value;
    const destino = inputs[2].value;
    const fecha = inputs[3].value;
    const bultos = inputs[4].value;
    const text = `Hola Transbizkaia, me gustaría reservar un traslado:\nNombre: ${name}\nFecha: ${fecha}\nDesde: ${origen}\nHasta: ${destino}\nBultos: ${bultos}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/34658720382?text=${encodedText}`, '_blank');
});
