/*jslint browser, this, long, white */
(function () {
    "use strict";

    function Navigation(root) {
        this.root = root;
        this.desktop = window.matchMedia("(min-width:64rem)");
        this.toggle = root.querySelector("button");
        this.groups = root.querySelectorAll("li button");
    }

    Navigation.prototype.setGroup = function (button, open) {
        button.setAttribute("aria-expanded", String(open));
        button.nextElementSibling.hidden = !open;
    };

    Navigation.prototype.expand = function (open) {
        const nav = this;
        nav.toggle.setAttribute("aria-expanded", String(open));
        nav.groups.forEach(function (item) {
            nav.setGroup(item, open);
        });
    };

    Navigation.prototype.mount = function () {
        const nav = this;
        document.addEventListener("click", function (event) {
            const button = event.target.closest("button");
            if (!nav.root.contains(event.target) || event.target.closest("a")) {
                nav.expand(false);
            } else if (button === nav.toggle) {
                nav.expand(button.getAttribute("aria-expanded") !== "true");
            } else if (button) {
                nav.setGroup(button, button.nextElementSibling.hidden);
            }
        });
        nav.root.addEventListener("pointerover", function (event) {
            const button = event.target.closest("li button");
            if (button && nav.desktop.matches && event.pointerType === "mouse") {
                nav.expand(false);
                nav.setGroup(button, true);
            }
        });
        nav.root.addEventListener("pointerout", function (event) {
            const group = event.target.closest("#sections > li");
            if (nav.desktop.matches && group && !group.contains(event.relatedTarget)) {
                nav.expand(false);
            }
        });
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && nav.root.querySelector("[aria-expanded=true]")) {
                nav.expand(false);
                if (!nav.desktop.matches) {
                    nav.toggle.focus();
                }
            }
        });
        nav.root.addEventListener("focusout", function (event) {
            if (event.relatedTarget && !nav.root.contains(event.relatedTarget)) {
                nav.expand(false);
            }
        });
        nav.desktop.addEventListener("change", function () {
            nav.expand(false);
        });
    };

    const navigation = new Navigation(document.querySelector(".toolbar"));
    navigation.mount();
}());
