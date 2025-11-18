document.addEventListener('DOMContentLoaded', () => {
    const pictureBoard = document.getElementById('pictureBoard');

    
    const figures = [
        { word: '', text: 'Eu quero tomar banho', image: 'img/banho.png' },
        { word: '', text: 'Eu quero comer', image: 'img/comer.png' },
        { word: '', text: 'eu quero beber água', image: 'img/agua.png' },
        { word: '', text: 'não', image: 'img/nao.png' },
        { word: '', text: 'sim', image: 'img/sim.png' },
        { word: '', text: 'eu quero fazer xixi', image: 'img/xixi.png' },
        { word: '', text: 'Eu quero dormir', image: 'img/dormir.png' },
        { word: '', text: 'eu quero brincar', image: 'img/brincar.png' },
        { word: '', text: 'eu estou feliz', image: 'img/feliz.png' },
        { word: '', text: 'eu estou triste', image: 'img/triste.png' },
        { word: '', text: 'eu quero fazer cocô', image: 'img/cocô.png' },
        { word: '', text: 'eu quero assistir tv', image: 'img/assistir-tv.png' },
         
    ];

    
    function speakText(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            
            
            utterance.lang = 'pt-BR'; 
            utterance.rate = 0.9;
            
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(utterance);
        } else {
            console.error("API de voz não suportada neste navegador.");
        }
    }

    
    function renderBoard() {
        figures.forEach(fig => {
            const button = document.createElement('div');
            button.className = 'picture-button';
            
            
            button.innerHTML = `
                <img src="${fig.image}" alt="${fig.word}">
                <span>${fig.word}</span>
            `;
            
            
            button.addEventListener('click', () => speakText(fig.text));
            
            
            pictureBoard.appendChild(button);
        });
    }

    
    renderBoard();
});