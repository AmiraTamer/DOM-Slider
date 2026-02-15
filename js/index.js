var imgList=Array.from(document.querySelectorAll(".item img"));
var lightContainer=document.querySelector(".light-container");
var closeBtn = document.getElementById('close');
var box = document.querySelector('.box');
var nextBtn=document.getElementById('next');
var prevBtn=document.getElementById('prev');


var index;


closeBtn.addEventListener('click',function(){
    closeSlide();
});



nextBtn.addEventListener('click',function(){

    nextSlide();
});


prevBtn.addEventListener('click',function(){

    prevSlide();
  
});


document.addEventListener('keydown',function(e){

    if( !lightContainer.classList.contains('d-none')){

        if(e.key === "ArrowRight"){
        nextSlide();
    }
    else if(e.key === "ArrowLeft"){
        prevSlide();
    }
    else if(e.key === "Escape"){
        closeSlide();
    }

    }
});


document.addEventListener('click',function(e){
    
    if(e.target === lightContainer){
        closeSlide();
    }
});



for (let i = 0; i < imgList.length; i++) {
    imgList[i].addEventListener("click" , function(e){
        console.log(e.target.getAttribute("src")); //clicked source
        index = imgList.indexOf(e.target) //current index
        // console.log( index);
       
        lightContainer.classList.remove('d-none');
        box.style.backgroundImage =`url(${e.target.getAttribute("src")})`;

    });
    
}


function closeSlide() {
    lightContainer.classList.add('d-none'); 
}



function nextSlide(){ 
     index++;
    if(index === imgList.length ){
        index = 0;
    }

    console.log(imgList[index].getAttribute("src"));
    
    box.style.backgroundImage =`url(${imgList[index].getAttribute("src")})`;
}



function prevSlide() {
    index--;
    if(index < 0 ){
        index = imgList.length-1;
    }

    console.log(imgList[index].getAttribute("src"));
    
    box.style.backgroundImage =`url(${imgList[index].getAttribute("src")})`;
}




