gsap.registerPlugin(ScrollTrigger);
const locoScroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true,
  lerp:0.02
});
locoScroll.on("scroll", ScrollTrigger.update);
ScrollTrigger.scrollerProxy(".main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  pinType: document.querySelector(".main").style.transform ? "transform" : "fixed"
});
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
ScrollTrigger.refresh();



let nav = document.querySelector(".nav");

let tl = gsap.timeline();
tl.from(
  nav,
  {
    y: -100,
    opacity: 0,
    duration: 0.8,
  },
  "anim"
);

tl.from(".nav-right", {
  x: -100,
  opacity: 0,
  duration: 0.8,
});

tl.from(
  ".page1-left-top-img img",
  {
    y: 100,
    opacity: 0,
    duration: 1,
  },
  "anim"
);

tl.from(
  ".page1-left-top-img",
  {
    y: 100,
    opacity: 0,
    duration: 2,
  },
  "anim"
);
tl.from(
  ".page1-top-right-img",
  {
    x: -100,
    opacity: 0,
    duration: 1,
  },
  "-=.5"
);
tl.from(
  ".page1-right-img img",
  {
    y: 100,
    opacity: 0,
    duration: 1,
  },
  "-=.5"
);

tl.from(".page1-content", {
  y: -100,
  opacity: 0,
  duration: 1,
});
tl.from(
  ".space img",
  {
    y: 40,
    opacity: 0,
    duration: 0.8,
  },
  "same"
);
tl.from(
  ".creative",
  {
    y: 20,
    opacity: 0,
    duration: 0.7,
  },
  "same"
);
tl.from(
  ".page1-bot-left-img img",
  {
    x: -100,
    opacity: 0,
    duration: 1,
  },
  "page1"
);
tl.from(
  ".page1-bot-left-imgp p",
  {
    x: -100,
    opacity: 0,
    duration: 1,
  },
  "page1"
);

let bl = gsap.timeline();
bl.from(".page2-heading", {
  y: -150,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".page2-heading",
    scroller: ".main",
    start: "top 50%",
    end: "top 52%",
    // markers: true,
    scrub: 2,
  },
});
bl.from(".card", {
  y: -200,
  opacity: 0,
  duration: 1,
  stagger: 1,
  delay: 1,
  scrollTrigger: {
    trigger: ".card",
    scroller: ".main",
    start: "top 40%",
    end: "top 20%",
    // markers: true,
    scrub: 4,
  },
});
bl.from("#secoundcard i", {
  scale: 0,
  rotate: "360deg",
  duration: 1,
  scrollTrigger: {
    trigger: "#secoundcard i",
    scroller: ".main",
    start: "top 90%",
    end: "top 75%",
    // markers: true,
    scrub: 4,
  },
});
bl.from(".page2-content", {
  y: -250,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".page2-content",
    scroller: ".main",
    start: "top 10%",
    end: "top -20%",
    // markers: true,
    scrub: 4,
  },
});

bl.from(".page2-left-img", {
  y: 100,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".page2-left-img",
    scroller: ".main",
    start: "top 50%",
    end: "top 20%",
    // markers: true,
    scrub: 3,
  },
});
bl.from(".page2-bot-num-div",{
    y: -100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".page2-bot-num-div",
        scroller: ".main", 
        start: "top 90%",
        end: "top 20%",
        // markers: true,
        scrub: 2,
    }
})
bl.from(".page2-right-bot p",{
    y: -100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".page2-right-bot p",
        scroller: ".main",
        start: "top 90%",
        end: "top 20%",
        // markers: true,
        scrub: 2,
    }
})
bl.from(".page3-top",{
    y: -60,
    opacity: 0,
    duration: 1,
    rotate:"-3deg",
    scrollTrigger: {
        trigger: ".page3-top",
        scroller: ".main",
        start: "top 40%",
        end: "top 35%",
        // markers: true,
        scrub: 2,
    }
})
bl.from(".h-2",{
    y: -50,
    opacity: 0,
    duration: 1,
    delay:.5,
    rotate:"-3deg",
    scrollTrigger: {
        trigger: ".h-2",
        scroller: ".main",
        start: "top 50%",
        end: "top 52%",
        // markers: true,
        scrub: 2,
    }
})
bl.from(".page3-img",{
    y: 100,
    opacity: 0,
    duration: 1,
    rotate:"3deg",
    stagger:1,
    scrollTrigger: {
        trigger: ".page3-img",
        scroller: ".main",
        start: "top 80%",
        end: "top -80%",
        // markers: true,
        scrub: 2,
    }
})
bl.from(".page4 img",{
    y: -100,
    opacity: 0,
    duration: 1,
    stagger:1,
    scrollTrigger: {
        trigger: ".page4 img",
        scroller: ".main",
        start: "top 50%",
        end: "top 30%",
        // markers: true,
        scrub: 5,
    }
})
let tl2 = gsap.timeline();
tl2.from(".page5-cover",{
    y: 300,
    // scale:0.8,
    opacity:0,
    duration: 2,
    // ease: "elastic",
    scrollTrigger: {
        trigger: ".page5-cover .page5",
        scroller: ".main",
        start: "top 90%",
        end: "top 55%",
        // markers: true,
        scrub: 2,
    }
})
tl2.from(".page5>p",{
    y: -100,
    opacity: 0,
    duration: 1,
    stagger: 0.5,
    scrollTrigger: {
        trigger: ".page5>p",
        scroller: ".main",
        start: "top 60%",
        end: "top 55%",
        // markers: true,
        scrub: 2,
    }
})
tl2.from(".page5>h1",{
    y: 100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".page5>h1",
        scroller: ".main",
        start: "top 90%",
        end: "top 40%",
        // markers: true,
        scrub: 2,
    }
})
tl2.from(".page5-contain",{
    y: 200,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".page5-contain",
        scroller: ".main",
        start: "top 99%",
        end: "top 95%",
        // markers: true,
        scrub: 2,
    }
})
tl2.from(".page5>h5",{
    y: 40,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".page5>h5",
        scroller: ".main",
        start: "top 95%",
        end: "top 85%",
        // markers: true,
        scrub: 2,
    }
})
tl2.from(".page5-img img",{
    y: -100,
    opacity: 0,
    duration: 1,
    stagger:1,
    scrollTrigger: {
        trigger: ".page5-img img",
        scroller: ".main",
        start: "top 85%",
        end: "top 80%",
        // markers: true,
        scrub: 2,
    }
})
tl2.from(".container-page5 .left",{
    y: -100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".container-page5 .left",
        scroller: ".main",
        start: "top 99%",
        end: "top 95%",
        // markers: true,
        scrub: 2,
    }
})
tl2.from(".but button",{
    y: -100,
    opacity: 0,
    duration: 1,
    stagger:.5,
    scrollTrigger: {
        trigger: ".but button",
        scroller: ".main",
        start: "top 99%",
        end: "top 98%",
        // markers: true,
        scrub: 3,
    }
})
tl2.from(".bot-right-page5 p",{
    y: -100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".bot-right-page5 p",
        scroller: ".main",
        start: "top 100%",
        end: "top 100%",
        markers: true,
        scrub: 2,
    }
})