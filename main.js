const reviewsContent = document.querySelector('.dir-cont');
let isDown = false;
let startX;
let scrollLeft;

reviewsContent.addEventListener('mousedown', (e) => {
    isDown = true;
    reviewsContent.classList.add('active');
    startX = e.pageX - reviewsContent.offsetLeft;
    scrollLeft = reviewsContent.scrollLeft;
});

reviewsContent.addEventListener('mouseleave', () => {
    isDown = false;
    reviewsContent.classList.remove('active');
});

reviewsContent.addEventListener('mouseup', () => {
    isDown = false;
    reviewsContent.classList.remove('active');
});

reviewsContent.addEventListener('mousemove', (e) => {
    if (!isDown) return; 
    e.preventDefault();
    const x = e.pageX - reviewsContent.offsetLeft;
    const walk = (x - startX) * 2; 
    reviewsContent.scrollLeft = scrollLeft - walk;
});

document.querySelectorAll('.toggle-button').forEach(button => {
    button.addEventListener('click', () => {
        const answer = button.parentNode.nextElementSibling; 
        answer.style.display = answer.style.display === 'block' ? 'none' : 'block'; 
    });
});

document.querySelectorAll('.toggle-paragraph').forEach(paragraph => {
    paragraph.addEventListener('click', () => {
        document.querySelectorAll('.content-block').forEach(block => {
            block.style.display = 'none';
        });
        
        const targetId = paragraph.getAttribute('data-target');
        const targetBlock = document.getElementById(targetId);
        targetBlock.style.display = 'block';
    });
});

document.querySelectorAll('.toggle-paragraph').forEach(paragraph => {
    paragraph.addEventListener('click', () => {
        document.querySelectorAll('.services-content, .psychology').forEach(block => {
            block.style.display = 'none';
        });

        const targetId = paragraph.getAttribute('data-target');
        if (targetId === 'coaching') {
            document.querySelector('.services-content.coaching').style.display = 'block';
        } else if (targetId === 'psychology') {
            document.querySelector('.psychology').style.display = 'block';
        }
    });
});

const revContent = document.querySelector('.reviews-content');

revContent.addEventListener('mousedown', (e) => {
    isDown = true;
    revContent.classList.add('active');
    startX = e.pageX - revContent.offsetLeft;
    scrollLeft = revContent.scrollLeft;
});

revContent.addEventListener('mouseleave', () => {
    isDown = false;
    revContent.classList.remove('active');
});

revContent.addEventListener('mouseup', () => {
    isDown = false;
    revContent.classList.remove('active');
});

revContent.addEventListener('mousemove', (e) => {
    if (!isDown) return; 
    e.preventDefault();
    const x = e.pageX - revContent.offsetLeft;
    const walk = (x - startX) * 2; 
    revContent.scrollLeft = scrollLeft - walk;
});



