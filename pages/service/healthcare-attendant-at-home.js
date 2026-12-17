import Head from "next/head";
import React from "react";
import RelatedBlogs from "@/components/RelatedBlogs"



// WordPress category slug (isi category ke saare blogs yaha dikhenge)
const SERVICE_CATEGORY_SLUG = "healthcare-attendant-at-home"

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



// Patient Attendant Services We Offer
const SERVICES = [
    {
        icon: "/assets/img/icon/personal.svg",
        title: "Personal Hygiene and Grooming",
        text: "Assistance with bathing, sponge baths, dressing, oral hygiene, grooming, and toileting.",
    },
    {
        icon: "/assets/img/icon/care.svg",
        title: "Feeding Assistance",
        text: "Support with meals, feeding routines, and maintaining adequate hydration.",
    },
    {
        icon: "/assets/img/icon/assistance.svg",
        title: "Mobility and Positioning",
        text: "Assistance with walking, transfers, repositioning, and comfortable movement for patients with limited mobility.",
    },
    {
        icon: "/assets/img/icon/health-care.svg",
        title: "Medication Reminders",
        text: "Reminders to follow prescribed medication schedules as directed by the family or healthcare team.",
    },
    {
        icon: "/assets/img/icon/happy.svg",
        title: "Companionship and Emotional Support",
        text: "Friendly interaction, conversation, and companionship to help patients feel comfortable and supported.",
    },
    {
        icon: "/assets/img/icon/nurse.svg",
        title: "Bedridden Patient Assistance",
        text: "Help with everyday bedside activities, personal hygiene, diaper changes, and repositioning.",
    },
]

// Who Can Benefit from a Healthcare Attendant at Home?
const BENEFICIARIES = [
    {
        icon: "/assets/img/icon/citizen.png",
        title: "Elderly Individuals",
        text: "Older adults who need assistance with personal care, mobility, and everyday routines.",
    },
    {
        icon: "/assets/img/icon/help.png",
        title: "Bedridden Patients",
        text: "Individuals who require regular assistance with hygiene, feeding, and repositioning.",
    },
    {
        icon: "/assets/img/icon/protocol.png",
        title: "Post-Surgical Patients",
        text: "People recovering from surgery who need support with daily activities during recovery.",
    },
    {
        icon: "/assets/img/icon/people.png",
        title: "Patients with Limited Mobility",
        text: "Individuals experiencing physical disabilities or mobility challenges.",
    },
    {
        icon: "/assets/img/icon/wellness.png",
        title: "Stroke Recovery Patients",
        text: "Individuals who need assistance with daily activities during their recovery journey.",
    },
    {
        icon: "/assets/img/icon/medical-team.png",
        title: "Patients with Chronic Conditions",
        text: "People who require ongoing support to manage everyday care needs.",
    },
]

// Why Choose CareTAB.ai for Patient Care Services?
const WHY_CHOOSE = [
    "Assistance from attendants equipped to support everyday patient care needs.",
    "Support based on the patient's condition, routine, and individual requirements.",
    "A patient-centric approach that prioritizes comfort, dignity, and respect.",
    "Receive assistance without the need for frequent travel.",
    "Support that helps families manage caregiving responsibilities more effectively.",
]

const FAQS = [
    {
        q: "What does a patient attendant do at home?",
        a: "A patient attendant assists with daily activities such as bathing, grooming, feeding, mobility, toileting, and companionship.",
    },
    {
        q: "When should you hire an attendant for patient care?",
        a: "Consider hiring an attendant when a family member needs additional assistance due to old age, limited mobility, surgery recovery, or a chronic illness.",
    },
    {
        q: "What is the difference between a patient attendant and a nurse?",
        a: "A patient attendant at home generally provides non-clinical daily assistance, whereas a qualified nurse performs clinical tasks such as wound care, injections, and medical monitoring.",
    },
    {
        q: "Can I hire a patient caretaker at home for a bedridden family member?",
        a: "Yes. A patient caretaker at home can assist with personal hygiene, feeding, repositioning, and other everyday care requirements.",
    },
    {
        q: "How can I find palliative care near me?",
        a: "You can explore home healthcare providers offering palliative care support in your area. CareTAB.ai can help you explore suitable home-based assistance based on your requirements.",
    },
]

