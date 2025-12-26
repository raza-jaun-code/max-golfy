var crsr= document.querySelector("#cursor");
var sections = document.querySelectorAll(".page9-sections");
var heading = document.querySelector(".page9-heading");

document.addEventListener("mousemove",function(valve){
    gsap.to(crsr,{
        x:valve.x-170+"px",
        y:valve.y-170+"px",
    })
})

gsap.to("nav",{
    backgroundColor:"#000",
    duration:0.5,
    opacity:"0.8",
    height:"100px",
    scrollTrigger:{
        trigger:"nav",
        scroller:"body",
        start:"top -5%",
        end: "top -11%",
        scrub:2
    }
})

gsap.to("#main",{
    backgroundColor:"#000",
    duration:0.5,
    scrollTrigger:{
        trigger:"#main",
        scroller:"body",
        start:"top -20%",
        end:"top -80%",
        scrub:4
    }
})

var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
for(var i=0;i<sections.length;i++){
    sections[i].addEventListener("mouseenter",function(){
        heading.style.webkitTextStroke= "1px #A5D621";
        heading.style.transition="all ease 0.5s"
    })
    
    sections[i].addEventListener("mouseleave",function(){
        heading.style.webkitTextStroke= "1px #fff";
    })
}
