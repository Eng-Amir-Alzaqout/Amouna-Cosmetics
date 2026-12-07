// 1. عداد السلة عند الضغط على Add to Bag
let cartCount = 0;
const cartCountElement = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach((button) => {
    button.addEventListener("click", () => {
        cartCount++;
        cartCountElement.innerText = cartCount;

        // تغيير نص ولون الزر مؤقتاً لتأكيد الإضافة
        button.innerText = "Added ✓";
        button.classList.add("added");

        setTimeout(() => {
            button.innerText = "Add to Bag";
            button.classList.remove("added");
        }, 1200);
    });
});

// 2. تلوين الرابط النشط في الهيدر أثناء التمرير
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 160;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});