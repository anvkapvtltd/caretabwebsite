import Head from "next/head";
import React from "react";
import RelatedBlogs from "@/components/RelatedBlogs"



// WordPress category slug (isi category ke saare blogs yaha dikhenge)
const SERVICE_CATEGORY_SLUG = "elderly-care-attendant-at-home"

export async function getServerSideProps({ res: serverRes }) {
    // Browser/CDN is page ko cache na kare
    serverRes.setHeader("Cache-Control", "no-store, max-age=0")

    const API = "https://admin.caretab.ai/wp-json/wp/v2/posts?_embed&per_page=100"
    const options = {
        cache: "no-store",
        headers: {
            Accept: "application/json",
            "User-Agent": "Next.js Server",
        },
    }

    try {
        // Page 1 fetch karo, total pages header se pata karo
        const firstRes = await fetch(`${API}&page=1`, options)
        const firstPosts = await firstRes.json()
        const totalPages = Number(firstRes.headers.get("X-WP-TotalPages")) || 1

        // Baaki pages ek saath (parallel) fetch karo -> ek hi baar me saare blogs
        const restPages = await Promise.all(
            Array.from({ length: totalPages - 1 }, (_, i) =>
                fetch(`${API}&page=${i + 2}`, options)
                    .then((r) => r.json())
                    .catch(() => [])
            )
        )

        const allPosts = [firstPosts, ...restPages].flatMap((p) => (Array.isArray(p) ? p : []))

        // Service se related blogs filter karo
        const relatedPosts = allPosts
            .filter((post) =>
                (post?._embedded?.["wp:term"] || [])
                    .flat()
                    .some((t) => t?.taxonomy === "category" && t?.slug === SERVICE_CATEGORY_SLUG)
            )
            // Sirf zaroori fields bhejo taaki page ka payload halka rahe
            .map((post) => ({
                id: post.id,
                slug: post.slug,
                date: post.date,
                title: post?.title?.rendered || "",
                excerpt: post?.excerpt?.rendered || "",
                image: post?.yoast_head_json?.og_image?.[0]?.url || "/placeholder.jpg",
                author: post?.yoast_head_json?.author || "",
            }))

        return {
            props: { relatedPosts },
        }
    } catch (error) {
        return {
            props: { relatedPosts: [] },
        }
    }
}



// Elderly Care Services We Offer
const SERVICES = [
    {
        icon: "/assets/img/icon/personal.svg",
        title: "Personal Hygiene and Grooming",
        text: "Assistance with bathing, sponge baths, dressing, oral hygiene, grooming, and toileting.",
    },
    {
        icon: "/assets/img/icon/assistance.svg",
        title: "Mobility Assistance",
        text: "Support with walking, bed-to-chair transfers, repositioning, and everyday movements.",
    },
    {
        icon: "/assets/img/icon/care.svg",
        title: "Feeding and Nutritional Assistance",
        text: "Help with meals, feeding routines, and maintaining hydration.",
    },
    {
        icon: "/assets/img/icon/health-care.svg",
        title: "Medication Reminders",
        text: "Reminders to follow prescribed medication schedules.",
    },
    {
        icon: "/assets/img/icon/happy.svg",
        title: "Companionship and Emotional Support",
        text: "Friendly conversations and assistance with recreational activities to help seniors stay socially engaged.",
    },
    {
        icon: "/assets/img/icon/senior-care.svg",
        title: "Bedridden Senior Care",
        text: "Assistance with personal hygiene, diaper changes, feeding, repositioning, and everyday bedside activities.",
    },
]

// Who Can Benefit from Elderly Care at Home?
const BENEFICIARIES = [
    {
        icon: "/assets/img/icon/citizen.png",
        title: "Seniors Living Alone",
        text: "Older adults who need help managing everyday activities.",
    },
    {
        icon: "/assets/img/icon/people.png",
        title: "Elderly Individuals with Limited Mobility",
        text: "Seniors who require assistance with walking and movement.",
    },
    {
        icon: "/assets/img/icon/protocol.png",
        title: "Post-Surgical Seniors",
        text: "Individuals recovering from surgery or illness.",
    },
    {
        icon: "/assets/img/icon/help.png",
        title: "Bedridden Seniors",
        text: "Individuals who need regular assistance with personal care and daily routines.",
    },
    {
        icon: "/assets/img/icon/wellness.png",
        title: "Seniors with Dementia or Alzheimer's",
        text: "Individuals who may require additional supervision, companionship, and routine-based assistance.",
    },
]

