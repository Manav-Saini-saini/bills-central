const accordions = document.querySelectorAll(".utility-accordion");

    const utilityImages = [
        "./assets/images/png/profile1.png",
        "./assets/images/jpg/business2.jpg",
        "./assets/images/jpg/women.jpg",
        "./assets/images/jpg/women2.jpg"
    ];

    const utilityImage = document.getElementById("utility-image");

    accordions.forEach((accordion, index) => {

        const button = accordion.querySelector(".accordion-btn");

        button.addEventListener("click", () => {

            const isActive = accordion.classList.contains("active");

            accordions.forEach((item) => {

                item.classList.remove("active", "shadow-[0_4px_15px_rgba(0,63,99,0.12)]");

                const content = item.querySelector(".accordion-content");
                const arrow = item.querySelector(".accordion-arrow");
                const icon = item.querySelector(".accordion-icon");
              

                content.classList.remove("grid-rows-[1fr]");
                content.classList.add("grid-rows-[0fr]");

                arrow.classList.remove("rotate-180");

                icon.classList.remove("bg-[#003F63]", "text-white");
                icon.classList.add("bg-[#E8F8FC]", "text-[#00A8E8]");

            });

            if (!isActive) {

                accordion.classList.add(
                    "active",
                    "shadow-[0_4px_15px_rgba(0,63,99,0.12)]"
                );

                const content = accordion.querySelector(".accordion-content");
                const arrow = accordion.querySelector(".accordion-arrow");
                const icon = accordion.querySelector(".accordion-icon");
               

                content.classList.remove("grid-rows-[0fr]");
                content.classList.add("grid-rows-[1fr]");

                arrow.classList.add("rotate-180");

                icon.classList.remove("bg-[#E8F8FC]", "text-[#00A8E8]");
                icon.classList.add("bg-[#003F63]", "text-white",);

                
              

                utilityImage.classList.add("opacity-0");

                setTimeout(() => {
                    utilityImage.src = utilityImages[index];
                    utilityImage.classList.remove("opacity-0");
                }, 250);

            }

        });

        button.addEventListener("mouseenter", () => {

            if (!accordion.classList.contains("active")) {
                accordion.classList.add("shadow-[0_4px_15px_rgba(0,63,99,0.10)]");
            }

        });

        button.addEventListener("mouseleave", () => {

            if (!accordion.classList.contains("active")) {
                accordion.classList.remove("shadow-[0_4px_15px_rgba(0,63,99,0.10)]");
            }

        });

    });

    const testimonialSwiper = new Swiper(".testimonialSwiper", {

        slidesPerView: 3,
    
        spaceBetween: 0,
    
        loop: true,
    
        speed: 700,
    
        navigation: {
    
            nextEl: ".testimonial-next",
    
            prevEl: ".testimonial-prev",
    
        },
    
        breakpoints: {
            320: {
    
                slidesPerView: 1,
    
            },

            640: {
    
                slidesPerView: 1.6,
    
            },
    
            768: {
    
                slidesPerView: 2,
    
            },
    
            1024: {
    
                slidesPerView: 3,
    
            }
    
        }
    
    });

    const faqs = document.querySelectorAll(".faq");

faqs.forEach((faq) => {

    const btn = faq.querySelector(".faq-btn");

    btn.addEventListener("click", () => {

        const content = faq.querySelector(".faq-content");
        const title = faq.querySelector(".faq-title");
        const icon = faq.querySelector(".icon");

        const isOpen = content.style.maxHeight !== "0px";

        // Close all FAQs
        faqs.forEach((item) => {

            const c = item.querySelector(".faq-content");
            const t = item.querySelector(".faq-title");
            const i = item.querySelector(".icon");

            c.style.maxHeight = "0px";
            c.classList.remove("opacity-100");
            c.classList.add("opacity-0");

            item.classList.remove("bg-[#0B3A63]");
            item.classList.add("bg-white");

            t.classList.remove("text-white");
            t.classList.add("text-[#1F2937]");

            i.textContent = "+";
            i.classList.remove("border-white", "text-white");
            i.classList.add("border-[#1F2937]", "text-[#1F2937]");
        });

        // Open clicked FAQ if it wasn't already open
        if (!isOpen) {

            content.style.maxHeight = content.scrollHeight + "px";
            content.classList.remove("opacity-0");
            content.classList.add("opacity-100");

            faq.classList.remove("bg-white");
            faq.classList.add("bg-[#0B3A63]");

            title.classList.remove("text-[#1F2937]");
            title.classList.add("text-white");

            icon.textContent = "−";
            icon.classList.remove("border-[#1F2937]", "text-[#1F2937]");
            icon.classList.add("border-white", "text-white");
        }

    });

});