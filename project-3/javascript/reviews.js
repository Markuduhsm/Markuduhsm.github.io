/*jslint browser, this, long, white */
(function () {
    "use strict";

    function ReviewSlider(card) {
        this.slides = card.querySelectorAll("article");
        this.index = 0;
        this.display = card.querySelector("b");
        this.root = card;
    }

    ReviewSlider.prototype.turn = function (direction) {
        const total = this.slides.length;
        this.slides[this.index].inert = true;
        this.index = (total + this.index + direction) % total;
        this.slides[this.index].inert = false;
        this.display.textContent = String(this.index + 1).padStart(2, "0");
    };

    ReviewSlider.prototype.connect = function () {
        const slider = this;
        const stack = slider.root.querySelector(".stack");
        let from;
        slider.root.addEventListener("click", function (event) {
            const button = event.target.closest("button");
            if (button) {
                slider.turn(button.previousElementSibling ? 1 : -1);
            }
        });
        slider.root.addEventListener("keydown", function (event) {
            if (event.key === "ArrowLeft") {
                slider.turn(-1);
            } else if (event.key === "ArrowRight") {
                slider.turn(1);
            }
        });
        stack.addEventListener("touchstart", function (event) {
            from = event.touches[0];
        }, {passive: true});
        stack.addEventListener("touchend", function (event) {
            const to = event.changedTouches[0];
            const dx = from.clientX - to.clientX;
            if (Math.abs(dx) > Math.max(45, Math.abs(from.clientY - to.clientY))) {
                slider.turn(Math.sign(dx));
            }
        });
    };

    const reviews = new ReviewSlider(document.querySelector(".viewer"));
    reviews.connect();
}());
