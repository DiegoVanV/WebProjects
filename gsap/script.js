gsap.registerPlugin(ScrollTrigger);

gsap.to(".square", {
    scrollTrigger: {
        trigger: ".circle",
        start: "top 80%",
        toggleActions: "play pause resume pause",
    },
    rotation: 360, 
    duration: 2, 
    repeat: -1, 
    x: -300,
    ease: "power1.inOut",
    yoyo: true,
}, 0);

gsap.to(".circle", {    
    scrollTrigger: {
        trigger: ".circle",
        start: "top 80%",
        toggleActions: "play pause resume pause",
    }, 
    duration: 1,
    repeat: -1,
    x: 300,
    y: 100,
    scale: 0.5,
    ease: "power1.inOut",
    yoyo: true,
}, 0);