const elements = document.querySelectorAll(
    "section, div, img, h1, h2, button, .impacto p"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

elements.forEach((element) => {
    element.classList.add("hidden");
    observer.observe(element);
});