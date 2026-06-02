document.addEventListener('DOMContentLoaded', () => {

    const slides = document.querySelectorAll('.slide');
    if (slides.length) {
        let i = 0;

        (function show() {
            slides.forEach(s => s.style.display = "none");
            i = (i + 1) > slides.length ? 1 : i + 1;
            slides[i - 1].style.display = "block";
            setTimeout(show, 4000);
        })();
    }

    const likeButtons = document.querySelectorAll('.like-btn');
    console.log('Found like buttons:', likeButtons.length);
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const span = this.querySelector('span');
            let currentCount = parseInt(span.textContent);
            span.textContent = currentCount + 1;
            console.log('Like clicked! New count:', span.textContent); 
        });
    });

    const dislikeButtons = document.querySelectorAll('.dislike-btn');
    console.log('Found dislike buttons:', dislikeButtons.length); 
    
    dislikeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const span = this.querySelector('span');
            let currentCount = parseInt(span.textContent);
            span.textContent = currentCount + 1;
            console.log('Dislike clicked! New count:', span.textContent); 
        });
    });

});