const PAGE_URL = "https://caretab.ai/service/healthcare-attendant-at-home"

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
            "name": "Healthcare Attendant at Home",
            "description": "Home-based patient attendant services including personal hygiene, feeding assistance, mobility support, medication reminders, companionship, and bedridden patient care.",
            "serviceType": "Patient Attendant at Home",
            "provider": { "@id": "https://caretab.ai/#medicalbusiness" },
            "areaServed": { "@type": "Country", "name": "India" },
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
                { "@type": "ListItem", "position": 3, "name": "Healthcare Attendant at Home", "item": PAGE_URL },
            ],
        },
    ],
}



export default function HealthcareAttendantAtHome({ relatedPosts = [] }) {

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
                <title>Healthcare Attendant at Home | Patient Care & Assistance | CareTAB.ai</title>
                <meta name="description" content="Book a professional healthcare attendant at home with CareTAB.ai. Help with personal hygiene, feeding, mobility, medication reminders, companionship and bedridden patient care. Call 7891444333." />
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
                                            Healthcare Attendant <br></br>at Home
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
                                                            <select name="service" id="service" className="form-control service" defaultValue="Healthcare Attendant at Home" required>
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
                                    <h2 class="site-title">Compassionate <span>Patient Care</span> and Assistance at Your Doorstep</h2>
                                    <p className="text-justify">
                                        Caring for a loved one who is elderly, bedridden, recovering from surgery, or living with a chronic illness often requires time, patience, and dedicated support. A professional attendant for patient care can make everyday activities easier while ensuring your loved one receives the attention and assistance they need.
                                    </p>
                                    <p className="text-justify mt-3">
                                        CareTAB.ai provides home-based patient care services to support individuals with their daily routines in the comfort of their homes. Whether it is assistance with personal hygiene, feeding, mobility, or companionship, our healthcare attendants help families manage caregiving responsibilities with greater ease and confidence.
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
                                <h2 class="site-title">Patient Attendant Services <span>We Offer</span></h2>
                                <p>
                                    Every patient's needs are different. Our patient attendant at-home services are designed to provide personalized assistance based on individual requirements and daily care routines.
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
                                <h2 class="site-title">Who Can Benefit from a <span>Healthcare Attendant</span> at Home?</h2>
                                <p>
                                    A patient caretaker at home can be helpful for individuals who need additional assistance with daily activities but prefer to receive care in familiar surroundings.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="row g-4">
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
                                    <h2 class="site-title">Why Choose <span>CareTAB.ai</span> for Patient Care Services?</h2>
                                    <p className="text-justify">
                                        Choosing the right attendant can make a meaningful difference in a patient's comfort and everyday well-being. CareTAB.ai connects families with healthcare support tailored to their loved one's requirements.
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
                                <p className="text-justify mt-3">
                                    With CareTAB.ai, finding a suitable attendant for patient care becomes easier. Let us help you make everyday caregiving more manageable with personalized home healthcare assistance.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- why choose area end --> */}


            {/* <!-- related blog slider --> */}
            <RelatedBlogs posts={relatedPosts} />


            {/* <!-- cta area --> */}
            <div class="cta-area">
                <div class="container">
                    <div class="cta-wrap rounded-5 w-100">
                        <div class="col-lg-7 mx-auto">
                            <div class="cta-content">
                                <h2>Quality Patient Care <br></br>Begins at Home</h2>
                                <p>
                                    Call 7891444333 to book a professional healthcare attendant for your loved one today.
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
