document.addEventListener('DOMContentLoaded', () => {
    const corazon = document.getElementById('corazon');
    const mensajeOculto = document.getElementById('mensajeOculto');

    corazon.addEventListener('click', () => {
        // Añade la clase 'abierto' al corazón para la animación CSS
        corazon.classList.add('abierto');
        
        // Oculta el texto "ABRIR" después de un breve retraso
        const textoAbrir = corazon.querySelector('.texto-abrir');
        if (textoAbrir) {
            setTimeout(() => {
                textoAbrir.style.display = 'none';
            }, 500); // Coincide con la duración de la transición del corazón
        }

        // Muestra el mensaje oculto después de la animación del corazón
        setTimeout(() => {
            mensajeOculto.classList.add('visible');
        }, 700); // Un poco más de tiempo para que la animación del corazón termine
    });
});