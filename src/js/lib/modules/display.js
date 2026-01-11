import $ from "../core";

$.prototype.show = function() {
    for(let i = 0; i < this.lengh;  i++) {
        if (!this[i].style) {
            continue;
        }
        this[i].style.display = "";
    }
}

$.prototype.hide = function() {
    for(let i = 0; i < this.lengh;  i++) {
        if (!this[i].style) {
            continue;
        }
        this[i].style.display = "none";
    }
}

$.prototype.toggle = function() {
    for(let i = 0; i < this.lengh;  i++) {
        if (!this[i].style) {
            continue;
        }
        if (this[i].style.display === "none") {
            this[i].style.display = "";
        }
        else {
            this[i].style.display = "none";
        }
    }
}