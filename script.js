var tl = gsap.timeline()

tl.from("h3", {
    y: -120,                 
    opacity: 0,
    scale: 1.2,
    filter: "blur(10px)",
    duration: 1.8,           
    ease: "power1.out",     
    stagger: {
        each: 0.35
    }
});




tl.from("h1", {
    y: 120,                  
    opacity: 0,
    scale: 0.9,              
    letterSpacing: "20px",   
    duration: 1.6,           
    ease: "power4.out",      
    stagger: {
        each: 0.45
    }
});


tl.from("#fire", {
    scale: 0.6,
    opacity: 0,
    y: 80,
    duration: 1.8,
    ease: "expo.out"
});



gsap.from("img",{
    x:-100,
    delay:1.6,
    opacity:0,
    rotate:45,
    stagger:0.4,
})