const draggableElements = document.querySelectorAll('.draggable');
const dropContainers = document.querySelectorAll('.droppable');
const mensaje = document.getElementById('mensaje');
const puntuacionDisplay = document.getElementById('puntuacion');

let draggedItem = null;
let score = 0;

draggableElements.forEach(item => {
    item.addEventListener('dragstart', (e) => {
        draggedItem = e.target;
        e.dataTransfer.setData('text/plain', e.target.dataset.match);
        setTimeout(() => {
            e.target.classList.add('dragging');
        }, 0);
    });

    item.addEventListener('dragend', (e) => {
        e.target.classList.remove('dragging');
        draggedItem = null;
    });
});

dropContainers.forEach(container => {
    container.addEventListener('dragover', (e) => {
        e.preventDefault();
        container.classList.add('drag-over');
    });

    container.addEventListener('dragleave', () => {
        container.classList.remove('drag-over');
    });

    container.addEventListener('drop', (e) => {
        e.preventDefault();
        container.classList.remove('drag-over');

        if (container.children.length === 1 && container.children[0].classList.contains('draggable')) {
            return; // Evita soltar si ya hay un elemento
        }

        const draggedData = e.dataTransfer.getData('text/plain');
        draggedItem.style.position = 'static';
        draggedItem.style.transform = 'none';
        
        container.appendChild(draggedItem);
        
        mensaje.textContent = ``; // Limpia el mensaje
    });
});

function verificarRespuestas() {
    score = 0;
    dropContainers.forEach(container => {
        const item = container.querySelector('.draggable');
        container.classList.remove('matched'); // Elimina el estado de "matched"

        if (item) {
            if (item.dataset.match === container.dataset.match) {
                container.classList.add('matched');
                score++;
            }
        }
    });

    puntuacionDisplay.textContent = `Puntuación: ${score} / ${draggableElements.length}`;

    if (score === draggableElements.length) {
        mensaje.textContent = '¡Felicidades! Has apareado todas las parejas correctamente. 🎉';
        mensaje.style.color = 'blue';
    } else {
        mensaje.textContent = `Tienes ${score} respuestas correctas. Intenta de nuevo para obtener la puntuación máxima.`;
        mensaje.style.color = 'black'; // Color de texto neutral
    }
}

function reiniciarJuego() {
    const terminosContainer = document.getElementById('terminos');
    const shuffledItems = Array.from(draggableElements).sort(() => Math.random() - 0.5);
    
    shuffledItems.forEach(item => {
        terminosContainer.appendChild(item);
        item.style.position = 'static';
        item.draggable = true;
        item.classList.remove('dragging');
    });
    
    dropContainers.forEach(container => {
        container.classList.remove('matched');
        container.classList.remove('incorrect');
    });
    
    mensaje.textContent = '';
    puntuacionDisplay.textContent = `Puntuación: 0 / 5`;
    score = 0;
}