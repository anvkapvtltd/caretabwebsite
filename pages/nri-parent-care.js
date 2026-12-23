import Head from "next/head";
import React, { useEffect, useState } from "react";

/* =========================================================
   NRI Parent Care - Landing Page
   Header ke "NRI Parent Care" button se new tab me khulta hai.
   Is page par site ka Header/Footer nahi aata (dekho NriParentCare.hideLayout neeche)
========================================================= */

const PHONE = "+91-7891-444-333"
const PHONE_LINK = "tel:+917891444333"
const WHATSAPP_LINK = "https://wa.me/917891444333?text=" + encodeURIComponent("Hi CareTAB.ai, I live abroad and would like to know about care for my parents in India.")
const PAGE_URL = "https://caretab.ai/nri-parent-care"

// Hero me ghoomne wale shabd
const ROTATING_WORDS = ["Maa", "Papa", "Dadi", "Nana", "your parents"]

// Map par shehar (x, y = SVG coordinates) -> sab Delhi se jude hain
const DELHI = { x: 714, y: 171 }
const CITIES = [
    { name: "San Francisco", x: 160, y: 145 },
    { name: "Toronto", x: 279, y: 129 },
    { name: "London", x: 500, y: 107 },
    { name: "Dubai", x: 654, y: 180 },
    { name: "Singapore", x: 788, y: 246 },
    { name: "Sydney", x: 920, y: 344 },
]
const arcPath = (c) => {
    const mx = (c.x + DELHI.x) / 2
    const my = Math.min(c.y, DELHI.y) - Math.max(40, Math.abs(c.x - DELHI.x) * 0.22)
    return `M${c.x},${c.y} Q${mx},${my} ${DELHI.x},${DELHI.y}`
}

// "Jab aap wahan nahi ho sakte" - NRI families ki real situations
const SITUATIONS = [
    { icon: "fa-person-falling", title: "A fall or emergency at 3 AM your time", text: "Someone trained reaches your parents and keeps you informed, so you are not making frantic calls from another continent." },
    { icon: "fa-hospital-user", title: "Just discharged from hospital", text: "Nursing, wound care and physiotherapy at home so recovery continues safely." },
    { icon: "fa-heart-pulse", title: "Diabetes, BP or heart condition", text: "Regular check-ups and tests at home, with reports shared with you." },
    { icon: "fa-house-user", title: "Living alone at home", text: "A trained attendant for 12 or 24 hours for meals, mobility and medicines." },
    { icon: "fa-brain", title: "Memory loss or limited mobility", text: "Patient, routine-based support with supervision and companionship." },
    { icon: "fa-plane-departure", title: "You visit only once a year", text: "A care plan that keeps running between your visits." },
]

// Services - sab CareTAB ki existing service pages se link hain
const SERVICE_GROUPS = [
    {
        title: "Everyday Care",
        icon: "fa-hand-holding-heart",
        image: "/assets/img/nursingcare/Why-Choose-Care-tab-Nursing.jpg",
        text: "Trained attendants who help your parents with daily routines, so they are never alone with the hard parts of the day.",
        items: [
            { name: "Elderly Care Attendant", href: "/service/elderly-care-attendant-at-home" },
            { name: "Healthcare Attendant", href: "/service/healthcare-attendant-at-home" },
            { name: "12-Hour & 24-Hour Care", href: "/service/elderly-care-attendant-at-home" },
        ],
    },
    {
        title: "Medical Care at Home",
        icon: "fa-user-nurse",
        image: "/assets/img/service/nursing-care.jpg",
        text: "Skilled nurses, doctors and physiotherapists at home, working to hospital-standard protocols.",
        items: [
            { name: "Nursing Care at Home", href: "/service/nursing-care-at-home" },
            { name: "Doctor Consultation at Home", href: "/service/doctor-consultation-at-home" },
            { name: "Physiotherapy at Home", href: "/service/physiotherapy-at-home" },
            { name: "ICU Setup at Home", href: "/service/icu-setup-at-home" },
        ],
    },
    {
        title: "Tests at Home",
        icon: "fa-stethoscope",
        image: "/assets/img/ecg/ecg-at-home.webp",
        text: "No queues, no travel for your parents. Tests are done at home and reports reach you too.",
        items: [
            { name: "Preventive Health Checkup", href: "/diagnostics/preventive-health-checkup" },
            { name: "ECG at Home", href: "/diagnostics/ecg-at-home" },
            { name: "X-Ray at Home", href: "/diagnostics/x-ray-at-home" },
            { name: "PFT & Sleep Study at Home", href: "/diagnostics/pft-at-home" },
        ],
    },
    {
        title: "Equipment at Home",
        icon: "fa-wheelchair",
        image: "/assets/img/medical-equipment/Medical Equipment & Furniture.webp",
        text: "The right medical equipment delivered and set up at home, from a hospital bed to oxygen support.",
        items: [
            { name: "Hospital Bed & Wheelchair", href: "/service/medical-equipment-at-home" },
            { name: "Oxygen & Respiratory Support", href: "/service/medical-equipment-at-home" },
            { name: "Monitoring Equipment", href: "/service/medical-equipment-at-home" },
        ],
    },
]

const MARQUEE = ["Elderly Care Attendant", "Nursing Care", "Doctor at Home", "Physiotherapy", "ICU Setup at Home", "ECG at Home", "X-Ray at Home", "Health Checkups", "Medical Equipment", "24-Hour Care"]

const STEPS = [
    { icon: "fa-comments", title: "Talk to us from anywhere", text: "WhatsApp us or request a callback at a time that suits your time zone." },
    { icon: "fa-house-medical", title: "Assessment at home", text: "Our doctor and nursing team assess your parents' health and needs at home." },
    { icon: "fa-clipboard-list", title: "A personalised care plan", text: "A plan built around their condition, routine and your preferences." },
    { icon: "fa-heart", title: "Care begins, you stay updated", text: "Care starts at home and you get regular updates and one point of contact." },
]

// Plans - price nahi diya hai, "Get a quote" par enquiry aayegi
const PLANS = [
    { name: "Health Watch", icon: "fa-heart-pulse", tag: "For parents who are mostly independent", points: ["Preventive health checkup at home", "ECG and tests at home as advised", "Doctor consultation at home", "Reports shared with you"] },
    { name: "Daily Care", icon: "fa-hand-holding-heart", tag: "For parents who need help every day", featured: true, points: ["12-hour or 24-hour trained attendant", "Help with hygiene, meals and mobility", "Medication reminders", "Regular updates to the family"] },
    { name: "Recovery Care", icon: "fa-person-walking", tag: "After surgery, illness or hospital stay", points: ["Skilled nursing care at home", "Physiotherapy at home", "Medical equipment at home", "Care plan reviewed by the doctor"] },
    { name: "Advanced Care", icon: "fa-bed-pulse", tag: "For critical or long-term medical needs", points: ["ICU setup at home", "Long-term nursing care", "Supervision from our medical command centre", "Engagement with the treating doctor"] },
]

// "Why CareTAB" - yeh points nursing care page se liye hain
const TRUST = [
    { icon: "fa-user-shield", title: "Background-verified staff", text: "Every nurse and caregiver goes through background verification." },
    { icon: "fa-user-doctor", title: "Doctor-led care", text: "Supervised round the clock by our medical command centre, run by doctors." },
    { icon: "fa-clipboard-check", title: "Hospital-standard protocols", text: "Hospital-standard protocols and NABH standards of care at home." },
    { icon: "fa-graduation-cap", title: "Trained and assessed", text: "Rigorous training and skill assessment before they care for your parents." },
    { icon: "fa-notes-medical", title: "Customised care plans", text: "Every plan follows a detailed health assessment by our doctor and nurses." },
    { icon: "fa-stethoscope", title: "Treating doctor in the loop", text: "We keep your parents' treating doctor engaged at regular intervals." },
]

// Testimonials - wahi jo home page par hain
const TESTIMONIALS = [
    {
        text: "As ICU Incharge, I have seen many patients who need continued care after discharge. CareTAB has been a reliable partner in ensuring this transition is smooth and safe. Their trained nursing staff, timely response, and professional approach give us the confidence that our patients are in good hands once they return home.",
        name: "Dr. Ajit",
        place: "Aakash Hospital, Dwarka, New Delhi",
        img: "/assets/img/testimonial/01.jpg",
    },
    {
        text: "CareTAB.ai Team responded promptly when I needed urgent help at home. Their expert treatment restored my mobility and comfort in just few sessions. CareTAB.ai has shown how healthcare can be both professional and deeply caring.",
        name: "Avinash Chander Vadhera",
        place: "Dwarka, New Delhi",
        img: "/assets/img/testimonial/02.jpg",
    },
]

const FAQS = [
    { q: "I live abroad. How do I book care for my parents in India?", a: "Message us on WhatsApp, call us, or fill in the form on this page with your country and your parents' city. Our team will call you back at a time that suits your time zone and plan the next steps with you." },
    { q: "Which cities do you serve?", a: "We currently serve families across Delhi NCR, including Delhi and Gurgaon. If your parents live elsewhere, send us their city and we will tell you what support is possible." },
    { q: "How will I stay updated about my parents' health?", a: "You get a single point of contact at CareTAB.ai and regular updates on your parents' care, along with reports when tests are done. You can reach our team whenever you have a question." },
    { q: "What happens in a medical emergency?", a: "Our care is supervised round the clock by a medical command centre run by doctors. In an emergency, the team on the ground acts immediately and keeps you informed." },
    { q: "What is the difference between an attendant and a nurse?", a: "An attendant helps with daily activities such as bathing, feeding, mobility and companionship. A qualified nurse handles clinical tasks such as wound care, injections and medical monitoring. We help you choose what your parents need." },
    { q: "My parents do not want outside help. What can I do?", a: "This is very common. We can start small, for example with a health checkup or a doctor visit at home, so your parents get to know the team before any regular care begins." },
    { q: "Can I start with short-term care?", a: "Yes. Care can be arranged for a short period, such as after a hospital discharge or during your visit, or as an ongoing plan. Tell us what you need and we will suggest the right option." },
]

