/*==========================================================
FILE : script.js
PART 1 OF ?
Janta Premium Luxury Landing Page
==========================================================*/

/*==========================================================
CONFIGURATION
==========================================================*/

const PRICE = 120;

const WHATSAPP_NUMBER = "919215226268";

/*==========================================================
ELEMENTS
==========================================================*/

const quantityElement =
document.getElementById("quantity");

const subtotalElement =
document.getElementById("subtotal");

const unitPriceElement =
document.getElementById("unitPrice");

const plusButton =
document.getElementById("plus");

const minusButton =
document.getElementById("minus");

const orderForm =
document.getElementById("orderForm");

const progressBar =
document.getElementById("scrollProgress");

const backToTop =
document.getElementById("backToTop");

const header =
document.getElementById("header");

/*==========================================================
STATE
==========================================================*/

let quantity = 1;

/*==========================================================
INITIALIZE PRICE
==========================================================*/

function formatPrice(value){

    return `₹${value}`;

}

function updatePrice(){

    unitPriceElement.textContent =
    formatPrice(PRICE);

    subtotalElement.textContent =
    formatPrice(quantity * PRICE);

    quantityElement.textContent =
    quantity;

}

updatePrice();

/*==========================================================
QUANTITY
==========================================================*/

plusButton.addEventListener(

    "click",

    () => {

        quantity++;

        updatePrice();

    }

);

minusButton.addEventListener(

    "click",

    () => {

        if(quantity > 1){

            quantity--;

            updatePrice();

        }

    }

);

/*==========================================================
SCROLL PROGRESS
==========================================================*/

window.addEventListener(

    "scroll",

    () => {

        const scrollTop =
        window.pageYOffset;

        const documentHeight =
        document.documentElement.scrollHeight
        -
        window.innerHeight;

        const progress =
        (scrollTop/documentHeight)*100;

        progressBar.style.width =
        progress + "%";

    }

);

/*==========================================================
HEADER SHADOW
==========================================================*/

window.addEventListener(

    "scroll",

    () => {

        if(window.scrollY > 40){

            header.classList.add(
                "scrolled"
            );

        }

        else{

            header.classList.remove(
                "scrolled"
            );

        }

    }

);

/*==========================================================
BACK TO TOP
==========================================================*/

window.addEventListener(

    "scroll",

    () => {

        if(window.scrollY > 500){

            backToTop.classList.add(
                "show"
            );

        }

        else{

            backToTop.classList.remove(
                "show"
            );

        }

    }

);

backToTop.addEventListener(

    "click",

    () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

);

/*==========================================================
ACTIVE NAVIGATION
==========================================================*/

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav a");

window.addEventListener(

    "scroll",

    () => {

        let current = "";

        sections.forEach(section=>{

            const top =
            section.offsetTop - 120;

            const height =
            section.offsetHeight;

            if(window.scrollY >= top){

                current =
                section.getAttribute("id");

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove(
                "active"
            );

            if(

                link.getAttribute("href")
                ===
                "#" + current

            ){

                link.classList.add(
                    "active"
                );

            }

        });

    }

);

/*==========================================================
INTERSECTION OBSERVER
==========================================================*/

const revealElements =
document.querySelectorAll(".reveal");

const observer =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add(
                "active"
            );

        }

    });

},

{

    threshold:.15

}

);

revealElements.forEach(element=>{

    observer.observe(element);

});

/*==========================================================
RIPPLE EFFECT
==========================================================*/

const rippleButtons =
document.querySelectorAll(".ripple");

rippleButtons.forEach(button=>{

    button.addEventListener(

        "click",

        function(e){

            const circle =
            document.createElement("span");

            const diameter =
            Math.max(

                this.clientWidth,

                this.clientHeight

            );

            circle.style.width =
            circle.style.height =
            diameter + "px";

            circle.style.left =
            e.offsetX
            -
            diameter/2
            +
            "px";

            circle.style.top =
            e.offsetY
            -
            diameter/2
            +
            "px";

            this.appendChild(circle);

            setTimeout(()=>{

                circle.remove();

            },650);

        }

    );

});

/*==========================================================
FORM VALIDATION
==========================================================*/

const nameInput =
document.getElementById("name");

const phoneInput =
document.getElementById("phone");

const addressInput =
document.getElementById("address");

const notesInput =
document.getElementById("notes");

const nameError =
document.getElementById("nameError");

const phoneError =
document.getElementById("phoneError");

const addressError =
document.getElementById("addressError");

/*==========================================================
CLEAR ERRORS
==========================================================*/

function clearErrors(){

    nameError.textContent = "";

    phoneError.textContent = "";

    addressError.textContent = "";

}

/*==========================================================
VALIDATION
==========================================================*/

function validateForm(){

    clearErrors();

    let valid = true;

    const name =
    nameInput.value.trim();

    const phone =
    phoneInput.value.trim();

    const address =
    addressInput.value.trim();

    if(name === ""){

        nameError.textContent =
        "Please enter your name.";

        valid = false;

    }

    if(phone === ""){

        phoneError.textContent =
        "Please enter your phone number.";

        valid = false;

    }

    else if(!/^[0-9]+$/.test(phone)){

        phoneError.textContent =
        "Phone number should contain digits only.";

        valid = false;

    }

    else if(phone.length < 10){

        phoneError.textContent =
        "Phone number must contain at least 10 digits.";

        valid = false;

    }

    if(address === ""){

        addressError.textContent =
        "Please enter your delivery address.";

        valid = false;

    }

    return valid;

}

/*==========================================================
WHATSAPP ORDER
==========================================================*/

function createMessage(){

    return `Hello Janta Premium,

I would like to order.

Name: ${nameInput.value.trim()}
Phone: ${phoneInput.value.trim()}
Address: ${addressInput.value.trim()}
Product: Janta Premium Rice
Variant: 1 kg Packet
Quantity: ${quantity}
Notes: ${notesInput.value.trim() || "-"}

Subtotal: ₹${quantity * PRICE}

Thank you.`;

}

orderForm.addEventListener(

    "submit",

    function(event){

        event.preventDefault();

        if(!validateForm()){

            return;

        }

        const message =
        encodeURIComponent(
            createMessage()
        );

        window.open(

            `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,

            "_blank"

        );

    }

);

/*==========================================================
LIVE INPUT CLEANUP
==========================================================*/

phoneInput.addEventListener(

    "input",

    ()=>{

        phoneInput.value =
        phoneInput.value.replace(
            /\D/g,
            ""
        );

    }

);

[nameInput,
 phoneInput,
 addressInput]

.forEach(input=>{

    input.addEventListener(

        "input",

        clearErrors

    );

});

/*==========================================================
PARALLAX HERO
==========================================================*/

const hero =
document.getElementById("hero");

window.addEventListener(

    "scroll",

    ()=>{

        if(window.innerWidth > 992){

            hero.style.backgroundPositionY =
            `${window.scrollY * 0.35}px`;

        }

    }

);

/*==========================================================
LAZY LOAD SUPPORT
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        updatePrice();

    }

);

/*==========================================================
END OF FILE
==========================================================*/

