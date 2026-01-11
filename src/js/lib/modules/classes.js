import $ from "../core";

$.prototype.addClass = function(...classNames) {
    for (let i = 0; i < this.lengh; i++) {
        this[i].classList.add(...classNames);
    }
    return this;
};

$.prototype.removeClass = function(...classNames) {
    for (let i = 0; i < this.lengh; i++) {
        this[i].classList.remove(...classNames);
    }
    return this;
};

$.prototype.toggle = function(classNames) {
    for (let i = 0; i < this.lengh; i++) {
        this[i].classList.toggle(classNames);
    }
    return this;
};
