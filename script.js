const sections = document.querySelectorAll(".section");

const revealOnScroll = () => {
    const triggerPoint = window.innerHeight - 100;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < triggerPoint) {
            section.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