const schema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            "@id": `${PAGE_URL}/#service`,
            "name": "NRI Parent Care - Home Healthcare for Parents in India",
            "description": "Home healthcare for parents of NRIs in India: elderly care attendants, nursing care, doctor consultation, physiotherapy, tests and medical equipment at home, with regular updates to the family abroad.",
            "serviceType": "Elderly Parent Care for NRIs",
            "provider": { "@id": "https://caretab.ai/#medicalbusiness" },
            "areaServed": [{ "@type": "City", "name": "Delhi" }, { "@type": "City", "name": "Gurgaon" }],
            "url": PAGE_URL,
        },
        {
            "@type": "FAQPage",
            "@id": `${PAGE_URL}/#faq`,
            "mainEntity": FAQS.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
        },
    ],
}



/* ---------- Live clock: aapka time vs parents ka time (IST) ---------- */
function useClocks() {
    const [clocks, setClocks] = useState(null)
    useEffect(() => {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""
        const place = tz.includes("/") ? tz.split("/").pop().replace(/_/g, " ") : "Your city"
        const fmt = (zone) => new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: zone }).format(new Date())
        const tick = () => setClocks({ place, mine: fmt(undefined), india: fmt("Asia/Kolkata") })
        tick()
        const id = setInterval(tick, 15000)
        return () => clearInterval(id)
    }, [])
    return clocks
}



