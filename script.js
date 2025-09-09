
// sliding cards with cursor
const carousel = document.querySelector(".carousel");
// creating a variable isdragging and setting it to false
let isDragging=false,startX,startScrollLeft, timeoutId;

const dragStart =(e) =>{
    isDragging=true;
    carousel.classList.add("dragging");
    // records initial position and scroll position of the carousel
    startX=e.pageX;
    startScrollLeft=carousel.scrollLeft;
}

const dragging=(e)=>{
    if(!isDragging) return;
    // to update the scroll position
    carousel.scrollLeft=startScrollLeft - (e.pageX- startX);
} 
const dragStop=()=>{
    isDragging=false;
    carousel.classList.remove('dragging')
}
carousel.addEventListener('mousedown',dragStart);
carousel.addEventListener('mousemove',dragging);
document.addEventListener("mouseup",dragStop);

// working on the left and right arrow buttons
const arrowBtns = document.querySelectorAll('.wrapper i');
const firstCardWidth = carousel.querySelector(".card").offsetWidth;

arrowBtns.forEach(btn=>{
    btn.addEventListener("click",()=>{
       carousel.scrollLeft +=btn.id === "left" ?  -firstCardWidth:firstCardWidth;  
        });
});

// for making the carousel infinite to scroll
const carouselChildrens=[...carousel.children];

let cardPerView=Math.round(carousel.offsetWidth/firstCardWidth);


// insert last few copies of cards to the beginning of the carousel to create loop
carouselChildrens.slice(-cardPerView).reverse().forEach(card =>{
             carousel.insertAdjacentHTML("afterbegin",card.outerHTML);
});

// insert first few copies of cards to the ending of the carousel to create loop
carouselChildrens.slice(0,cardPerView).forEach(card =>{
             carousel.insertAdjacentHTML("beforeend",card.outerHTML);
});



const infiniteScroll=()=>{
 if(carousel.scrollLeft === 0){
    carousel.classList.add("no-transition")
    carousel.scrollLeft = carousel.scrollWidth - (2* carousel.offsetWidth);
     carousel.classList.remove("no-transition")
}
 else if(Math.ceil(carousel.scrollLeft) === carousel.scrollWidth - carousel.offsetWidth){
     carousel.classList.add("no-transition")
    carousel.scrollLeft=carousel.offsetWidth;
     carousel.classList.remove("no-transition")
 }
//  clear existing timeout and star autoplay if mouse not hovering overthe carousel

clearTimeout(timeoutId);

 if(!wrapper.matches(":hover")) autoPlay();
}


carousel.addEventListener('scroll',infiniteScroll);


// creating autoplay functionality in carousel
const autoPlay=()=>{
    if(window.innerWidth<800){
        return;
    }
    // autoplays the carousel after 2500 seconds
    timeoutId=setTimeout(()=>carousel.scrollLeft += firstCardWidth,2500);
}
// function declaration
autoPlay();
const wrapper=document.querySelector('.wrapper');
wrapper.addEventListener('mouseenter',()=> clearTimeout(timeoutId));
wrapper.addEventListener('mouseleave',autoPlay);