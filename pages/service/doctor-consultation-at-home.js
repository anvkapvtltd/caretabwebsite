import Head from "next/head";
import Image from "next/image";
import styles from "@/styles/Home.module.css";
import { Button, Modal, ModalBody, ModalFooter } from "reactstrap";
import React from "react";
import Slider from "react-slick";
import { useState } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import Link from 'next/link'
import RelatedBlogs from "@/components/RelatedBlogs"



// WordPress me is service ki category ka naam (isi category ke blogs yaha dikhenge)
const SERVICE_CATEGORY = "doctor consultation at home"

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

        // Service se Blogs filter karo
        const relatedPosts = allPosts
            .filter((post) =>
                (post?._embedded?.["wp:term"] || [])
                    .flat()
                    .some((t) => t?.taxonomy === "category" && t?.name?.trim().toLowerCase() === SERVICE_CATEGORY)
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



export default function DoctorConsultationatHome({ relatedPosts = [] }) {
    const [selectedService, setSelectedService] = useState(''); // Initial empty selection

    const registerUser = async event => {
        event.preventDefault()

        document.getElementById("submitbuttonform").value = "Submitting form...."

        const xhttp = new XMLHttpRequest();
        xhttp.onload = function () {
            // console.log(this.responseText.status);
        }
        xhttp.open("Post", 'https://admin.caretab.ai/wp-json/contact-form-7/v1/contact-forms/6/feedback');
        xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;");
        xhttp.onreadystatechange = function () {
            if (xhttp.readyState == 4) {
                var res = JSON.parse(xhttp.responseText);
                console.log(res)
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

    const registerUser2 = async event => {
        event.preventDefault()

        document.getElementById("submitbuttonform2").value = "Submitting form...."

        const xhttp = new XMLHttpRequest();
        xhttp.onload = function () {
            // console.log(this.responseText.status);
        }
        xhttp.open("Post", 'https://phpstack-1457894-5753298.cloudwaysapps.com/wp-json/contact-form-7/v1/contact-forms/6/feedback');
        xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;");
        xhttp.onreadystatechange = function () {
            if (xhttp.readyState == 4) {
                var res = JSON.parse(xhttp.responseText);
                console.log(res)
                if (res.status == "mail_sent") {
                    document.getElementById("contactForm2").reset();

                    document.getElementById("showlabel2").innerHTML = "Your submission has been received and we will contact you soon";

                    document.getElementById("showlabel2").style.display = "block";
                    window.setTimeout(function () {
                        window.location.href = "/thankyou"
                    }, 10);

                } else {
                    document.getElementById("showlabel2").innerHTML = "There was a problem with the request.";
                    document.getElementById("showlabel2").style.display = "block";

                }
            }
        };
        xhttp.send("your-name=" + event.target.name.value +
            "&your-email=" + event.target.email.value +
            "&phone=" + event.target.phone.value +
            "&service=" + event.target.service.value +
            "&your-message=" + event.target.message.value)

    }

    const registerUser3 = async event => {
        event.preventDefault()

        document.getElementById("submitbuttonform3").value = "Submitting form...."

        const xhttp = new XMLHttpRequest();
        xhttp.onload = function () {
            // console.log(this.responseText.status);
        }
        xhttp.open("Post", 'https://phpstack-1457894-5753298.cloudwaysapps.com/wp-json/contact-form-7/v1/contact-forms/6/feedback');
        xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;");
        xhttp.onreadystatechange = function () {
            if (xhttp.readyState == 4) {
                var res = JSON.parse(xhttp.responseText);
                console.log(res)
                if (res.status == "mail_sent") {
                    document.getElementById("contactForm3").reset();

                    document.getElementById("showlabel3").innerHTML = "Your submission has been received and we will contact you soon";

                    document.getElementById("showlabel3").style.display = "block";
                    window.setTimeout(function () {
                        window.location.href = "/thankyou"
                    }, 10);

                } else {
                    document.getElementById("showlabel3").innerHTML = "There was a problem with the request.";
                    document.getElementById("showlabel3").style.display = "block";

                }
            }
        };
        xhttp.send("your-name=" + event.target.name.value +
            "&your-email=" + event.target.email.value +
            "&phone=" + event.target.phone.value +
            "&service=" + event.target.service.value +
            "&your-message=" + event.target.message.value)

    }

    const [modalOpen, setModalOpen] = React.useState(false);

    var settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 2,
        slidesToScroll: 1,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };



    return (
        <>
            <Head>
                <title>Doctor Consultation at Home | Experienced Physicians Home Visit | CareTAB.ai</title>
                <meta name="description" content="Book a qualified doctor consultation at home with CareTAB.ai. Our experienced physicians visit your doorstep for diagnosis, prescription, and chronic disease management. Available across India." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
                <link rel="stylesheet" href="/assets/css/doctor-consultation-at-home.css" />
                <script type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: `
              {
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
        "addressCountry": "IN"
      }
    },
    {
      "@type": "Service",
      "@id": "https://caretab.ai/service/doctor-consultation-at-home/#service",
      "name": "Doctor Consultation at Home",
      "description": "Professional doctor consultation services at home for routine checkups, chronic disease management, elderly care, post-hospitalization follow-ups, and personalized medical guidance.",
      "serviceType": "Doctor Consultation at Home",
      "provider": {
        "@id": "https://caretab.ai/#medicalbusiness"
      },
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "url": "https://caretab.ai/service/doctor-consultation-at-home"
    },
    {
      "@type": "FAQPage",
      "@id": "https://caretab.ai/service/doctor-consultation-at-home/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a doctor consultation at home?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Doctor consultation at home allows qualified medical professionals to visit patients at their residence for diagnosis, treatment recommendations, and routine health assessments."
          }
        },
        {
          "@type": "Question",
          "name": "Who can benefit from home doctor visits?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Elderly individuals, patients with limited mobility, post-surgical patients, and people requiring regular medical monitoring can benefit from home doctor consultations."
          }
        },
        {
          "@type": "Question",
          "name": "Can doctors prescribe medications during a home visit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, licensed doctors can evaluate patients and provide prescriptions or treatment recommendations as medically appropriate."
          }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://caretab.ai/service/doctor-consultation-at-home/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://caretab.ai/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://caretab.ai/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Doctor Consultation at Home",
          "item": "https://caretab.ai/service/doctor-consultation-at-home"
        }
      ]
    }
  ]
}

          `,
                    }}
                />
            </Head>


            <div className="hero-section" id="inquirenow">
                <div className="">
                    <div className="hero-single doctorcarebanner bannerpad">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-md-12 col-lg-5">
                                    <div className="hero-content">
                                        {/* <br></br>
                                        <h6 className="hero-sub-title wow fadeInUp" data-delay=".25s">
                                            <i><img className="brandiconw" src="/assets/img/icon/brandicon.png" alt="" /></i> Doctor Consultation at Home
                                        </h6> */}

                                        <h1 className="hero-title wow fadeInRight" data-delay=".50s">
                                            Expert Doctors Always Within Your Reach
                                        </h1>

                                        <div className="hero-btn wow fadeInUp" data-delay="1s">
                                            <a href="tel:+91-7891-444-333" className="theme-btn btnc">Call for Consultation <i
                                                className="fas fa-arrow-right"></i></a>
                                        </div>
                                    </div>
                                </div>


                                <div class="col-lg-4 header-top-right"></div>
                                <div class="col-lg-3 header-top-right">
                                    <div class="bannerform align-items-center">
                                        <div class="quote-header">
                                            {/* <h4>Book an appointment with our expert</h4> */}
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
                                                            <input type="text" name="phone" id="phone" class="form-control" maxlength="13" minlength="10" pattern="[0-9]*" placeholder="Phone No." required />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="col-md-12">
                                                    <div class="form-group">
                                                        <div class="form-icon servicesl">
                                                            <i class="far fa-pencil"></i>
                                                            <select class="form-control" name="service" id="service" className="service" required>
                                                                <option value="Nursing Care At Home">Nursing Care At Home</option>
                                                                <option value="Doctor Consultation at Home" selected>Doctor Consultation at Home</option>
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

            <div class="video-area pb-100 pt-50">
                <div class="container">
                    <div class="row align-items-center">
                        <div class="col-lg-6">
                            <div class="video-info wow fadeInUp" data-wow-delay=".25s">
                                <div class="site-heading mb-0">
                                    <h2 class="site-title">Get Quality <span>Medical Care,</span> Without the Hospital Visit </h2>
                                    <p className="text-justify">
                                        At CareTAB.ai, we believe healthcare doesn’t always need a hospital visit. With our team of experienced doctors and nurses, supported by advanced technology, we bring quality medical care to your doorstep.
                                    </p>
                                </div>
                                <a href="tel:+91-7891-444-333" class="theme-btn mt-30">Call for Care <i class="fas fa-arrow-right"></i></a>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <div class="video-content wow fadeInRight nursingbg1" data-wow-delay=".25s">
                                <a class="play-btn" href="#">
                                    <i class="fas fa-play"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="living-option pt-60 pb-60">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-6 mx-auto">
                            <div class="site-heading text-center">
                                {/* <span class="site-title-tagline"><i class="far fa-house-chimney-heart"></i> Living Options</span> */}
                                <h2 class="site-title">Our <span>Services</span></h2>
                            </div>
                        </div>
                    </div>

                    <div class="row g-4 slpadding ">
                        <div className="col-sm-6">
                            <div class="blog-item wow fadeInUp" data-wow-delay=".25s">
                                <div class="blog-item-img">
                                    <img src="/assets/img/doctors/Appointment-Based-Online-Doctor.jpg" alt="" />
                                </div>
                                <div class="blog-item-info">
                                    <div class="blog-item-meta">
                                        <h3 class="blog-title">
                                            <a href="#">Appointment-Based Online Doctor Consultation</a>
                                        </h3>
                                    </div>
                                    <p>
                                        Schedule an appointment-based online doctor consultation to discuss symptoms, review reports, and get prescriptions without stepping out.
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* <div class="blog-item wow fadeInUp" data-wow-delay=".25s">
                                <div class="blog-item-img">
                                    <img src="/assets/img/living/02.jpg" alt=""/>
                                </div>
                                <div class="blog-item-info">
                                    <div class="blog-item-meta">
                                        <h4 class="blog-title">
                                            <a href="#">24/7 Emergency Consultations</a>
                                        </h4>
                                    </div>
                                    <p>
                                        Health issues don’t wait, and neither do we. Our doctors are available round the clock to provide immediate medical guidance in emergencies.
                                    </p>
                                </div>
                            </div> */}
                        <div className="col-sm-6">
                            <div class="blog-item wow fadeInUp" data-wow-delay=".25s">
                                <div class="blog-item-img">
                                    <img src="/assets/img/doctors/Home-Visit-by-Doctors.jpg" alt="" />
                                </div>
                                <div class="blog-item-info">
                                    <div class="blog-item-meta">
                                        <h3 class="blog-title">
                                            <a href="#">Home Visit by Doctors (On-Demand)</a>
                                        </h3>
                                    </div>
                                    <p>
                                        Whether it’s routine check-ups, follow-ups, or personal medical attention, our doctors can come directly to your home, on your schedule.
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* <div class="blog-item wow fadeInUp" data-wow-delay=".25s">
                                <div class="blog-item-img">
                                    <img src="/assets/img/living/01.jpg" alt=""/>
                                </div>
                                <div class="blog-item-info">
                                    <div class="blog-item-meta">
                                        <h4 class="blog-title">
                                            <a href="#">Book. Connect. Consult. All from home.</a>
                                        </h4>
                                    </div>
                                    <p>
                                        Consult expert doctors from home—book a tele or video appointment to discuss symptoms, review reports, and get prescriptions, all without stepping out.
                                    </p>
                                </div>
                            </div>
                            <div class="blog-item wow fadeInUp" data-wow-delay=".25s">
                                <div class="blog-item-img">
                                    <img src="/assets/img/living/02.jpg" alt=""/>
                                </div>
                                <div class="blog-item-info">
                                    <div class="blog-item-meta">
                                        <h4 class="blog-title">
                                            <a href="#">24/7 Emergency Consultations</a>
                                        </h4>
                                    </div>
                                    <p>
                                        Health issues don’t wait, and neither do we. Our doctors are available round the clock to provide immediate medical guidance in emergencies.
                                    </p>
                                </div>
                            </div>
                            <div class="blog-item wow fadeInUp" data-wow-delay=".25s">
                                <div class="blog-item-img">
                                    <img src="/assets/img/living/03.jpg" alt=""/>
                                </div>
                                <div class="blog-item-info">
                                    <div class="blog-item-meta">
                                        <h4 class="blog-title">
                                            <a href="#">Home Visit by Doctors (On-Demand)</a>
                                        </h4>
                                    </div>
                                    <p>
                                        Whether it’s routine check-ups, follow-ups, or personal medical attention, our doctors can come directly to your home, on your schedule.
                                    </p>
                                </div>
                            </div> */}



                    </div>
                </div>
            </div>


            <div class="choose-area typesofnursing pt-60 pb-80">
                <img className="imgdest" src="/assets/img/nursingcare/comix.png" alt="" />
                <div class="container">
                    <div class="row">
                        <div class="col-lg-7">
                            <div class="site-heading mb-0">
                                {/* <span class="site-title-tagline"><i class=""><img class="brandiconw" src="/assets/img/icon/brandicon.png" alt="" /></i> Types of Nursing Care We Provide</span> */}
                                <h2 class="site-title">Specializations <span>Available</span></h2>
                                <p>
                                    Our network of doctors covers a wide range of specialties, ensuring comprehensive care for your health needs:
                                </p>
                            </div>
                            <div class="choose-content wow fadeInUp" data-wow-delay=".25s">
                                <div class="choose-content-wrap">
                                    <div class="row g-3 nursingiconbox">
                                        <div class="col-sm-6">
                                            <div class="choose-item text-center wow fadeInUp" data-wow-delay=".25s">
                                                <div class="nursing-icon">
                                                    <img src="/assets/img/nursingcare/icon/General Medicine.svg" alt="" />
                                                </div>
                                                <div class="choose-item-info">
                                                    <h3>General Medicine</h3>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-sm-6">
                                            <div class="choose-item text-center wow fadeInUp" data-wow-delay=".25s">
                                                <div class="nursing-icon">
                                                    <img src="/assets/img/nursingcare/icon/Critical Care.svg" alt="" />
                                                </div>
                                                <div class="choose-item-info">
                                                    <h3>Critical Care </h3>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-5">
                            <div class="choose-img wow fadeInRight" data-wow-delay=".25s">
                                <img src="/assets/img/doctors/Specializations-available.jpg" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>




            <div class="video-area pb-100 pt-50">
                <div class="container">
                    <div class="row align-items-center">
                        <div class="col-lg-6">
                            <img className="bredius img100" src="/assets/img/doctors/Why-Choose-Care-Tab.jpg" alt="" />
                        </div>

                        <div class="col-lg-6">
                            <div class="video-info wow fadeInUp insidep" data-wow-delay=".25s">
                                <div class="site-heading mb-0">
                                    <h2 class="site-title">Why Choose <span>CareTAB.ai?</span></h2>
                                    <br></br>
                                </div>
                                <div class="feature-content">
                                    <ul class="listicon">
                                        <li>
                                            <img src="/assets/img/icon/listicon.png" />
                                            <p>Certified & qualified doctors</p>
                                        </li>
                                        <li>
                                            <img src="/assets/img/icon/listicon.png" />
                                            <p>Accessible medical services beyond hospital walls</p>
                                        </li>
                                        <li>
                                            <img src="/assets/img/icon/listicon.png" />
                                            <p>Comfort, convenience & trusted care at home</p>
                                        </li>
                                        <li>
                                            <img src="/assets/img/icon/listicon.png" />
                                            <p>Online doctor consultation available on demand</p>
                                        </li>
                                        <li>
                                            <img src="/assets/img/icon/listicon.png" />
                                            <p>Exclusive partnership with leading hospitals and consultant-specialists</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* <!-- related blog slider --> */}
            <RelatedBlogs posts={relatedPosts} />

            <div class="cta-area">
                <div class="container">
                    <div class="cta-wrap rounded-5 w-100">
                        <div class="col-lg-7 mx-auto">
                            <div class="cta-content">
                                <h2>Your Doctor is Just One Call Away!</h2>
                                <p>
                                    Getting medical help is now as simple as making a call. With CareTAB.ai, expert care is always within reach, whether it’s online or at your doorstep.
                                </p>
                                <a href="#" class="theme-btn">Call us now for a consultation<i class="fas fa-arrow-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* <!-- faq area --> */}
            <div class="faq-area pt-100">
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
                                <div class="accordion-item">
                                    <h2 class="accordion-header" id="headingOne">
                                        <button class="accordion-button" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                            <span><i class="far fa-question"></i></span> How do I book an online doctor consultation at home?
                                        </button>
                                    </h2>
                                    <div id="collapseOne" class="accordion-collapse collapse show"
                                        aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                        <div class="accordion-body">
                                            You can book online doctor consultation by simply calling our helpline or filling out the online request form. Our team will connect you with the right doctor as per your needs.
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h2 class="accordion-header" id="headingTwo">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                            <span><i class="far fa-question"></i></span> Do you provide both teleconsultations and home visits?
                                        </button>
                                    </h2>
                                    <div id="collapseTwo" class="accordion-collapse collapse" aria-labelledby="headingTwo"
                                        data-bs-parent="#accordionExample">
                                        <div class="accordion-body">
                                            <p>Yes. We offer secure online doctor consultations for convenience, and if required, our doctors can also visit your home for emergencies or in-person assessments.</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h2 class="accordion-header" id="headingThree">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#collapseThree" aria-expanded="false"
                                            aria-controls="collapseThree">
                                            <span><i class="far fa-question"></i></span> Are online doctor consultation services available 24/7?
                                        </button>
                                    </h2>
                                    <div id="collapseThree" class="accordion-collapse collapse"
                                        aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                        <div class="accordion-body">
                                            <p>Absolutely. We provide round-the-clock online doctor consultation and home visits to ensure you receive timely care whenever needed.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- faq area end --> */}





        </>
    );
}
