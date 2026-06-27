///////////////////////////////////////////////////////////
//Get curr year
const yearEl = document.querySelector(".year");
const currentYear = new Date().getFullYear();
yearEl.textContent = currentYear;

///////////////////////////////////////////////////////////
//Make mobile navigation work
const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");

btnNavEl.addEventListener("click", function () {
  headerEl.classList.toggle("nav-open");
});

///////////////////////////////////////////////////////////

//Smooth scrolling on safari

const allLinks = document.querySelectorAll("a:link");

allLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const href = link.getAttribute("href");

    //Scroll back to top
    if (href === "#")
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    //Scroll to other links
    if (href !== "#" && href.startsWith("#")) {
      const sectionEl = document.querySelector(href);
      console.log(sectionEl);
      sectionEl.scrollIntoView({ behavior: "smooth" });
    }

    //close mobile navigation
    if (link.classList.contains("main-nav-link")) {
      headerEl.classList.toggle("nav-open");
    }
  });
});

///////////////////////////////////////////////////////////
// Sticky navigation

const sectionHeroEl = document.querySelector(".section-hero");
// We observe the hero section so we know when it leaves/enters the viewport.
// The observer's callback runs whenever the visibility of the target
// crosses the thresholds defined in the options below.
const Obs = new IntersectionObserver(
  function (entries) {
    // `entries` is an array of IntersectionObserverEntry objects.
    // We only observe one element, so use the first entry.
    const ent = entries[0];

    // `ent.isIntersecting` is true when the target is inside the root
    // (the viewport when `root` is `null`). When it's false the hero
    // has scrolled out of view (past the trigger point).
    if (!ent.isIntersecting) {
      // Add a single class to `body` so CSS can switch the whole page
      // into the "sticky" state (e.g. make the header fixed).
      document.body.classList.add("sticky");
    }

    if (ent.isIntersecting) {
      // Remove the class when the hero is back in view.
      document.body.classList.remove("sticky");
    }
  },
  {
    // `root: null` means we use the browser viewport as the root.
    root: null,

    // `threshold: 0` fires the callback as soon as even one pixel
    // of the target enters or leaves the root. Good for toggling
    // a state as soon as the section crosses the boundary.
    threshold: 0,

    // `rootMargin` shifts the root bounding box. Here `-80px` moves
    // the virtual boundary upward by 80px so the callback runs earlier
    // (useful to account for the header height). You can compute this
    // dynamically if your header height changes.
    rootMargin: "-80px",
  },
);

// Start observing the hero section.
Obs.observe(sectionHeroEl);

///////////////////////////////////////////////////////////

// Fixing flexbox gap property missing in some Safari versions
function checkFlexGap() {
  var flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";

  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));

  document.body.appendChild(flex);
  var isSupported = flex.scrollHeight === 1;
  flex.parentNode.removeChild(flex);
  console.log(isSupported);

  if (!isSupported) document.body.classList.add("no-flexbox-gap");
}
checkFlexGap();

// https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js

/*
.no-flexbox-gap .main-nav-list li:not(:last-child) {
  margin-right: 4.8rem;
}

.no-flexbox-gap .list-item:not(:last-child) {
  margin-bottom: 1.6rem;
}

.no-flexbox-gap .list-icon:not(:last-child) {
  margin-right: 1.6rem;
}

.no-flexbox-gap .delivered-faces {
  margin-right: 1.6rem;
}

.no-flexbox-gap .meal-attribute:not(:last-child) {
  margin-bottom: 2rem;
}

.no-flexbox-gap .meal-icon {
  margin-right: 1.6rem;
}

.no-flexbox-gap .footer-row div:not(:last-child) {
  margin-right: 6.4rem;
}

.no-flexbox-gap .social-links li:not(:last-child) {
  margin-right: 2.4rem;
}

.no-flexbox-gap .footer-nav li:not(:last-child) {
  margin-bottom: 2.4rem;
}

@media (max-width: 75em) {
  .no-flexbox-gap .main-nav-list li:not(:last-child) {
    margin-right: 3.2rem;
  }
}

@media (max-width: 59em) {
  .no-flexbox-gap .main-nav-list li:not(:last-child) {
    margin-right: 0;
    margin-bottom: 4.8rem;
  }
}
*/
