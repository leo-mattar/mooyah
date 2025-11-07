function btnHover() {
  const buttons = document.querySelectorAll(
    ".button.order-now, .nav-cta-wrapper"
  );
  if (buttons.length === 0) return;

  buttons.forEach(btn => {
    const btnText = btn.querySelector(".btn-text, .btn-icon-content__text");
    if (!btnText) return;

    const tl = gsap.timeline({ paused: true });
    const wordSplit = new SplitText(btnText, {
      type: "words",
      wordsClass: "word",
    });

    gsap.utils.toArray(wordSplit.words).forEach(word => {
      const charSplit = new SplitText(word, {
        type: "chars",
        charsClass: "char",
      });

      tl.to(
        charSplit.chars,
        {
          y: "-2em",
          rotation: "5deg",
          stagger: 0.015,
          duration: 0.4,
          ease: "elastic.in(1, 1)",
        },
        "A"
      )
        .set(charSplit.chars, { y: "2em" }, "B")
        .to(
          charSplit.chars,
          {
            y: 0,
            rotation: "0deg",
            stagger: 0.02,
            duration: 0.8,
            ease: "elastic.out(0.4, 0.4)",
          },
          "C"
        );
    });

    btn.addEventListener("mouseenter", () => tl.play());
    btn.addEventListener("mouseleave", () => tl.reverse());
  });
}

function marquee() {
  const marqueeTracks = document.querySelectorAll(".c-marquee");
  if (marqueeTracks) {
    marqueeTracks.forEach(marqueeTrack => {
      initMarqueeTrack(marqueeTrack);
    });

    function initMarqueeTrack(marqueeTrack) {
      let marqueeDuplications = 2, // ADJUST IF MORE DUPLICATIONS ARE NEEDED
        marqueeSpeed = 50; // ADJUST TO CHANGE SPEED

      let marqueeListHTML = marqueeTrack.innerHTML;
      marqueeTrack.innerHTML += marqueeListHTML.repeat(marqueeDuplications);

      let fullMarqueeWidth =
        marqueeTrack.scrollWidth / (marqueeDuplications + 1);
      trackDuration = fullMarqueeWidth / marqueeSpeed;

      gsap.to(marqueeTrack, {
        x: () => `-${fullMarqueeWidth}px`,
        ease: "none",
        duration: trackDuration,
        repeat: -1,
      });
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  btnHover();
  marquee();
});
