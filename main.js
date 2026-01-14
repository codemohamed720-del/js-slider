
let currentIndex = 0
const slides = document.querySelectorAll('.slide')
const dots = document.querySelectorAll('.dot')
const prevBtn = document.querySelector('.prev')
const nextBtn = document.querySelector('.next')

console.log(dots[1]);

function showSlide(index){
    slides.forEach((slide,i) =>{
        slide.classList.remove("active");
        dots[i].classList.remove("active");

    });

    // dots.forEach((dot) => {
    //     dot.classList.remove("active");
    // });
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    
    

}
 
function nextSlide() {
currentIndex++;
if(currentIndex > slides.length-1 ){
    currentIndex = 0
}
showSlide(currentIndex);

}

function prevSlide(){
currentIndex--;
if(currentIndex < 0){
    currentIndex = slides.length - 1;
}
showSlide(currentIndex);

}

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener('click', nextSlide);

dots.forEach((dot,index) => {
    dot.addEventListener('click',function(){
        currentIndex = index;
        showSlide(currentIndex);

    });
});