const images = ['1.jpg', '2.jpg'];
const targetImage = document.querySelector('.photo img');
let i = 1;

targetImage.addEventListener('click', () => {

    targetImage.style.opacity = '0';

    setTimeout(() => {

    targetImage.src = 'images/' + images[i];
    i++;

    if (i === images.length) {
        i = 0;
    }

    targetImage.style.opacity = '1';

}, 300);

});
