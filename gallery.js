function initGallery() {
    const gallery = document.getElementById("gallery");
    const track = gallery.querySelector(".track");
    const slides = track.querySelectorAll(".slide");
    const prev = gallery.querySelector(".arrow-prev");
    const next = gallery.querySelector(".arrow-next");
    const dots = document.getElementById("pager-dots");
    const status = document.getElementById("pager-status");
    let page = 0;
    let touchStartX = 0;

    // Сколько изображений помещается на экране, задаёт CSS (--per-view).
    function getPerView() {
        const style = window.getComputedStyle(track);
        return parseInt(style.getPropertyValue("--per-view"), 10) || 1;
    }

    function getPageCount() {
        return Math.ceil(slides.length / getPerView());
    }

    function goTo(newPage) {
        const count = getPageCount();
        page = (newPage + count) % count;
        render();
    }

    function render() {
        const perView = getPerView();
        const count = getPageCount();
        page = Math.min(page, count - 1);

        // Последняя страница не уходит за край галереи.
        const index = Math.min(page * perView, slides.length - perView);
        const shift = index * 100 / perView;
        track.style.transform = "translateX(-" + shift + "%)";

        dots.textContent = "";
        Array.from({"length": count}, function (ignore, i) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "dot";
            dot.setAttribute("aria-label", "Страница " + (i + 1));
            if (i === page) {
                dot.classList.add("active");
                dot.setAttribute("aria-current", "true");
            }
            dot.addEventListener("click", function () {
                goTo(i);
            });
            dots.appendChild(dot);
        });

        status.textContent = "Страница " + (page + 1) + " из " + count;
    }

    prev.addEventListener("click", function () {
        goTo(page - 1);
    });

    next.addEventListener("click", function () {
        goTo(page + 1);
    });

    // Прокрутка свайпом на сенсорных экранах.
    track.addEventListener("touchstart", function (event) {
        touchStartX = event.changedTouches[0].clientX;
    }, {"passive": true});

    track.addEventListener("touchend", function (event) {
        const distance = event.changedTouches[0].clientX - touchStartX;
        if (distance < -40) {
            goTo(page + 1);
        } else if (distance > 40) {
            goTo(page - 1);
        }
    }, {"passive": true});

    window.addEventListener("resize", render);

    render();
}

window.addEventListener("DOMContentLoaded", initGallery);