// Why Choose CareTAB.ai for Senior Citizen Care Services?
const WHY_CHOOSE = [
    "Support for everyday elderly care requirements.",
    "Assistance based on individual needs and preferences.",
    "Respectful care that prioritizes comfort and dignity.",
    "Receive assistance in familiar surroundings.",
    "12-Hour and 24-Hour Elderly Care Attendant at Home.",
    "Support that helps families manage caregiving responsibilities.",
]

const FAQS = [
    {
        q: "What services does an elderly care attendant provide at home?",
        a: "An elderly care attendant assists with bathing, grooming, feeding, mobility, companionship, and other everyday activities.",
    },
    {
        q: "Can I hire a 24-hour attendant for elderly care at home?",
        a: "Yes, you can enquire about extended care arrangements based on your loved one's requirements and service availability.",
    },
    {
        q: "What is the difference between an elderly caretaker and a nurse?",
        a: "An elderly caretaker generally assists with daily activities and personal care, whereas a qualified nurse provides clinical and medical care.",
    },
    {
        q: "How do I find the right home caregiver for an elderly family member?",
        a: "Consider the senior's health condition, mobility, daily routine, and level of assistance required before choosing a caregiver.",
    },
    {
        q: "What factors should I consider when choosing elderly care services at home?",
        a: "Consider your loved one's daily care needs, mobility, health condition, level of supervision required, and the attendant's experience before choosing an elderly care service.",
    },
]

const PAGE_URL = "https://caretab.ai/service/elderly-care-attendant-at-home"

const schema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "MedicalBusiness",
            "@id": "https://caretab.ai/#medicalbusiness",
            "name": "CareTAB.ai",
            "url": "https://caretab.ai/",
            "logo": "https://caretab.ai/assets/img/logo/logo.png",
            "telephone": "+91-7891-444-333",
            "email": "connect@caretab.ai",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "Plot No. 1, Basement Karuna Kunj, Sector-3, Dwarka",
                "addressLocality": "New Delhi",
                "addressRegion": "Delhi",
                "postalCode": "110078",
                "addressCountry": "IN",
            },
        },
        {
            "@type": "Service",
            "@id": `${PAGE_URL}/#service`,
            "name": "Elderly Care Attendant at Home",
            "description": "Home-based elderly care attendant services including personal hygiene, mobility assistance, feeding, medication reminders, companionship, and bedridden senior care in Delhi and Gurgaon.",
            "serviceType": "Elderly Care Attendant at Home",
            "areaServed": [
                { "@type": "City", "name": "Delhi" },
                { "@type": "City", "name": "Gurgaon" },
            ],
            "provider": { "@id": "https://caretab.ai/#medicalbusiness" },
            "url": PAGE_URL,
        },
        {
            "@type": "FAQPage",
            "@id": `${PAGE_URL}/#faq`,
            "mainEntity": FAQS.map((f) => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": { "@type": "Answer", "text": f.a },
            })),
        },
        {
            "@type": "BreadcrumbList",
            "@id": `${PAGE_URL}/#breadcrumb`,
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://caretab.ai/" },
                { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://caretab.ai/services" },
                { "@type": "ListItem", "position": 3, "name": "Elderly Care Attendant at Home", "item": PAGE_URL },
            ],
        },
    ],
}



