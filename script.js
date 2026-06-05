gsap.registerPlugin(ScrollTrigger);

// Mouse follower
Shery.mouseFollower();

// Magnet effect
Shery.makeMagnet(".magnet");

// Hover media circle
Shery.hoverWithMediaCircle(".hvr", {
  videos: ["./0.mp4", "./2.mp4", "./3.mp4"],
});

// Left side text scroll animation
gsap.to(".fleftelm", {
  scrollTrigger: {
    trigger: "#fimages",
    pin: true,
    start: "top top",
    end: "bottom bottom",
    endTrigger: ".last",
    scrub: 1,
  },
  y: "-300%",
  ease: "none",
});

// Shery image effect
Shery.imageEffect(".images", {
  style: 4,
});