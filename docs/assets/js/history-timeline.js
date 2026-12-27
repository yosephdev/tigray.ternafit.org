/* Draws the history timeline as the reader scrolls. The full timeline is
   already on the page, so nothing is lost without GSAP or with reduced motion. */
window.addEventListener("load", function () {
  var list = document.getElementById("tkb-timeline");
  if (!list || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", function () {
    list.classList.add("is-animated");
    gsap.fromTo(list, { "--tkb-progress": 0 }, {
      "--tkb-progress": 1,
      ease: "none",
      scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: true }
    });
    list.querySelectorAll("li").forEach(function (item) {
      ScrollTrigger.create({
        trigger: item,
        start: "top 60%",
        onEnter: function () { item.classList.add("is-reached"); },
        onLeaveBack: function () { item.classList.remove("is-reached"); }
      });
    });
    return function () { list.classList.remove("is-animated"); };
  });
});