export default function ElderlyCareAttendantAtHome({ relatedPosts = [] }) {

    const registerUser = async event => {
        event.preventDefault()

        document.getElementById("submitbuttonform").value = "Submitting form...."

        const xhttp = new XMLHttpRequest();
        xhttp.open("Post", 'https://admin.caretab.ai/wp-json/contact-form-7/v1/contact-forms/6/feedback');
        xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;");
        xhttp.onreadystatechange = function () {
            if (xhttp.readyState == 4) {
                var res = JSON.parse(xhttp.responseText);
                if (res.status == "mail_sent") {
                    document.getElementById("contactForm").reset();
                    document.getElementById("showlabel").innerHTML = "Your submission has been received and we will contact you soon";
                    document.getElementById("showlabel").style.display = "block";
                    window.setTimeout(function () {
                        window.location.href = "/thankyou"
                    }, 10);
                } else {
                    document.getElementById("showlabel").innerHTML = "There was a problem with the request.";
                    document.getElementById("showlabel").style.display = "block";
                }
            }
        };
        xhttp.send("your-name=" + event.target.name.value +
            "&your-email=" + event.target.email.value +
            "&phone=" + event.target.phone.value +
            "&service=" + event.target.service.value +
            "&your-message=" + event.target.message.value)
    }

    return (
        <>
            <Head>
                <title>Elderly Care Attendant at Home | Senior Citizen Care in Delhi & Gurgaon | CareTAB.ai</title>
                <meta name="description" content="Book a 12-hour or 24-hour elderly care attendant at home with CareTAB.ai. Help with hygiene, mobility, feeding, medication reminders, companionship and bedridden senior care in Delhi & Gurgaon. Call 7891444333." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
                <link rel="canonical" href={PAGE_URL} />
                <link rel="stylesheet" href="/assets/css/nursing-care.css" />
                <script type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
                />
            </Head>


            {/* <!-- hero area --> */}
            <div className="hero-section" id="inquirenow">
                <div className="">
                    <div className="hero-single nursingcarebanner bannerpad">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-md-12 col-lg-5">
                                    <div className="hero-content">
                                        <h1 className="hero-title wow fadeInRight" data-delay=".50s">
                                            Elderly Care Attendant <br></br>at Home
                                        </h1>

                                        <div className="hero-btn wow fadeInUp" data-delay="1s">
                                            <a href="tel:+91-7891-444-333" className="theme-btn btnc">Call for Care<i
                                                className="fas fa-arrow-right"></i></a>
                                        </div>
                                    </div>
                                </div>


                                <div class="col-lg-4 header-top-right"></div>
                                <div class="col-lg-3 header-top-right">
                                    <div class="bannerform align-items-center">
                                        <div class="quote-header">
                                            <h2 style={{ fontSize: "20px" }}>Book Your Services!</h2>
                                        </div>
                                        <form id="contactForm" onSubmit={registerUser}>
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <div class="form-group">
                                                        <div class="form-icon">
                                                            <i class="far fa-user-tie"></i>
                                                            <input type="text" name="name" id="name" class="form-control" placeholder="Name" required />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="col-md-12">
                                                    <div class="form-group">
                                                        <div class="form-icon">
                                                            <i class="far fa-envelope"></i>
                                                            <input type="email" name="email" id="email" class="form-control" placeholder="Email" required />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="col-md-12">
                                                    <div class="form-group">
                                                        <div class="form-icon">
                                                            <i class="far fa-pencil"></i>
                                                            <input type="text" name="phone" id="phone" class="form-control" maxLength="13" minLength="10" pattern="[0-9]*" placeholder="Phone No." required />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="col-md-12">
                                                    <div class="form-group">
                                                        <div class="form-icon servicesl">
                                                            <i class="far fa-pencil"></i>
                                                            <select name="service" id="service" className="form-control service" defaultValue="Elderly Care Attendant at Home" required>
                                                                <option value="Elderly Care Attendant at Home">Elderly Care Attendant at Home</option>
                                                                <option value="Healthcare Attendant at Home">Healthcare Attendant at Home</option>
                                                                <option value="Nursing Care At Home">Nursing Care At Home</option>
                                                                <option value="Doctor Consultation at Home">Doctor Consultation at Home</option>
                                                                <option value="Physiotherapy at Home">Physiotherapy at Home</option>
                                                                <option value="ICU Setup at Home">ICU Setup at Home</option>
                                                                <option value="Medical Equipment at Home">Medical Equipment at Home</option>
                                                                <option value="CGM at Home">CGM at Home</option>
                                                                <option value="PFT or LFT at Home">PFT / LFT at Home</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div class="col-md-12">
                                                    <div class="form-group">
                                                        <div class="form-icon">
                                                            <i class="far fa-comment-lines"></i>
                                                            <textarea name="message" id="message" cols="30" rows="3" class="form-control"
                                                                placeholder="Write Your Message"></textarea>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="col-md-12 mt-2">
                                                    <div className="clearfix"></div>
                                                    <p id="showlabel" style={{ display: "none" }}></p>
                                                    <input id="submitbuttonform" type="submit" className="theme-btn btnwidth" value="Get a Call!" />
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- hero area end --> */}


            {/* <!-- intro area --> */}
            <div class="video-area pb-100 pt-50">
                <div class="container">
                    <div class="row align-items-center">
                        <div class="col-lg-6">
                            <div class="video-info wow fadeInUp" data-wow-delay=".25s">
                                <div class="site-heading mb-0">
                                    <h2 class="site-title">Compassionate Care and <span>Dedicated Support</span> for Your Elderly Loved Ones</h2>
                                    <p className="text-justify">
                                        As our loved ones grow older, everyday activities can become increasingly challenging. From personal hygiene and mobility to managing daily routines, seniors may need additional care, attention, and companionship. A professional elderly care attendant at home can make these responsibilities easier while helping seniors maintain comfort, dignity, and independence.
                                    </p>
                                    <p className="text-justify mt-3">
                                        CareTAB.ai provides personalized elderly care assistance to support senior citizens in the familiar surroundings of their homes. Whether your loved one lives alone, has limited mobility, or requires assistance after an illness, our home-based care services help families ensure their loved ones receive attentive support.
                                    </p>
                                </div>
                                <a href="tel:+91-7891-444-333" class="theme-btn mt-30">Call for Care <i class="fas fa-arrow-right"></i></a>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <div class="video-content wow fadeInRight nursingbg1" data-wow-delay=".25s">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- intro area end --> */}


            {/* <!-- services area --> */}
            <div class="feature-area pt-60 pb-80 planebg">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-8 mx-auto">
                            <div class="site-heading text-center">
                                <span class="site-title-tagline"><i class=""><img class="brandiconw" src="/assets/img/icon/brandicon.png" alt="" /></i> Our Services</span>
                                <h2 class="site-title">Elderly Care Services <span>We Offer</span></h2>
                                <p>
                                    Every senior has unique care requirements. Our services focus on providing assistance tailored to individual needs and daily routines.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="feature-wrapper">
                        <div class="row g-4">
                            {SERVICES.map((item, i) => (
                                <div key={item.title} class="col-md-6 col-lg-4">
                                    <div className={`feature-item bg-${(i % 4) + 1} wow fadeInUp h-100`} data-wow-delay=".25s">
                                        <span class="count">{String(i + 1).padStart(2, "0")}</span>
                                        <div class="feature-icon">
                                            <img src={item.icon} alt={item.title} />
                                        </div>
                                        <div class="feature-content">
                                            <h4>{item.title}</h4>
                                            <p>{item.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- services area end --> */}


            {/* <!-- who can benefit area --> */}
            <div class="choose-area pt-80 pb-50">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-8 mx-auto">
                            <div class="site-heading text-center">
                                <span class="site-title-tagline"><i class=""><img class="brandiconw" src="/assets/img/icon/brandicon.png" alt="" /></i> Who Can Benefit</span>
                                <h2 class="site-title">Who Can Benefit from <span>Elderly Care</span> at Home?</h2>
                                <p>
                                    Professional care for the elderly at home can benefit senior citizens with different levels of assistance requirements.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="row g-4 justify-content-center">
                        {BENEFICIARIES.map((item) => (
                            <div key={item.title} class="col-md-6 col-lg-4">
                                <div class="about-item align-items-center h-100 wow fadeInUp" data-wow-delay=".25s">
                                    <div class="icon">
                                        <img src={item.icon} alt={item.title} />
                                    </div>
                                    <div class="choose-item-info">
                                        <h3>{item.title}</h3>
                                        <p>{item.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* <!-- who can benefit area end --> */}


            {/* <!-- why choose area --> */}
            <div class="video-area pb-100 pt-50">
                <div class="container">
                    <div class="row">

                        <div class="col-lg-6 whycaretbx">

                        </div>

                        <div class="col-lg-6 whycaretb">
                            <div class="video-info wow fadeInUp insidep" data-wow-delay=".25s">
                                <div class="site-heading mb-0">
                                    <h2 class="site-title">Why Choose <span>CareTAB.ai</span> for Senior Citizen Care Services?</h2>
                                    <p className="text-justify">
                                        Choosing the right elderly caretaker at home can make a meaningful difference in a senior's everyday life. CareTAB.ai focuses on personalized assistance and compassionate support.
                                    </p>
                                </div>
                                <div class="feature-content">
                                    <ul class="listicon">
                                        {WHY_CHOOSE.map((point) => (
                                            <li key={point}>
                                                <img src="/assets/img/icon/listicon.png" alt="" />
                                                <p>{point}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- why choose area end --> */}


            {/* <!-- location area --> */}
            <div class="choose-area pt-50 pb-80 planebg">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-9 mx-auto">
                            <div class="site-heading text-center mb-0 wow fadeInUp" data-wow-delay=".25s">
                                <span class="site-title-tagline"><i class=""><img class="brandiconw" src="/assets/img/icon/brandicon.png" alt="" /></i> Delhi NCR</span>
                                <h2 class="site-title">Elderly Care Services in <span>Delhi and Gurgaon</span></h2>
                                <p>
                                    CareTAB.ai helps families explore home-based care services for the elderly across Delhi NCR. Whether you are looking for elderly care services in Delhi or elderly care services in Gurgaon, our team can help you understand available assistance based on your loved one's requirements and location.
                                </p>
                                <a href="tel:+91-7891-444-333" class="theme-btn mt-30">Call for Care <i class="fas fa-arrow-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- location area end --> */}


            {/* <!-- related blog slider --> */}
            <RelatedBlogs posts={relatedPosts} />


            {/* <!-- cta area --> */}
            <div class="cta-area">
                <div class="container">
                    <div class="cta-wrap rounded-5 w-100">
                        <div class="col-lg-7 mx-auto">
                            <div class="cta-content">
                                <h2>A Helping Hand for <br></br>Their Everyday Needs.</h2>
                                <p>
                                    Call 7891444333 to book an elderly care attendant at home today!
                                </p>
                                <a href="tel:+91-7891-444-333" class="theme-btn">Call 7891444333<i class="fas fa-arrow-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- cta area end --> */}


            {/* <!-- faq area --> */}
            <div class="faq-area pt-100 pb-80">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-12">
                            <div class="faq-content wow fadeInUp text-center" data-wow-delay=".25s">
                                <div class="site-heading mb-3">
                                    <span class="site-title-tagline"><i><img className="brandiconw" src="/assets/img/icon/brandicon.png" alt="" /></i> FAQs</span>
                                    <h2 class="site-title my-3 pb-20">Frequently Asked <span>Questions</span> (FAQs)</h2>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-12">
                            <div class="accordion wow fadeInRight" data-wow-delay=".25s" id="accordionExample">
                                {FAQS.map((faq, i) => (
                                    <div key={faq.q} class="accordion-item">
                                        <h2 class="accordion-header" id={`heading${i}`}>
                                            <button className={`accordion-button${i === 0 ? "" : " collapsed"}`} type="button" data-bs-toggle="collapse"
                                                data-bs-target={`#collapse${i}`} aria-expanded={i === 0 ? "true" : "false"} aria-controls={`collapse${i}`}>
                                                <span><i class="far fa-question"></i></span> {faq.q}
                                            </button>
                                        </h2>
                                        <div id={`collapse${i}`} className={`accordion-collapse collapse${i === 0 ? " show" : ""}`}
                                            aria-labelledby={`heading${i}`} data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                {faq.a}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- faq area end --> */}

        </>
    );
}
