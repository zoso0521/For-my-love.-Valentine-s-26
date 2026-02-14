document.addEventListener('DOMContentLoaded', function() {

    const cards = document.querySelectorAll('.flipCard');

    cards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        })
    })
})