document.addEventListener("DOMContentLoaded", () => {
    //load function
    function onLoadPageShowElement(selector) {
        window.addEventListener("load", () => {
            const element = document.querySelector(selector)
            if (element) {
                element.classList.add("load")
            }
        })
    }
    onLoadPageShowElement(".navbar")
    onLoadPageShowElement(".hero-content")
    onLoadPageShowElement(".hero-buttons")
    onLoadPageShowElement(".hero-image img")

    function onScrollElementAddClassList(selector, scroll) {
        window.addEventListener("scroll", () => {
            const element = document.querySelector(selector)
            const scrollY = window.scrollY
            if (scrollY > scroll) {
                element.classList.add("scrolled")
            } else {
                element.classList.remove("scrolled")
            }
        })
    }
    onScrollElementAddClassList(".header", 150)
    onScrollElementAddClassList(".back-to-top", 500)
    //scroll function2
    function onScrollPageShowElements(selector) {
        window.addEventListener("scroll", () => {
            const elements = document.querySelectorAll(selector)
            elements.forEach(element => {
                const rect = element.getBoundingClientRect()
                const windowHeight = window.innerHeight
                if (rect.top < windowHeight - 100 && rect.bottom > 100) {
                    element.classList.add("scrolled")
                } else {
                    element.classList.remove("scrolled")
                }
            })
        })
    }
    onScrollPageShowElements(".line")
    onScrollPageShowElements(".about-desc")
    onScrollPageShowElements(".about-card")
    onScrollPageShowElements(".section-title")
    onScrollPageShowElements(".skill-card")
    onScrollPageShowElements(".project-card")
    onScrollPageShowElements(".faq-item")

        const loader = document.querySelector(".loader-wrapper")
    setTimeout(() => {
        loader.classList.add("hide")
    },2000)

    const sections = document.querySelectorAll("section[id]")
    const navLinks = document.querySelectorAll(".nav-link")
    window.addEventListener("scroll", () => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect()
            if (rect.top < window.innerHeight - 400 && rect.bottom > 200) {
                const id = section.id
                navLinks.forEach(link => link.classList.remove("active"))
                const isActiveLink = document.querySelector(`.nav-link[href="#${id}"]`)
                if (isActiveLink) {
                    isActiveLink.classList.add("active")
                }
            }
        })
    })
    navLinks.forEach((link, index) => {
        if (link.classList.contains("active")) {
            localStorage.setItem("activeLink", index)
        }
    })
    window.addEventListener("load", () => {
        const storedLinks = localStorage.getItem("activeLink") 
        if (storedLinks) {
            navLinks[storedLinks].classList.add("active")
        }
        
    })
    const menu = document.querySelector(".menu-toggle")
    const spanMenu = document.querySelectorAll(".menu-toggle span")
    const navMenu = document.querySelector(".nav-menu")
    const navLinkItems = document.querySelectorAll(".nav-link")

    menu.addEventListener("click", () => {
        navMenu.classList.toggle("active")
        spanMenu.forEach(span => {
            span.classList.toggle("open")
            menu.classList.toggle("open")
        })
    })
    navLinkItems.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("open")
            spanMenu.forEach(span => {
                span.classList.remove("open")
                navMenu.classList.remove("active")
            })
        })
    })
    document.addEventListener("click", (e) => {
        const isClickOnMenu = menu.contains(e.target)
        const isClickOnLinks = navMenu.contains(e.target)
        if (!isClickOnMenu && !isClickOnLinks && navMenu.classList.contains("active")) {
            navMenu.classList.remove("active")
            spanMenu.forEach(span => {
                span.classList.remove("open")
                menu.classList.remove("open")
            })
        }
    })
    const faqItems = document.querySelectorAll(".faq-item")
    faqItems.forEach((faqItem, index )=> { // استفاده از ایندکس که شمارنده اون ایتم میشه
        faqItem.addEventListener("click", () => {
            if (faqItem.classList.contains("active")) {
                localStorage.removeItem("openFaq")
                faqItem.classList.remove("active")
            } else {
                localStorage.setItem("openFaq", index)// ذخیره کردن شماره اون ایتم که روش کلیک شده
                faqItem.classList.add("active")
            }

        })

        document.addEventListener("click", (e) => {
            if (!faqItem.contains(e.target)) {
                faqItem.classList.remove("active")
            }
        })

    })
    window.addEventListener("load", () => {
        const storedFaq = localStorage.getItem("openFaq") // در این شماره اون ایتم ذخیره شده مثل 0 و1 و 2
        if (storedFaq) {
                faqItems[storedFaq].classList.add("active")// اون ایتمی رو انتخاب کن که داخل لوکال استورج ذخیره شده یعنی همون شماره  index
            // برای مثال اگر ایتم اول فعال بود میشه faqItems[0]
        }
    })
    const contactForm = document.getElementById("contactForm")
    const nameInput = document.getElementById("nameInput")
    const emailInput = document.getElementById("emailInput")
    const messageInput = document.getElementById("messageInput")
    const formStatus = document.getElementById("formStatus")
    contactForm.addEventListener("input", () => {
        const formData = {
            name: nameInput.value,
            email: emailInput.value,
            message: messageInput.value
        }
        localStorage.setItem("formData", JSON.stringify(formData))
    })
    window.addEventListener("load", () => {
        const storedFormData = localStorage.getItem("formData")
        if (storedFormData) {
            const parseData = JSON.parse(storedFormData)
            nameInput.value = parseData.name
            emailInput.value = parseData.email
            messageInput.value = parseData.message
        }
    })
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault()
        formStatus.textContent = "Sending..."
        setTimeout(() => {
            formStatus.textContent = "Message sent succcessfully ✔"
            formStatus.style.animation = "none"
            contactForm.reset()
        }, 3000)
    })

       

})