export default function NriParentCare() {
    const [openFaq, setOpenFaq] = useState(0)
    const [status, setStatus] = useState("idle") // idle | sending | error
    const [wordIndex, setWordIndex] = useState(0)
    const [activeService, setActiveService] = useState(0)
    const clocks = useClocks()

    // Hero ka shabd har 2.2 second me badlega
    useEffect(() => {
        const id = setInterval(() => setWordIndex((i) => (i + 1) % ROTATING_WORDS.length), 2200)
        return () => clearInterval(id)
    }, [])

    // Scroll par sections animate hokar aayenge
    useEffect(() => {
        const els = document.querySelectorAll(".nri-lp .rv")
        if (!("IntersectionObserver" in window)) {
            els.forEach((el) => el.classList.add("in"))
            return
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("in")
                    io.unobserve(e.target)
                }
            })
        }, { threshold: 0.15 })
        els.forEach((el) => io.observe(el))
        return () => io.disconnect()
    }, [])

    const submitForm = async (event) => {
        event.preventDefault()
        const f = event.target
        setStatus("sending")

        // Contact Form 7 me sirf name/email/phone/service/message fields hain,
        // isliye NRI wali details message me jod kar bhejte hain
        const message = [
            `Country of residence: ${f.country.value}`,
            `Parents' city: ${f.city.value}`,
            `Best time to call: ${f.calltime.value}`,
            f.message.value ? `Message: ${f.message.value}` : "",
        ].filter(Boolean).join("\n")

        const body = new URLSearchParams({
            "your-name": f.name.value,
            "your-email": f.email.value,
            "phone": `${f.code.value} ${f.phone.value}`,
            "service": `NRI Parent Care - ${f.service.value}`,
            "your-message": message,
        })

        try {
            const res = await fetch("https://admin.caretab.ai/wp-json/contact-form-7/v1/contact-forms/6/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded;" },
                body,
            })
            const data = await res.json()
            if (data.status === "mail_sent") {
                f.reset()
                window.location.href = "/thankyou"
            } else {
                setStatus("error")
            }
        } catch (e) {
            setStatus("error")
        }
    }

    const svc = SERVICE_GROUPS[activeService]

    return (
        <div className="nri-lp">
            <Head>
                <title>NRI Parent Care in India | Home Healthcare for Your Parents | CareTAB.ai</title>
                <meta name="description" content="Living abroad? CareTAB.ai takes care of your parents in India: elderly care attendants, nursing, doctor visits, physiotherapy, tests and equipment at home, with regular updates to you. Delhi & Gurgaon." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="canonical" href={PAGE_URL} />
                <meta property="og:title" content="NRI Parent Care in India | CareTAB.ai" />
                <meta property="og:description" content="Home healthcare for your parents in India while you live abroad, with regular updates to the family." />
                <meta property="og:image" content="https://caretab.ai/assets/img/nursingcare/Heal-Better-at-Home-with.jpg" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            </Head>

            {/* ================= TOP BAR (fixed) ================= */}
            <header className="lp-top">
                <div className="container lp-top-inner">
                    <a href="/" className="lp-logo"><img src="/assets/img/logo/logo.png" alt="CareTAB.ai" /></a>
                    <nav className="lp-nav">
                        <a href="#services">Services</a>
                        <a href="#how-it-works">How it works</a>
                        <a href="#plans">Care plans</a>
                        <a href="#faq">FAQs</a>
                    </nav>
                    <div className="lp-top-cta">
                        <a href={PHONE_LINK} className="lp-phone"><i className="fas fa-phone-volume"></i> {PHONE}</a>
                        <a href="#enquire" className="lp-btn lp-btn-red lp-btn-sm">Get a callback</a>
                    </div>
                </div>
            </header>

            {/* ================= HERO ================= */}
            <section className="lp-hero">
                <div className="lp-blob lp-blob-1"></div>
                <div className="lp-blob lp-blob-2"></div>
                <div className="lp-blob lp-blob-3"></div>
                <div className="lp-grid-bg"></div>

                <div className="container position-relative">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <span className="lp-pill"><span className="lp-live-dot"></span> Care for parents in India, from anywhere in the world</span>
                            <h1>
                                Miles away from<br />
                                <span className="lp-rotate" key={wordIndex}><span className="lp-rotate-text">{ROTATING_WORDS[wordIndex]}?</span></span><br />
                                We're right there.
                            </h1>
                            <p className="lp-lead">
                                Doctor-led home healthcare for your parents in India. Attendants, nurses, doctors and physiotherapists at their doorstep, and regular updates to you, wherever you live.
                            </p>
                            <div className="lp-hero-btns">
                                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn-wa lp-btn-lg"><i className="fab fa-whatsapp"></i> Chat on WhatsApp</a>
                                <a href="#enquire" className="lp-btn lp-btn-glass lp-btn-lg">Request a callback <i className="fas fa-arrow-right"></i></a>
                            </div>

                            {/* Live clocks */}
                            <div className="lp-clocks">
                                <div className="lp-clock">
                                    <span className="lp-clock-label"><i className="fas fa-location-dot"></i> You · {clocks ? clocks.place : "Abroad"}</span>
                                    <strong>{clocks ? clocks.mine : "--:--"}</strong>
                                </div>
                                <div className="lp-clock-line">
                                    <i className="fas fa-plane"></i>
                                </div>
                                <div className="lp-clock">
                                    <span className="lp-clock-label"><i className="fas fa-heart"></i> Your parents · India</span>
                                    <strong>{clocks ? clocks.india : "--:--"}</strong>
                                </div>
                            </div>
                            <p className="lp-clock-note">Whatever the time difference, our team is on the ground with them.</p>
                        </div>

                        <div className="col-lg-6">
                            <div className="lp-hero-visual">
                                <div className="lp-ring"></div>
                                <div className="lp-hero-img">
                                    <img src="/assets/img/nursingcare/Heal-Better-at-Home-with.jpg" alt="CareTAB.ai caregiver with an elderly patient at home" />
                                </div>
                                <div className="lp-float lp-float-1">
                                    <span className="lp-float-icon green"><i className="fas fa-check"></i></span>
                                    <div><strong>Nurse visit completed</strong><small>Update sent to the family</small></div>
                                </div>
                                <div className="lp-float lp-float-2">
                                    <span className="lp-float-icon blue"><i className="fas fa-file-medical"></i></span>
                                    <div><strong>Health report shared</strong><small>Straight to your phone</small></div>
                                </div>
                                <div className="lp-float lp-float-3">
                                    <span className="lp-float-icon red"><i className="fas fa-user-doctor"></i></span>
                                    <div><strong>Doctor-supervised</strong><small>24/7 command centre</small></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lp-scroll-hint"><span></span></div>
            </section>

            {/* ================= MARQUEE ================= */}
            <div className="lp-marquee" aria-hidden="true">
                <div className="lp-marquee-track">
                    {[...MARQUEE, ...MARQUEE].map((m, i) => (
                        <span key={i}>{m} <i className="fas fa-heart"></i></span>
                    ))}
                </div>
            </div>

            {/* ================= MAP: Wherever you are ================= */}
            <section className="lp-section lp-map-section">
                <div className="container">
                    <div className="lp-head rv">
                        <span className="lp-eyebrow">Wherever you are</span>
                        <h2>Toronto, London or Dubai. <span>One tap connects you to them.</span></h2>
                        <p>You build your life abroad. We make sure the distance never comes between you and your parents' care.</p>
                    </div>
                    <div className="lp-map rv">
                        <svg viewBox="50 40 930 340" role="img" aria-label="Lines connecting cities around the world to Delhi">
                            <defs>
                                <pattern id="lpDots" width="14" height="14" patternUnits="userSpaceOnUse">
                                    <circle cx="2" cy="2" r="1.4" fill="#c9d6e6" />
                                </pattern>
                                <linearGradient id="lpArc" x1="0" x2="1">
                                    <stop offset="0%" stopColor="#008dd2" />
                                    <stop offset="100%" stopColor="#e31e24" />
                                </linearGradient>
                                <radialGradient id="lpGlow">
                                    <stop offset="0%" stopColor="#e31e24" stopOpacity=".45" />
                                    <stop offset="100%" stopColor="#e31e24" stopOpacity="0" />
                                </radialGradient>
                            </defs>
                            <rect x="50" y="40" width="930" height="340" fill="url(#lpDots)" rx="24" />
                            {CITIES.map((c, i) => (
                                <g key={c.name}>
                                    <path d={arcPath(c)} className="lp-arc" stroke="url(#lpArc)" style={{ animationDelay: `${i * 0.35}s` }} />
                                    <circle r="4" fill="#e31e24">
                                        <animateMotion dur={`${2.6 + i * 0.3}s`} repeatCount="indefinite" path={arcPath(c)} />
                                    </circle>
                                    <circle cx={c.x} cy={c.y} r="6" className="lp-city-dot" />
                                    <text x={c.x} y={c.y + 22} className="lp-city-name">{c.name}</text>
                                </g>
                            ))}
                            <circle cx={DELHI.x} cy={DELHI.y} r="46" fill="url(#lpGlow)" className="lp-delhi-glow" />
                            <circle cx={DELHI.x} cy={DELHI.y} r="10" fill="#e31e24" stroke="#fff" strokeWidth="4" />
                            <g transform={`translate(${DELHI.x + 16}, ${DELHI.y - 34})`}>
                                <rect width="128" height="34" rx="17" fill="#0d2444" />
                                <text x="64" y="22" textAnchor="middle" className="lp-delhi-name">Your parents</text>
                            </g>
                        </svg>
                    </div>
                    <div className="lp-mini-stats rv">
                        <div><i className="fas fa-user-doctor"></i><strong>Doctor-led</strong><span>Medical command centre</span></div>
                        <div><i className="fas fa-user-shield"></i><strong>Verified</strong><span>Background-checked staff</span></div>
                        <div><i className="fas fa-award"></i><strong>NABH standard</strong><span>Care at home</span></div>
                        <div><i className="fas fa-location-dot"></i><strong>Delhi NCR</strong><span>Delhi & Gurgaon</span></div>
                    </div>
                </div>
            </section>

            {/* ================= SITUATIONS (bento) ================= */}
            <section className="lp-section lp-soft">
                <div className="container">
                    <div className="lp-head rv">
                        <span className="lp-eyebrow">When you can't be there</span>
                        <h2>Every NRI knows these moments. <span>We're the team on the ground.</span></h2>
                    </div>
                    <div className="lp-bento">
                        <div className="lp-bento-hero rv">
                            <img src="/assets/img/icu-setup-at-home/Home Health Care Attendant.jpg" alt="A CareTAB.ai caregiver talking with an elderly woman at home" />
                            <div className="lp-bento-hero-text">
                                <span className="lp-tag">The phone call every NRI dreads</span>
                                <h3>"Beta, Papa fell this morning..."</h3>
                                <p>With CareTAB.ai, that call comes with a plan: a trained team at home and someone keeping you informed.</p>
                            </div>
                        </div>
                        {SITUATIONS.map((s, i) => (
                            <div key={s.title} className="lp-sit rv" style={{ transitionDelay: `${i * 70}ms` }}>
                                <div className="lp-sit-icon"><i className={`fas ${s.icon}`}></i></div>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= SERVICES (tabs) ================= */}
            <section className="lp-section" id="services">
                <div className="container">
                    <div className="lp-head rv">
                        <span className="lp-eyebrow">Our services</span>
                        <h2>Everything your parents need, <span>under one roof</span></h2>
                        <p>From an attendant for daily routines to an ICU setup at home, one team coordinates it all.</p>
                    </div>
                    <div className="lp-svc rv">
                        <div className="lp-svc-tabs" role="tablist">
                            {SERVICE_GROUPS.map((g, i) => (
                                <button key={g.title} type="button" role="tab" aria-selected={activeService === i}
                                    className={activeService === i ? "active" : ""} onClick={() => setActiveService(i)}>
                                    <span className="lp-svc-tab-icon"><i className={`fas ${g.icon}`}></i></span>
                                    <span className="lp-svc-tab-text">
                                        <strong>{g.title}</strong>
                                        <small>{g.items.length} services</small>
                                    </span>
                                    <i className="fas fa-chevron-right lp-svc-arrow"></i>
                                </button>
                            ))}
                        </div>
                        <div className="lp-svc-panel" key={activeService}>
                            <div className="lp-svc-img">
                                <img src={svc.image} alt={svc.title} />
                                <span className="lp-svc-badge"><i className={`fas ${svc.icon}`}></i> {svc.title}</span>
                            </div>
                            <div className="lp-svc-body">
                                <p>{svc.text}</p>
                                <div className="lp-svc-links">
                                    {svc.items.map((it) => (
                                        <a key={it.name} href={it.href} target="_blank" rel="noopener noreferrer">
                                            <i className="fas fa-circle-check"></i> {it.name} <i className="fas fa-arrow-up-right-from-square lp-ext"></i>
                                        </a>
                                    ))}
                                </div>
                                <a href="#enquire" className="lp-btn lp-btn-red">Enquire for my parents <i className="fas fa-arrow-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= HOW IT WORKS ================= */}
            <section className="lp-section lp-soft" id="how-it-works">
                <div className="container">
                    <div className="lp-head rv">
                        <span className="lp-eyebrow">How it works</span>
                        <h2>Care that starts with <span>one conversation</span></h2>
                    </div>
                    <div className="lp-steps rv">
                        <div className="lp-steps-line"><span></span></div>
                        {STEPS.map((s, i) => (
                            <div key={s.title} className="lp-step" style={{ transitionDelay: `${i * 150}ms` }}>
                                <div className="lp-step-num">
                                    <i className={`fas ${s.icon}`}></i>
                                    <span>{i + 1}</span>
                                </div>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= STAY CONNECTED (phone mockup) ================= */}
            <section className="lp-section lp-dark">
                <div className="lp-blob lp-blob-4"></div>
                <div className="container position-relative">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6 order-2 order-lg-1">
                            <span className="lp-eyebrow lp-eyebrow-light">Close, even from miles away</span>
                            <h2>Know how your parents are doing, <span>without waiting for them to tell you.</span></h2>
                            <p className="lp-dark-lead">The hardest part of living abroad is not knowing. So we keep you in the loop.</p>
                            <div className="lp-connect">
                                <div className="rv"><i className="fas fa-headset"></i><div><strong>One point of contact</strong><span>A single team that knows your parents and answers your questions.</span></div></div>
                                <div className="rv"><i className="fas fa-file-medical"></i><div><strong>Reports shared with you</strong><span>Test results and care updates sent to you, not just to your parents.</span></div></div>
                                <div className="rv"><i className="fas fa-user-nurse"></i><div><strong>Daily virtual rounds</strong><span>By the nurse, guided by our medical officer, for patients under nursing care.</span></div></div>
                                <div className="rv"><i className="fas fa-stethoscope"></i><div><strong>Doctor in the loop</strong><span>We keep the treating doctor engaged and updated at regular intervals.</span></div></div>
                            </div>
                        </div>
                        <div className="col-lg-6 order-1 order-lg-2">
                            <div className="lp-phone-wrap rv">
                                <div className="lp-phone-mock">
                                    <div className="lp-phone-notch"></div>
                                    <div className="lp-chat-head">
                                        <span className="lp-chat-avatar"><i className="fas fa-heart-pulse"></i></span>
                                        <div><strong>CareTAB.ai Care Team</strong><small>online</small></div>
                                    </div>
                                    <div className="lp-chat">
                                        <div className="lp-bubble in" style={{ animationDelay: ".3s" }}>Good morning! Nurse visit for Papa done at 9:30 AM. <span>9:41 AM</span></div>
                                        <div className="lp-bubble in" style={{ animationDelay: "1.1s" }}>
                                            BP and sugar checked. Report attached.
                                            <div className="lp-file"><i className="fas fa-file-pdf"></i> Health_Report.pdf</div>
                                            <span>9:42 AM</span>
                                        </div>
                                        <div className="lp-bubble out" style={{ animationDelay: "1.9s" }}>Thank you so much! How is he feeling today? <span>9:50 AM</span></div>
                                        <div className="lp-bubble in" style={{ animationDelay: "2.7s" }}>In good spirits 😊 He finished his walk with the attendant. <span>9:52 AM</span></div>
                                        <div className="lp-typing" style={{ animationDelay: "3.4s" }}><span></span><span></span><span></span></div>
                                    </div>
                                </div>
                                <p className="lp-phone-caption">Sample of the kind of updates families receive</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= PLANS ================= */}
            <section className="lp-section" id="plans">
                <div className="container">
                    <div className="lp-head rv">
                        <span className="lp-eyebrow">Care plans</span>
                        <h2>Pick a plan. <span>We'll shape it around your parents.</span></h2>
                        <p>Every plan is customised after a health assessment. Ask us for a quote for your family.</p>
                    </div>
                    <div className="row g-4">
                        {PLANS.map((p, i) => (
                            <div key={p.name} className="col-md-6 col-lg-3 rv" style={{ transitionDelay: `${i * 100}ms` }}>
                                <div className={`lp-plan${p.featured ? " lp-plan-featured" : ""}`}>
                                    {p.featured && <span className="lp-badge"><i className="fas fa-star"></i> Most requested</span>}
                                    <div className="lp-plan-icon"><i className={`fas ${p.icon}`}></i></div>
                                    <h3>{p.name}</h3>
                                    <p className="lp-plan-tag">{p.tag}</p>
                                    <ul>
                                        {p.points.map((pt) => (
                                            <li key={pt}><i className="fas fa-check"></i> {pt}</li>
                                        ))}
                                    </ul>
                                    <a href="#enquire" className={`lp-btn w-100 ${p.featured ? "lp-btn-white" : "lp-btn-outline"}`}>Get a quote</a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= WHY CARETAB ================= */}
            <section className="lp-section lp-soft">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-4 rv">
                            <span className="lp-eyebrow">Why CareTAB.ai</span>
                            <h2 className="lp-side-title">The people caring for your parents <span>are people you can trust.</span></h2>
                            <p>Hospital-quality care, delivered at home by a team that treats your parents like family.</p>
                            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn-wa mt-3"><i className="fab fa-whatsapp"></i> Talk to our team</a>
                        </div>
                        <div className="col-lg-8">
                            <div className="lp-trust-grid">
                                {TRUST.map((t, i) => (
                                    <div key={t.title} className="lp-trust rv" style={{ transitionDelay: `${i * 80}ms` }}>
                                        <div className="lp-trust-icon"><i className={`fas ${t.icon}`}></i></div>
                                        <h3>{t.title}</h3>
                                        <p>{t.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= TESTIMONIALS ================= */}
            <section className="lp-section">
                <div className="container">
                    <div className="lp-head rv">
                        <span className="lp-eyebrow">Testimonials</span>
                        <h2>What people say <span>about our care</span></h2>
                    </div>
                    <div className="row g-4">
                        {TESTIMONIALS.map((t, i) => (
                            <div key={t.name} className="col-lg-6 rv" style={{ transitionDelay: `${i * 120}ms` }}>
                                <div className="lp-quote">
                                    <i className="fas fa-quote-right lp-quote-mark"></i>
                                    <div className="lp-stars">{[1, 2, 3, 4, 5].map((n) => <i key={n} className="fas fa-star"></i>)}</div>
                                    <p>{t.text}</p>
                                    <div className="lp-person">
                                        <img src={t.img} alt={t.name} />
                                        <div><strong>{t.name}</strong><span>{t.place}</span></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= ENQUIRY FORM ================= */}
            <section className="lp-section lp-enquire" id="enquire">
                <div className="container">
                    <div className="lp-enquire-box rv">
                        <div className="lp-enquire-left">
                            <span className="lp-eyebrow lp-eyebrow-light">Free callback</span>
                            <h2>Let's plan care for your parents, <span>together.</span></h2>
                            <p>Share a few details. Our care team will call you at a time that works in your time zone.</p>
                            <ul>
                                <li><i className="fas fa-clock"></i> A callback at your preferred time</li>
                                <li><i className="fas fa-house-medical"></i> Assessment at your parents' home</li>
                                <li><i className="fas fa-clipboard-list"></i> A care plan made for them</li>
                            </ul>
                            <div className="lp-enquire-contact">
                                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"></i> WhatsApp us</a>
                                <a href={PHONE_LINK}><i className="fas fa-phone-volume"></i> {PHONE}</a>
                            </div>
                        </div>
                        <div className="lp-enquire-right">
                            <form onSubmit={submitForm}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label>Your name</label>
                                        <input name="name" className="form-control" placeholder="Full name" required />
                                    </div>
                                    <div className="col-md-6">
                                        <label>Your email</label>
                                        <input name="email" type="email" className="form-control" placeholder="you@example.com" required />
                                    </div>
                                    <div className="col-12">
                                        <label>Phone / WhatsApp</label>
                                        <div className="lp-phone-field">
                                            <select name="code" className="form-select" defaultValue="+1">
                                                <option value="+1">+1 US/CA</option>
                                                <option value="+44">+44 UK</option>
                                                <option value="+971">+971 UAE</option>
                                                <option value="+61">+61 AU</option>
                                                <option value="+65">+65 SG</option>
                                                <option value="+49">+49 DE</option>
                                                <option value="+966">+966 SA</option>
                                                <option value="+974">+974 QA</option>
                                                <option value="+64">+64 NZ</option>
                                                <option value="+91">+91 IN</option>
                                                <option value="Other">Other</option>
                                            </select>
                                            <input name="phone" type="tel" className="form-control" placeholder="Phone number" pattern="[0-9 ]{6,15}" required />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label>You live in</label>
                                        <select name="country" className="form-select" defaultValue="" required>
                                            <option value="" disabled>Select country</option>
                                            <option>USA</option>
                                            <option>Canada</option>
                                            <option>UK</option>
                                            <option>UAE</option>
                                            <option>Australia</option>
                                            <option>Singapore</option>
                                            <option>Germany</option>
                                            <option>Saudi Arabia</option>
                                            <option>Qatar</option>
                                            <option>New Zealand</option>
                                            <option>India (another city)</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label>Your parents live in</label>
                                        <select name="city" className="form-select" defaultValue="" required>
                                            <option value="" disabled>Select city</option>
                                            <option>Delhi</option>
                                            <option>Gurgaon</option>
                                            <option>Other city</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label>Care needed</label>
                                        <select name="service" className="form-select" defaultValue="Not sure yet">
                                            <option>Not sure yet</option>
                                            <option>Elderly care attendant</option>
                                            <option>Nursing care</option>
                                            <option>Doctor consultation</option>
                                            <option>Physiotherapy</option>
                                            <option>Tests at home</option>
                                            <option>ICU setup at home</option>
                                            <option>Medical equipment</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label>Best time to call you</label>
                                        <select name="calltime" className="form-select" defaultValue="Any time">
                                            <option>Any time</option>
                                            <option>Morning (my time)</option>
                                            <option>Afternoon (my time)</option>
                                            <option>Evening (my time)</option>
                                            <option>Weekend</option>
                                        </select>
                                    </div>
                                    <div className="col-12">
                                        <label>Tell us about your parents <small>(optional)</small></label>
                                        <textarea name="message" rows="3" className="form-control" placeholder="Age, health condition, what kind of help they need..."></textarea>
                                    </div>
                                    <div className="col-12">
                                        {status === "error" && <p className="lp-form-error">Something went wrong. Please try again or message us on WhatsApp.</p>}
                                        <button type="submit" className="lp-btn lp-btn-red lp-btn-lg w-100" disabled={status === "sending"}>
                                            {status === "sending" ? "Sending..." : <>Get my free callback <i className="fas fa-arrow-right"></i></>}
                                        </button>
                                        <p className="lp-form-note"><i className="fas fa-lock"></i> We only use your details to contact you about care.</p>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= FAQ ================= */}
            <section className="lp-section lp-soft" id="faq">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-4 rv">
                            <span className="lp-eyebrow">FAQs</span>
                            <h2 className="lp-side-title">Questions NRI families <span>ask us</span></h2>
                            <p>Can't find your answer? Talk to our team, we're happy to help.</p>
                            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn-wa mt-2"><i className="fab fa-whatsapp"></i> Ask on WhatsApp</a>
                        </div>
                        <div className="col-lg-8 rv">
                            {FAQS.map((f, i) => (
                                <div key={f.q} className={`lp-faq${openFaq === i ? " open" : ""}`}>
                                    <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                                        <span className="lp-faq-num">{String(i + 1).padStart(2, "0")}</span>
                                        <span className="lp-faq-q">{f.q}</span>
                                        <i className="fas fa-plus"></i>
                                    </button>
                                    <div className="lp-faq-body"><p>{f.a}</p></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= FINAL CTA ================= */}
            <section className="lp-cta">
                <div className="container">
                    <div className="lp-cta-box rv">
                        <i className="fas fa-heart lp-cta-heart h1"></i>
                        <i className="fas fa-heart lp-cta-heart h2"></i>
                        <i className="fas fa-heart lp-cta-heart h3"></i>
                        <h2>They held your hand when you were little.<br />Let us hold theirs while you're away.</h2>
                        <p>Talk to our team today and plan the right care for your parents in India.</p>
                        <div className="lp-cta-btns">
                            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn-wa lp-btn-lg"><i className="fab fa-whatsapp"></i> WhatsApp us</a>
                            <a href={PHONE_LINK} className="lp-btn lp-btn-white lp-btn-lg"><i className="fas fa-phone-volume"></i> {PHONE}</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= FOOTER ================= */}
            <footer className="lp-footer">
                <div className="container lp-footer-inner">
                    <img src="/assets/img/logo/logo.png" alt="CareTAB.ai" />
                    <p>Plot No. 1, Basement Karuna Kunj, Sector-3, Dwarka, New Delhi 110078</p>
                    <p>
                        <a href="mailto:connect@caretab.ai">connect@caretab.ai</a> &nbsp;|&nbsp; <a href={PHONE_LINK}>{PHONE}</a> &nbsp;|&nbsp; <a href="/">Visit caretab.ai</a>
                    </p>
                    <p className="lp-copy">© {new Date().getFullYear()} CareTAB.ai. All rights reserved.</p>
                </div>
            </footer>

            {/* Desktop: floating WhatsApp (left side, kyunki right me Tawk chat hai) */}
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="lp-wa-float" aria-label="Chat on WhatsApp">
                <i className="fab fa-whatsapp"></i>
            </a>

            {/* Mobile par neeche sticky Call / WhatsApp bar */}
            <div className="lp-mobile-bar">
                <a href={PHONE_LINK}><i className="fas fa-phone-volume"></i> Call</a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="wa"><i className="fab fa-whatsapp"></i> WhatsApp</a>
            </div>

            <style jsx global>{`
                .nri-lp {
                    --red: #e31e24;
                    --red-dark: #b8121a;
                    --blue: #008dd2;
                    --navy: #0b1f3a;
                    --navy-2: #14335e;
                    --ink: #1d2a3a;
                    --muted: #5d6b7c;
                    --soft: #f4f7fb;
                    --line: #e3eaf2;
                    --wa: #25d366;
                    --grad: linear-gradient(120deg, #e31e24 0%, #ff5a5f 50%, #ff8a3d 100%);
                    color: var(--ink);
                    background: #fff;
                    overflow-x: clip;
                    padding-top: 71px; /* fixed header ki height jitni jagah */
                }
                html { scroll-behavior: smooth; }
                .nri-lp h1, .nri-lp h2, .nri-lp h3 { color: var(--navy); font-weight: 800; letter-spacing: -.01em; }
                .nri-lp h2 span { background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
                .nri-lp p { color: var(--muted); }
                .nri-lp section[id] { scroll-margin-top: 80px; }
                .nri-lp img { max-width: 100%; }

                /* ---------- Reveal on scroll ---------- */
                .nri-lp .rv { opacity: 0; transform: translateY(40px); transition: opacity .8s ease, transform .8s cubic-bezier(.2,.7,.2,1); }
                .nri-lp .rv.in { opacity: 1; transform: none; }

                /* ---------- Buttons ---------- */
                .nri-lp .lp-btn {
                    display: inline-flex; align-items: center; justify-content: center; gap: 10px;
                    padding: 13px 24px; border-radius: 50px; font-weight: 700; font-size: 15px;
                    border: 2px solid transparent; transition: all .3s ease; text-decoration: none; cursor: pointer;
                    position: relative; overflow: hidden;
                }
                .nri-lp .lp-btn::after {
                    content: ""; position: absolute; top: 0; left: -120%; width: 60%; height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent);
                    transform: skewX(-20deg); transition: left .6s ease;
                }
                .nri-lp .lp-btn:hover::after { left: 140%; }
                .nri-lp .lp-btn-sm { padding: 9px 18px; font-size: 14px; }
                .nri-lp .lp-btn-lg { padding: 16px 30px; font-size: 16px; }
                .nri-lp .lp-btn-red { background: var(--grad); color: #fff; box-shadow: 0 10px 25px rgba(227,30,36,.35); }
                .nri-lp .lp-btn-red:hover { color: #fff; transform: translateY(-3px); box-shadow: 0 16px 35px rgba(227,30,36,.45); }
                .nri-lp .lp-btn-red:disabled { opacity: .7; transform: none; }
                .nri-lp .lp-btn-wa { background: var(--wa); color: #fff; box-shadow: 0 10px 25px rgba(37,211,102,.35); }
                .nri-lp .lp-btn-wa:hover { color: #fff; transform: translateY(-3px); }
                .nri-lp .lp-btn-glass { background: rgba(255,255,255,.1); color: #fff; border-color: rgba(255,255,255,.35); backdrop-filter: blur(6px); }
                .nri-lp .lp-btn-glass:hover { background: #fff; color: var(--navy); }
                .nri-lp .lp-btn-outline { border-color: var(--navy); color: var(--navy); background: transparent; }
                .nri-lp .lp-btn-outline:hover { background: var(--navy); color: #fff; }
                .nri-lp .lp-btn-white { background: #fff; color: var(--red); }
                .nri-lp .lp-btn-white:hover { color: var(--red-dark); transform: translateY(-3px); }
                .nri-lp .lp-btn i { font-size: 16px; }

                /* ---------- Top bar (fixed) ---------- */
                .nri-lp .lp-top {
                    position: fixed; top: 0; left: 0; right: 0; z-index: 999; background: rgba(255,255,255,.95);
                    backdrop-filter: blur(10px); border-bottom: 1px solid var(--line);
                    box-shadow: 0 4px 18px rgba(11,31,58,.08);
                }
                .nri-lp .lp-top-inner { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding-top: 12px; padding-bottom: 12px; }
                .nri-lp .lp-logo { display: flex; }
                .nri-lp .lp-logo img { height: 46px; width: auto; display: block; }
                .nri-lp .lp-nav { display: flex; gap: 30px; }
                .nri-lp .lp-nav a { color: var(--ink); font-weight: 600; text-decoration: none; position: relative; }
                .nri-lp .lp-nav a::after { content: ""; position: absolute; left: 0; bottom: -6px; height: 2px; width: 0; background: var(--red); transition: width .3s; }
                .nri-lp .lp-nav a:hover { color: var(--red); }
                .nri-lp .lp-nav a:hover::after { width: 100%; }
                .nri-lp .lp-top-cta { display: flex; align-items: center; gap: 18px; }
                .nri-lp .lp-phone { color: var(--navy); font-weight: 700; text-decoration: none; white-space: nowrap; }
                .nri-lp .lp-phone i { color: var(--red); margin-right: 4px; }

                /* ---------- Hero ---------- */
                .nri-lp .lp-hero {
                    position: relative; padding: 80px 0 110px; overflow: hidden;
                    background: radial-gradient(ellipse at top left, #1a3f73 0%, var(--navy) 55%, #071427 100%);
                }
                .nri-lp .lp-grid-bg {
                    position: absolute; inset: 0; opacity: .25;
                    background-image: linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px);
                    background-size: 48px 48px;
                    mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
                    -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
                }
                .nri-lp .lp-blob { position: absolute; border-radius: 50%; filter: blur(70px); opacity: .55; animation: lpBlob 14s ease-in-out infinite alternate; pointer-events: none; }
                .nri-lp .lp-blob-1 { width: 420px; height: 420px; background: #e31e24; top: -120px; right: 10%; }
                .nri-lp .lp-blob-2 { width: 360px; height: 360px; background: #008dd2; bottom: -140px; left: -80px; animation-delay: -5s; }
                .nri-lp .lp-blob-3 { width: 260px; height: 260px; background: #ff8a3d; bottom: 10%; right: -60px; opacity: .35; animation-delay: -9s; }
                .nri-lp .lp-blob-4 { width: 480px; height: 480px; background: #e31e24; top: -160px; left: -160px; opacity: .3; }
                @keyframes lpBlob {
                    0% { transform: translate(0,0) scale(1); }
                    50% { transform: translate(40px,-30px) scale(1.12); }
                    100% { transform: translate(-30px,30px) scale(.95); }
                }
                .nri-lp .lp-pill {
                    display: inline-flex; align-items: center; gap: 10px; color: #fff; font-size: 14px; font-weight: 600;
                    background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.2); padding: 8px 18px; border-radius: 50px;
                    backdrop-filter: blur(6px); margin-bottom: 24px;
                }
                .nri-lp .lp-live-dot { width: 9px; height: 9px; border-radius: 50%; background: #2ee87a; box-shadow: 0 0 0 0 rgba(46,232,122,.7); animation: lpPulse 1.8s infinite; }
                @keyframes lpPulse {
                    0% { box-shadow: 0 0 0 0 rgba(46,232,122,.7); }
                    70% { box-shadow: 0 0 0 12px rgba(46,232,122,0); }
                    100% { box-shadow: 0 0 0 0 rgba(46,232,122,0); }
                }
                .nri-lp .lp-hero h1 { color: #fff; font-size: clamp(40px, 5.4vw, 68px); line-height: 1.05; margin-bottom: 24px; }
                /* Animation bahar wale span par, gradient text andar wale par (dono ek saath lagane se Chrome me text gayab ho jaata hai) */
                .nri-lp .lp-rotate { display: inline-block; animation: lpWord .6s cubic-bezier(.2,.8,.2,1) both; }
                .nri-lp .lp-rotate-text {
                    color: #ff5a5f;
                    background: linear-gradient(120deg, #ff4b51 0%, #ff7a5c 55%, #ffa24d 100%);
                    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
                    padding-right: 4px;
                }
                @keyframes lpWord {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: none; }
                }
                .nri-lp .lp-lead { font-size: 18px; line-height: 1.7; max-width: 540px; color: #c7d4e8; }
                .nri-lp .lp-hero-btns { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 30px; }

                .nri-lp .lp-clocks {
                    display: inline-flex; align-items: center; gap: 18px; margin-top: 36px; padding: 16px 22px;
                    background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.15); border-radius: 20px; backdrop-filter: blur(10px);
                }
                .nri-lp .lp-clock-label { display: block; font-size: 12px; color: #9fb3cf; font-weight: 600; text-transform: uppercase; letter-spacing: .05em; }
                .nri-lp .lp-clock-label i { color: #ff8a8e; margin-right: 4px; }
                .nri-lp .lp-clock strong { display: block; color: #fff; font-size: 26px; font-weight: 800; font-variant-numeric: tabular-nums; }
                .nri-lp .lp-clock-line { position: relative; width: 90px; height: 2px; background: repeating-linear-gradient(90deg, rgba(255,255,255,.45) 0 6px, transparent 6px 12px); }
                .nri-lp .lp-clock-line i { position: absolute; top: -9px; left: 0; color: #fff; font-size: 16px; animation: lpPlane 3s ease-in-out infinite; }
                @keyframes lpPlane { 0% { left: 0; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { left: 75px; opacity: 0; } }
                .nri-lp .lp-clock-note { font-size: 13px; color: #8ea4c2; margin: 10px 0 0; }

                .nri-lp .lp-hero-visual { position: relative; max-width: 560px; margin: 0 auto; padding: 30px; }
                .nri-lp .lp-ring { position: absolute; inset: 0; border: 2px dashed rgba(255,255,255,.25); border-radius: 46% 54% 44% 56% / 52% 44% 56% 48%; animation: lpSpin 30s linear infinite; }
                @keyframes lpSpin { to { transform: rotate(360deg); } }
                .nri-lp .lp-hero-img {
                    position: relative; border-radius: 40% 60% 55% 45% / 45% 40% 60% 55%; overflow: hidden; aspect-ratio: 1 / 1;
                    box-shadow: 0 40px 80px rgba(0,0,0,.45); animation: lpMorph 12s ease-in-out infinite;
                    border: 6px solid rgba(255,255,255,.12);
                }
                .nri-lp .lp-hero-img img { width: 100%; height: 100%; object-fit: cover; object-position: 45% center; display: block; }
                @keyframes lpMorph {
                    0%, 100% { border-radius: 40% 60% 55% 45% / 45% 40% 60% 55%; }
                    50% { border-radius: 58% 42% 45% 55% / 55% 58% 42% 45%; }
                }
                .nri-lp .lp-float {
                    position: absolute; display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 16px;
                    background: rgba(255,255,255,.96); box-shadow: 0 18px 40px rgba(0,0,0,.25); animation: lpFloat 5s ease-in-out infinite; z-index: 2;
                }
                .nri-lp .lp-float strong { display: block; font-size: 14px; color: var(--navy); }
                .nri-lp .lp-float small { display: block; font-size: 12px; color: var(--muted); }
                .nri-lp .lp-float-1 { top: 8%; left: -6%; }
                .nri-lp .lp-float-2 { bottom: 16%; right: -8%; animation-delay: -1.7s; }
                .nri-lp .lp-float-3 { bottom: -2%; left: 4%; animation-delay: -3.2s; }
                @keyframes lpFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
                .nri-lp .lp-float-icon { width: 40px; height: 40px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; color: #fff; font-size: 16px; flex-shrink: 0; }
                .nri-lp .lp-float-icon.green { background: #16a34a; }
                .nri-lp .lp-float-icon.blue { background: var(--blue); }
                .nri-lp .lp-float-icon.red { background: var(--red); }

                .nri-lp .lp-scroll-hint { position: absolute; left: 50%; bottom: 26px; transform: translateX(-50%); width: 26px; height: 42px; border: 2px solid rgba(255,255,255,.4); border-radius: 20px; }
                .nri-lp .lp-scroll-hint span { position: absolute; left: 50%; top: 8px; width: 4px; height: 8px; margin-left: -2px; border-radius: 2px; background: #fff; animation: lpScroll 1.8s infinite; }
                @keyframes lpScroll { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(14px); } }

                /* ---------- Marquee ---------- */
                .nri-lp .lp-marquee { background: var(--grad); overflow: hidden; padding: 16px 0; transform: rotate(-1.2deg); margin: -18px -20px 0; position: relative; z-index: 3; box-shadow: 0 14px 30px rgba(227,30,36,.25); }
                .nri-lp .lp-marquee-track { display: flex; width: max-content; animation: lpMarquee 32s linear infinite; }
                .nri-lp .lp-marquee span { color: #fff; font-weight: 800; font-size: 18px; text-transform: uppercase; letter-spacing: .04em; padding: 0 26px; white-space: nowrap; display: inline-flex; align-items: center; gap: 26px; }
                .nri-lp .lp-marquee span i { font-size: 13px; opacity: .8; }
                @keyframes lpMarquee { to { transform: translateX(-50%); } }

                /* ---------- Sections ---------- */
                .nri-lp .lp-section { padding: 100px 0; position: relative; }
                .nri-lp .lp-soft { background: var(--soft); }
                .nri-lp .lp-head { text-align: center; max-width: 760px; margin: 0 auto 56px; }
                .nri-lp .lp-head h2, .nri-lp .lp-side-title, .nri-lp .lp-dark h2, .nri-lp .lp-enquire h2 { font-size: clamp(30px, 3.4vw, 46px); line-height: 1.15; margin-bottom: 16px; }
                .nri-lp .lp-head p { font-size: 18px; }
                .nri-lp .lp-eyebrow {
                    display: inline-block; font-size: 13px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--red);
                    margin-bottom: 14px; padding-left: 34px; position: relative;
                }
                .nri-lp .lp-eyebrow::before { content: ""; position: absolute; left: 0; top: 50%; width: 24px; height: 2px; background: var(--red); }
                .nri-lp .lp-eyebrow-light { color: #ff9a9d; }
                .nri-lp .lp-eyebrow-light::before { background: #ff9a9d; }

                /* ---------- Map ---------- */
                .nri-lp .lp-map-section { padding-top: 110px; }
                .nri-lp .lp-map { background: #fff; border: 1px solid var(--line); border-radius: 28px; padding: 18px; box-shadow: 0 30px 70px rgba(11,31,58,.08); }
                .nri-lp .lp-map svg { width: 100%; height: auto; display: block; }
                .nri-lp .lp-arc { fill: none; stroke-width: 2.5; stroke-dasharray: 8 8; animation: lpDash 1.2s linear infinite; opacity: .85; }
                @keyframes lpDash { to { stroke-dashoffset: -32; } }
                .nri-lp .lp-city-dot { fill: #fff; stroke: var(--blue); stroke-width: 3; }
                .nri-lp .lp-city-name { font-size: 15px; font-weight: 700; fill: var(--navy); text-anchor: middle; }
                .nri-lp .lp-delhi-name { font-size: 15px; font-weight: 800; fill: #fff; }
                .nri-lp .lp-delhi-glow { animation: lpGlow 2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
                @keyframes lpGlow { 0%, 100% { transform: scale(.7); opacity: .6; } 50% { transform: scale(1.2); opacity: 1; } }
                .nri-lp .lp-mini-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-top: 28px; }
                .nri-lp .lp-mini-stats div { background: #fff; border: 1px solid var(--line); border-radius: 18px; padding: 20px; text-align: center; transition: transform .3s, box-shadow .3s; }
                .nri-lp .lp-mini-stats div:hover { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(11,31,58,.1); }
                .nri-lp .lp-mini-stats i { font-size: 26px; background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
                .nri-lp .lp-mini-stats strong { display: block; font-size: 19px; color: var(--navy); margin-top: 8px; }
                .nri-lp .lp-mini-stats span { font-size: 14px; color: var(--muted); }

                /* ---------- Bento situations ---------- */
                .nri-lp .lp-bento { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
                .nri-lp .lp-bento-hero { grid-column: span 2; grid-row: span 3; position: relative; border-radius: 26px; overflow: hidden; min-height: 420px; }
                .nri-lp .lp-bento-hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 1s ease; }
                .nri-lp .lp-bento-hero:hover img { transform: scale(1.06); }
                .nri-lp .lp-bento-hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(11,31,58,0) 25%, rgba(11,31,58,.92) 100%); }
                .nri-lp .lp-bento-hero-text { position: absolute; left: 0; right: 0; bottom: 0; padding: 30px; z-index: 1; }
                .nri-lp .lp-bento-hero-text h3 { color: #fff; font-size: 28px; margin: 12px 0 8px; }
                .nri-lp .lp-bento-hero-text p { color: #d4dfee; margin: 0; }
                .nri-lp .lp-tag { display: inline-block; background: var(--red); color: #fff; font-size: 12px; font-weight: 700; padding: 6px 12px; border-radius: 50px; }
                .nri-lp .lp-sit {
                    background: #fff; border-radius: 22px; padding: 26px 22px; border: 1px solid var(--line); position: relative; overflow: hidden;
                    transition: opacity .8s ease, transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .4s;
                }
                .nri-lp .lp-sit::before { content: ""; position: absolute; inset: 0; background: var(--grad); opacity: 0; transition: opacity .4s; }
                .nri-lp .lp-sit > * { position: relative; }
                .nri-lp .lp-sit:hover { transform: translateY(-8px); box-shadow: 0 24px 50px rgba(227,30,36,.25); }
                .nri-lp .lp-sit:hover::before { opacity: 1; }
                .nri-lp .lp-sit:hover h3, .nri-lp .lp-sit:hover p { color: #fff; }
                .nri-lp .lp-sit:hover .lp-sit-icon { background: #fff; color: var(--red); transform: rotate(-8deg) scale(1.08); }
                .nri-lp .lp-sit-icon { width: 54px; height: 54px; border-radius: 16px; background: rgba(227,30,36,.1); color: var(--red); display: inline-flex; align-items: center; justify-content: center; font-size: 22px; transition: all .4s; }
                .nri-lp .lp-sit h3 { font-size: 17px; margin: 16px 0 8px; transition: color .3s; }
                .nri-lp .lp-sit p { font-size: 14px; margin: 0; line-height: 1.6; transition: color .3s; }

                /* ---------- Services tabs ---------- */
                .nri-lp .lp-svc { display: grid; grid-template-columns: 340px 1fr; gap: 26px; align-items: stretch; }
                .nri-lp .lp-svc-tabs { display: flex; flex-direction: column; gap: 12px; }
                .nri-lp .lp-svc-tabs button {
                    display: flex; align-items: center; gap: 14px; padding: 16px 18px; border-radius: 18px; border: 1px solid var(--line);
                    background: #fff; text-align: left; transition: all .3s; cursor: pointer;
                }
                .nri-lp .lp-svc-tabs button:hover { border-color: rgba(227,30,36,.4); transform: translateX(6px); }
                .nri-lp .lp-svc-tabs button.active { background: var(--navy); border-color: var(--navy); box-shadow: 0 18px 40px rgba(11,31,58,.25); transform: translateX(10px); }
                .nri-lp .lp-svc-tab-icon { width: 48px; height: 48px; border-radius: 14px; background: rgba(227,30,36,.1); color: var(--red); display: inline-flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; transition: all .3s; }
                .nri-lp .lp-svc-tabs button.active .lp-svc-tab-icon { background: var(--grad); color: #fff; }
                .nri-lp .lp-svc-tab-text { flex: 1; }
                .nri-lp .lp-svc-tab-text strong { display: block; color: var(--navy); font-size: 16px; }
                .nri-lp .lp-svc-tab-text small { color: var(--muted); }
                .nri-lp .lp-svc-tabs button.active strong { color: #fff; }
                .nri-lp .lp-svc-tabs button.active small { color: #9fb3cf; }
                .nri-lp .lp-svc-arrow { color: #b6c2d1; transition: all .3s; }
                .nri-lp .lp-svc-tabs button.active .lp-svc-arrow { color: #fff; transform: translateX(4px); }
                .nri-lp .lp-svc-panel {
                    display: grid; grid-template-columns: 1fr 1fr; border-radius: 26px; overflow: hidden; background: #fff;
                    border: 1px solid var(--line); box-shadow: 0 30px 70px rgba(11,31,58,.1); animation: lpPanel .55s cubic-bezier(.2,.7,.2,1);
                }
                @keyframes lpPanel { from { opacity: 0; transform: translateY(20px) scale(.98); } to { opacity: 1; transform: none; } }
                .nri-lp .lp-svc-img { position: relative; min-height: 340px; }
                .nri-lp .lp-svc-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 70% center; }
                .nri-lp .lp-svc-badge { position: absolute; left: 18px; bottom: 18px; background: rgba(255,255,255,.95); color: var(--navy); font-weight: 800; padding: 10px 16px; border-radius: 50px; font-size: 14px; box-shadow: 0 10px 24px rgba(0,0,0,.15); }
                .nri-lp .lp-svc-badge i { color: var(--red); margin-right: 6px; }
                .nri-lp .lp-svc-body { padding: 34px 30px; display: flex; flex-direction: column; }
                .nri-lp .lp-svc-body > p { font-size: 16px; line-height: 1.7; }
                .nri-lp .lp-svc-links { display: flex; flex-direction: column; gap: 10px; margin: 8px 0 26px; flex: 1; }
                .nri-lp .lp-svc-links a {
                    display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: 14px; background: var(--soft);
                    color: var(--navy); font-weight: 600; text-decoration: none; transition: all .3s;
                }
                .nri-lp .lp-svc-links a .fa-circle-check { color: var(--red); }
                .nri-lp .lp-svc-links a .lp-ext { margin-left: auto; font-size: 12px; opacity: 0; transition: opacity .3s; }
                .nri-lp .lp-svc-links a:hover { background: rgba(227,30,36,.08); color: var(--red); transform: translateX(6px); }
                .nri-lp .lp-svc-links a:hover .lp-ext { opacity: 1; }
                .nri-lp .lp-svc-body .lp-btn { align-self: flex-start; }

                /* ---------- Steps ---------- */
                .nri-lp .lp-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; position: relative; }
                .nri-lp .lp-steps-line { position: absolute; top: 44px; left: 12.5%; right: 12.5%; height: 4px; background: #e3e9f1; border-radius: 4px; overflow: hidden; }
                .nri-lp .lp-steps-line span { display: block; height: 100%; width: 0; background: var(--grad); transition: width 1.8s ease .3s; }
                .nri-lp .lp-steps.in .lp-steps-line span { width: 100%; }
                .nri-lp .lp-step { text-align: center; position: relative; z-index: 1; opacity: 0; transform: translateY(30px); transition: all .7s ease; }
                .nri-lp .lp-steps.in .lp-step { opacity: 1; transform: none; }
                .nri-lp .lp-step-num {
                    width: 92px; height: 92px; border-radius: 28px; margin: 0 auto 22px; background: #fff; position: relative;
                    display: flex; align-items: center; justify-content: center; color: var(--red); font-size: 32px;
                    box-shadow: 0 18px 40px rgba(227,30,36,.18); transform: rotate(-6deg); transition: transform .4s;
                }
                .nri-lp .lp-step:hover .lp-step-num { transform: rotate(0) scale(1.08); }
                .nri-lp .lp-step-num span { position: absolute; top: -10px; right: -10px; width: 34px; height: 34px; border-radius: 50%; background: var(--grad); color: #fff; font-size: 15px; font-weight: 800; display: flex; align-items: center; justify-content: center; border: 3px solid var(--soft); }
                .nri-lp .lp-step h3 { font-size: 19px; margin-bottom: 8px; }

                /* ---------- Dark / phone ---------- */
                .nri-lp .lp-dark { background: radial-gradient(ellipse at bottom right, #1a3f73 0%, var(--navy) 60%); overflow: hidden; }
                .nri-lp .lp-dark h2 { color: #fff; }
                .nri-lp .lp-dark-lead { color: #c5d3e6; font-size: 18px; }
                .nri-lp .lp-connect { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 28px; }
                .nri-lp .lp-connect > div { display: flex; gap: 14px; padding: 18px; border-radius: 18px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); transition: background .3s, opacity .8s, transform .8s; }
                .nri-lp .lp-connect > div:hover { background: rgba(255,255,255,.12); }
                .nri-lp .lp-connect > div > i { width: 44px; height: 44px; border-radius: 12px; background: var(--grad); color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
                .nri-lp .lp-connect strong { display: block; color: #fff; font-size: 16px; margin-bottom: 4px; }
                .nri-lp .lp-connect span { color: #b4c4da; font-size: 14px; line-height: 1.5; }

                .nri-lp .lp-phone-wrap { text-align: center; }
                .nri-lp .lp-phone-mock {
                    width: 320px; max-width: 100%; margin: 0 auto; background: #ece5dd; border-radius: 44px; padding: 14px; position: relative;
                    border: 10px solid #111; box-shadow: 0 50px 100px rgba(0,0,0,.5), 0 0 0 2px #333; transform: rotate(3deg); transition: transform .5s;
                }
                .nri-lp .lp-phone-mock:hover { transform: rotate(0) scale(1.02); }
                .nri-lp .lp-phone-notch { position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 120px; height: 24px; background: #111; border-radius: 0 0 16px 16px; z-index: 2; }
                .nri-lp .lp-chat-head { display: flex; align-items: center; gap: 10px; background: #075e54; color: #fff; margin: -14px -14px 12px; padding: 32px 16px 12px; border-radius: 32px 32px 0 0; text-align: left; }
                .nri-lp .lp-chat-head strong { display: block; font-size: 14px; color: #fff; }
                .nri-lp .lp-chat-head small { color: #bfe6dd; font-size: 12px; }
                .nri-lp .lp-chat-avatar { width: 38px; height: 38px; border-radius: 50%; background: #fff; color: var(--red); display: inline-flex; align-items: center; justify-content: center; }
                .nri-lp .lp-chat { display: flex; flex-direction: column; gap: 8px; min-height: 380px; text-align: left; }
                .nri-lp .lp-bubble {
                    max-width: 85%; padding: 9px 12px 18px; border-radius: 12px; font-size: 13.5px; color: #111; position: relative;
                    box-shadow: 0 1px 1px rgba(0,0,0,.1); opacity: 0; transform: translateY(12px) scale(.96);
                }
                .nri-lp .lp-bubble span { position: absolute; right: 10px; bottom: 4px; font-size: 10px; color: #667; }
                .nri-lp .lp-bubble.in { background: #fff; align-self: flex-start; border-top-left-radius: 2px; }
                .nri-lp .lp-bubble.out { background: #dcf8c6; align-self: flex-end; border-top-right-radius: 2px; }
                .nri-lp .lp-phone-wrap.in .lp-bubble, .nri-lp .lp-phone-wrap.in .lp-typing { animation: lpBubble .5s cubic-bezier(.2,.8,.2,1) forwards; }
                @keyframes lpBubble { to { opacity: 1; transform: none; } }
                .nri-lp .lp-file { display: flex; align-items: center; gap: 8px; background: #f1f3f5; border-radius: 8px; padding: 8px 10px; margin-top: 6px; font-weight: 600; font-size: 12.5px; }
                .nri-lp .lp-file i { color: var(--red); font-size: 18px; }
                .nri-lp .lp-typing { align-self: flex-start; background: #fff; border-radius: 12px; padding: 10px 14px; display: flex; gap: 4px; opacity: 0; transform: translateY(12px); }
                .nri-lp .lp-typing span { width: 7px; height: 7px; border-radius: 50%; background: #9aa; animation: lpDot 1.2s infinite; }
                .nri-lp .lp-typing span:nth-child(2) { animation-delay: .2s; }
                .nri-lp .lp-typing span:nth-child(3) { animation-delay: .4s; }
                @keyframes lpDot { 0%, 60%, 100% { transform: translateY(0); opacity: .5; } 30% { transform: translateY(-5px); opacity: 1; } }
                .nri-lp .lp-phone-caption { color: #8ea4c2; font-size: 13px; margin-top: 22px; font-style: italic; }

                /* ---------- Plans ---------- */
                .nri-lp .lp-plan {
                    background: #fff; border: 1px solid var(--line); border-radius: 26px; padding: 34px 26px 28px; height: 100%;
                    display: flex; flex-direction: column; position: relative; transition: transform .4s, box-shadow .4s;
                }
                .nri-lp .lp-plan:hover { transform: translateY(-10px); box-shadow: 0 30px 60px rgba(11,31,58,.12); }
                .nri-lp .lp-plan-icon { width: 60px; height: 60px; border-radius: 18px; background: rgba(227,30,36,.1); color: var(--red); display: inline-flex; align-items: center; justify-content: center; font-size: 24px; margin-bottom: 18px; }
                .nri-lp .lp-plan h3 { font-size: 24px; margin-bottom: 6px; }
                .nri-lp .lp-plan-tag { font-size: 14px; min-height: 44px; }
                .nri-lp .lp-plan ul { list-style: none; padding: 18px 0 0; margin: 14px 0 26px; flex: 1; border-top: 1px dashed var(--line); }
                .nri-lp .lp-plan li { display: flex; gap: 10px; margin-bottom: 12px; font-size: 15px; color: var(--ink); }
                .nri-lp .lp-plan li i { width: 20px; height: 20px; border-radius: 50%; background: rgba(22,163,74,.12); color: #16a34a; font-size: 10px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px; }
                .nri-lp .lp-plan-featured { background: linear-gradient(160deg, #e31e24 0%, #b8121a 100%); border: 0; box-shadow: 0 30px 70px rgba(227,30,36,.35); transform: scale(1.04); }
                .nri-lp .lp-plan-featured:hover { transform: scale(1.04) translateY(-10px); }
                .nri-lp .lp-plan-featured h3, .nri-lp .lp-plan-featured li { color: #fff; }
                .nri-lp .lp-plan-featured .lp-plan-tag { color: #ffd6d7; }
                .nri-lp .lp-plan-featured .lp-plan-icon { background: rgba(255,255,255,.18); color: #fff; }
                .nri-lp .lp-plan-featured ul { border-color: rgba(255,255,255,.3); }
                .nri-lp .lp-plan-featured li i { background: #fff; color: var(--red); }
                .nri-lp .lp-badge { position: absolute; top: -15px; left: 50%; transform: translateX(-50%); background: var(--navy); color: #fff; font-size: 12px; font-weight: 800; padding: 7px 16px; border-radius: 50px; white-space: nowrap; }
                .nri-lp .lp-badge i { color: #ffc43d; margin-right: 4px; }

                /* ---------- Trust ---------- */
                .nri-lp .lp-trust-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
                .nri-lp .lp-trust { background: #fff; border-radius: 22px; padding: 26px 22px; border: 1px solid var(--line); transition: opacity .8s, transform .4s, box-shadow .4s, border-color .4s; }
                .nri-lp .lp-trust:hover { transform: translateY(-8px); box-shadow: 0 24px 50px rgba(11,31,58,.1); border-color: rgba(227,30,36,.35); }
                .nri-lp .lp-trust-icon { width: 52px; height: 52px; border-radius: 50%; background: var(--grad); color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 20px; box-shadow: 0 10px 22px rgba(227,30,36,.3); }
                .nri-lp .lp-trust h3 { font-size: 17px; margin: 16px 0 6px; }
                .nri-lp .lp-trust p { font-size: 14px; margin: 0; line-height: 1.6; }

                /* ---------- Testimonials ---------- */
                .nri-lp .lp-quote { position: relative; height: 100%; padding: 40px 36px; border-radius: 26px; background: linear-gradient(#fff, #fff) padding-box, var(--grad) border-box; border: 2px solid transparent; transition: transform .4s, box-shadow .4s; }
                .nri-lp .lp-quote:hover { transform: translateY(-8px); box-shadow: 0 30px 60px rgba(227,30,36,.15); }
                .nri-lp .lp-quote-mark { position: absolute; top: 28px; right: 32px; font-size: 54px; background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; opacity: .25; }
                .nri-lp .lp-stars { color: #f5b301; margin-bottom: 16px; display: flex; gap: 4px; }
                .nri-lp .lp-quote p { font-size: 16.5px; line-height: 1.75; color: #3d4b5c; }
                .nri-lp .lp-person { display: flex; align-items: center; gap: 14px; margin-top: 24px; }
                .nri-lp .lp-person img { width: 58px; height: 58px; border-radius: 50%; object-fit: cover; border: 3px solid #fff; box-shadow: 0 0 0 3px rgba(227,30,36,.3); }
                .nri-lp .lp-person strong { display: block; color: var(--navy); font-size: 17px; }
                .nri-lp .lp-person span { font-size: 14px; color: var(--muted); }

                /* ---------- Enquiry ---------- */
                .nri-lp .lp-enquire { background: linear-gradient(180deg, #fff 0%, var(--soft) 100%); padding-top: 30px; }
                .nri-lp .lp-enquire-box { display: grid; grid-template-columns: 5fr 7fr; border-radius: 32px; overflow: hidden; box-shadow: 0 40px 90px rgba(11,31,58,.18); background: #fff; }
                .nri-lp .lp-enquire-left { background: radial-gradient(ellipse at top left, #1a3f73 0%, var(--navy) 70%); padding: 50px 42px; position: relative; overflow: hidden; }
                .nri-lp .lp-enquire-left::after { content: ""; position: absolute; width: 300px; height: 300px; border-radius: 50%; background: var(--red); filter: blur(90px); opacity: .45; bottom: -120px; right: -100px; }
                .nri-lp .lp-enquire-left > * { position: relative; z-index: 1; }
                .nri-lp .lp-enquire-left h2 { color: #fff; }
                .nri-lp .lp-enquire-left p { color: #c5d3e6; }
                .nri-lp .lp-enquire-left ul { list-style: none; padding: 0; margin: 26px 0; }
                .nri-lp .lp-enquire-left li { color: #fff; display: flex; align-items: center; gap: 12px; margin-bottom: 14px; font-weight: 600; }
                .nri-lp .lp-enquire-left li i { width: 36px; height: 36px; border-radius: 10px; background: rgba(255,255,255,.1); display: inline-flex; align-items: center; justify-content: center; color: #ff9a9d; }
                .nri-lp .lp-enquire-contact { display: flex; flex-wrap: wrap; gap: 12px; }
                .nri-lp .lp-enquire-contact a { color: #fff; text-decoration: none; font-weight: 700; padding: 10px 16px; border-radius: 50px; border: 1px solid rgba(255,255,255,.25); transition: all .3s; }
                .nri-lp .lp-enquire-contact a:hover { background: #fff; color: var(--navy); }
                .nri-lp .lp-enquire-contact .fa-whatsapp { color: var(--wa); }
                .nri-lp .lp-enquire-right { padding: 46px 42px; }
                .nri-lp .lp-enquire-right label { display: block; font-size: 13px; font-weight: 700; color: var(--navy); margin-bottom: 6px; }
                .nri-lp .lp-enquire-right label small { color: var(--muted); font-weight: 500; }
                .nri-lp .lp-enquire-right .form-control, .nri-lp .lp-enquire-right .form-select {
                    border: 2px solid var(--line); background-color: var(--soft); border-radius: 12px; padding: 12px 14px; font-size: 15px; box-shadow: none; transition: all .25s;
                }
                .nri-lp .lp-enquire-right .form-control:focus, .nri-lp .lp-enquire-right .form-select:focus { border-color: var(--red); background-color: #fff; box-shadow: 0 0 0 4px rgba(227,30,36,.1); }
                .nri-lp .lp-phone-field { display: flex; gap: 10px; }
                .nri-lp .lp-phone-field .form-select { width: 140px; flex-shrink: 0; }
                .nri-lp .lp-form-note { font-size: 12.5px; margin: 12px 0 0; text-align: center; }
                .nri-lp .lp-form-error { color: var(--red); font-size: 14px; margin-bottom: 10px; font-weight: 600; }

                /* ---------- FAQ ---------- */
                .nri-lp .lp-faq { background: #fff; border: 1px solid var(--line); border-radius: 18px; margin-bottom: 12px; overflow: hidden; transition: border-color .3s, box-shadow .3s; }
                .nri-lp .lp-faq button { width: 100%; display: flex; align-items: center; gap: 16px; padding: 20px 22px; background: none; border: 0; text-align: left; cursor: pointer; }
                .nri-lp .lp-faq-num { font-weight: 800; font-size: 14px; color: #b6c2d1; transition: color .3s; }
                .nri-lp .lp-faq-q { flex: 1; font-weight: 700; font-size: 16.5px; color: var(--navy); }
                .nri-lp .lp-faq button i { width: 34px; height: 34px; border-radius: 50%; background: var(--soft); color: var(--red); display: inline-flex; align-items: center; justify-content: center; transition: all .3s; flex-shrink: 0; }
                .nri-lp .lp-faq.open { border-color: transparent; box-shadow: 0 18px 40px rgba(227,30,36,.12); }
                .nri-lp .lp-faq.open .lp-faq-num { color: var(--red); }
                .nri-lp .lp-faq.open button i { transform: rotate(45deg); background: var(--grad); color: #fff; }
                .nri-lp .lp-faq-body { max-height: 0; overflow: hidden; transition: max-height .4s ease; }
                .nri-lp .lp-faq.open .lp-faq-body { max-height: 320px; }
                .nri-lp .lp-faq-body p { padding: 0 22px 22px 60px; margin: 0; line-height: 1.75; }

                /* ---------- CTA ---------- */
                .nri-lp .lp-cta { padding: 0 0 100px; background: var(--soft); }
                .nri-lp .lp-cta-box {
                    position: relative; overflow: hidden; text-align: center; padding: 70px 40px; border-radius: 34px;
                    background: linear-gradient(120deg, #e31e24, #ff5a5f, #b8121a, #e31e24); background-size: 300% 300%;
                    animation: lpGrad 10s ease infinite; box-shadow: 0 40px 80px rgba(227,30,36,.3);
                }
                @keyframes lpGrad { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
                .nri-lp .lp-cta-box h2 { color: #fff; font-size: clamp(26px, 3.2vw, 42px); line-height: 1.2; margin-bottom: 14px; position: relative; }
                .nri-lp .lp-cta-box p { color: #ffe1e2; font-size: 18px; position: relative; }
                .nri-lp .lp-cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-top: 28px; position: relative; }
                .nri-lp .lp-cta-heart { position: absolute; color: rgba(255,255,255,.15); animation: lpFloat 6s ease-in-out infinite; }
                .nri-lp .lp-cta-heart.h1 { font-size: 120px; top: -20px; left: 4%; }
                .nri-lp .lp-cta-heart.h2 { font-size: 70px; bottom: 20px; right: 8%; animation-delay: -2s; }
                .nri-lp .lp-cta-heart.h3 { font-size: 40px; top: 30px; right: 22%; animation-delay: -4s; }

                /* ---------- Footer ---------- */
                .nri-lp .lp-footer { background: var(--navy); padding: 44px 0 30px; text-align: center; }
                .nri-lp .lp-footer img { height: 44px; background: #fff; padding: 6px 12px; border-radius: 10px; margin-bottom: 16px; }
                .nri-lp .lp-footer p { color: #a9b8cc; margin-bottom: 6px; font-size: 14px; }
                .nri-lp .lp-footer a { color: #fff; text-decoration: none; }
                .nri-lp .lp-footer a:hover { color: #ff8a8e; }
                .nri-lp .lp-copy { margin-top: 14px; font-size: 13px; }

                /* ---------- Floating WhatsApp + mobile bar ---------- */
                .nri-lp .lp-wa-float {
                    position: fixed; left: 22px; bottom: 22px; z-index: 900; width: 60px; height: 60px; border-radius: 50%;
                    background: var(--wa); color: #fff; font-size: 30px; display: flex; align-items: center; justify-content: center;
                    box-shadow: 0 12px 30px rgba(37,211,102,.5); animation: lpWaPulse 2.2s infinite; text-decoration: none;
                }
                .nri-lp .lp-wa-float:hover { color: #fff; transform: scale(1.08); }
                @keyframes lpWaPulse {
                    0% { box-shadow: 0 0 0 0 rgba(37,211,102,.6); }
                    70% { box-shadow: 0 0 0 18px rgba(37,211,102,0); }
                    100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
                }
                .nri-lp .lp-mobile-bar { display: none; }

                /* ---------- Responsive ---------- */
                @media (max-width: 1199px) {
                    .nri-lp .lp-nav { display: none; }
                    .nri-lp .lp-svc { grid-template-columns: 1fr; }
                    .nri-lp .lp-svc-tabs { flex-direction: row; overflow-x: auto; padding-bottom: 6px; }
                    .nri-lp .lp-svc-tabs button { flex: 0 0 auto; }
                    .nri-lp .lp-svc-tabs button:hover, .nri-lp .lp-svc-tabs button.active { transform: none; }
                    .nri-lp .lp-svc-arrow { display: none; }
                    .nri-lp .lp-bento { grid-template-columns: repeat(2, 1fr); }
                }
                @media (max-width: 991px) {
                    .nri-lp .lp-hero { padding: 50px 0 90px; }
                    .nri-lp .lp-hero-visual { max-width: 440px; margin-top: 10px; }
                    .nri-lp .lp-float-1 { left: 0; }
                    .nri-lp .lp-float-2 { right: 0; }
                    .nri-lp .lp-section { padding: 70px 0; }
                    .nri-lp .lp-mini-stats { grid-template-columns: repeat(2, 1fr); }
                    .nri-lp .lp-steps { grid-template-columns: repeat(2, 1fr); row-gap: 44px; }
                    .nri-lp .lp-steps-line { display: none; }
                    .nri-lp .lp-connect { grid-template-columns: 1fr; }
                    .nri-lp .lp-plan-featured, .nri-lp .lp-plan-featured:hover { transform: none; }
                    .nri-lp .lp-trust-grid { grid-template-columns: repeat(2, 1fr); }
                    .nri-lp .lp-enquire-box { grid-template-columns: 1fr; }
                    .nri-lp .lp-svc-panel { grid-template-columns: 1fr; }
                    .nri-lp .lp-svc-img { min-height: 240px; }
                }
                @media (max-width: 767px) {
                    .nri-lp { padding-top: 63px; }
                    .nri-lp .lp-phone { display: none; }
                    .nri-lp .lp-logo img { height: 38px; }
                    .nri-lp .lp-clocks { gap: 10px; padding: 14px 16px; }
                    .nri-lp .lp-clock strong { font-size: 20px; }
                    .nri-lp .lp-clock-line { width: 40px; }
                    @keyframes lpPlane { 0% { left: 0; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { left: 26px; opacity: 0; } }
                    .nri-lp .lp-float { padding: 9px 12px; }
                    .nri-lp .lp-float strong { font-size: 12px; }
                    .nri-lp .lp-float small { display: none; }
                    .nri-lp .lp-float-icon { width: 32px; height: 32px; font-size: 13px; }
                    .nri-lp .lp-scroll-hint { display: none; }
                    .nri-lp .lp-marquee span { font-size: 15px; }
                    .nri-lp .lp-city-name { font-size: 20px; }
                    .nri-lp .lp-bento { grid-template-columns: 1fr; }
                    .nri-lp .lp-bento-hero { grid-column: auto; grid-row: auto; min-height: 340px; }
                    .nri-lp .lp-steps { grid-template-columns: 1fr; }
                    .nri-lp .lp-trust-grid { grid-template-columns: 1fr; }
                    .nri-lp .lp-enquire-left, .nri-lp .lp-enquire-right { padding: 32px 22px; }
                    .nri-lp .lp-phone-field .form-select { width: 118px; }
                    .nri-lp .lp-faq-body p { padding-left: 22px; }
                    .nri-lp .lp-cta-box { padding: 50px 22px; }
                    .nri-lp .lp-wa-float { display: none; }
                    .nri-lp .lp-mobile-bar {
                        display: grid; grid-template-columns: 1fr 1fr; position: fixed; bottom: 0; left: 0; right: 0; z-index: 900;
                        box-shadow: 0 -6px 20px rgba(0,0,0,.12);
                    }
                    .nri-lp .lp-mobile-bar a { padding: 15px; text-align: center; font-weight: 800; color: #fff; background: var(--red); text-decoration: none; }
                    .nri-lp .lp-mobile-bar a.wa { background: var(--wa); }
                    .nri-lp .lp-footer { padding-bottom: 84px; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .nri-lp *, .nri-lp *::before, .nri-lp *::after { animation: none !important; transition: none !important; }
                    .nri-lp .rv, .nri-lp .lp-step, .nri-lp .lp-bubble, .nri-lp .lp-typing { opacity: 1 !important; transform: none !important; }
                }
            `}</style>
        </div>
    );
}

// Landing page: is page par site ka Header/Footer nahi dikhana (dekho pages/_app.js)
NriParentCare.hideLayout = true
