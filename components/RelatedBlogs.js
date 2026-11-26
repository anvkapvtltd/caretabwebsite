import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";

// Service pages ke neeche related blogs ka slider (desktop par ek baar me 4 blogs)
export default function RelatedBlogs({ posts = [] }) {
    if (!posts.length) return null;

    const settings = {
        dots: true,
        arrows: true,
        infinite: posts.length > 4,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 3, infinite: posts.length > 3 } },
            { breakpoint: 992, settings: { slidesToShow: 2, infinite: posts.length > 2 } },
            { breakpoint: 576, settings: { slidesToShow: 1, infinite: posts.length > 1 } },
        ],
    };

    return (
        <div className="blog-area py-20 related-blog-slider mb-10">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 mx-auto">
                        <div className="site-heading text-center wow fadeInDown" data-wow-delay=".25s">
                            <span className="site-title-tagline"><i className="far"><img className="brandiconw" src="/assets/img/icon/brandicon.png" alt="" /></i> Our Blog</span>
                            {/* <h2 className="site-title"> <span>Blogs</span></h2> */}
                        </div>
                    </div>
                </div>

                <Slider {...settings}>
                    {posts.map((post) => (
                        <div key={post.id} className="related-blog-slide">
                            <div className="blog-item">
                                <div className="blog-item-img">
                                    <Link href={`/blogs/${post.slug}`}>
                                        <Image
                                            src={post.image}
                                            width={500}
                                            height={350}
                                            className="img-fluid"
                                            alt={post.title.replace(/<[^>]+>/g, "") || "Blog Image"}
                                        />
                                    </Link>
                                    <div className="blog-date">
                                        {new Date(post.date).toLocaleDateString("en-US", {
                                            month: "long",
                                            day: "2-digit",
                                            year: "numeric",
                                        })}
                                    </div>
                                </div>
                                <div className="blog-item-info">

                                    <h4 className="blog-title">
                                        <Link href={`/blogs/${post.slug}`}><div dangerouslySetInnerHTML={{ __html: post.title }} /></Link>
                                    </h4>
                                    {/* <div className="blog-excerpt" dangerouslySetInnerHTML={{ __html: post.excerpt.replace(/<[^>]+>/g, "").split(" ").slice(0, 14).join(" ") }}></div> */}
                                    <Link className="theme-btn" href={`/blogs/${post.slug}`}>Read More<i className="fas fa-arrow-right"></i></Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>

            <style jsx>{`
                /* ---------- Sab cards same height ---------- */
                .related-blog-slider :global(.slick-list) {
                    margin: 0 -12px;
                    padding: 10px 0 20px;
                }
                .related-blog-slider :global(.slick-track) {
                    display: flex !important;
                }
                .related-blog-slider :global(.slick-slide) {
                    height: auto !important;
                    display: flex !important;
                }
                .related-blog-slider :global(.slick-slide > div) {
                    display: flex;
                    width: 100%;
                }
                .related-blog-slide {
                    padding: 0 12px;
                    display: flex !important;
                    width: 100%;
                }
                .related-blog-slide :global(.blog-item) {
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    height: 100%;
                    margin-bottom: 0;
                }
                .related-blog-slide :global(.blog-item-img img) {
                    width: 100%;
                    height: 200px;
                    object-fit: cover;
                }
                .related-blog-slide :global(.blog-item-info) {
                    display: flex;
                    flex-direction: column;
                    flex: 1;
                }
                /* Title 2 line aur text 3 line tak, taaki har card ka content barabar rahe */
                .related-blog-slide :global(.blog-title) {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    min-height: 2.6em;
                }
                .related-blog-slide :global(.blog-excerpt) {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    margin-bottom: 20px;
                }
                .related-blog-slide :global(.theme-btn) {
                    margin-top: auto;
                    align-self: flex-start;
                }

                /* ---------- Dots (site ki purani slick-dots CSS reset) ---------- */
                .related-blog-slider :global(.slick-dots) {
                    position: static;
                    display: flex !important;
                    justify-content: center;
                    align-items: center;
                    gap: 8px;
                    margin: 25px 0 0;
                    padding: 0;
                }
                .related-blog-slider :global(.slick-dots li) {
                    width: auto;
                    height: auto;
                    margin: 0;
                    padding: 0;
                }
                .related-blog-slider :global(.slick-dots li button) {
                    display: block;
                    width: 10px;
                    height: 10px;
                    padding: 0;
                    margin: 0;
                    border: 0;
                    border-radius: 50%;
                    background: #cfd8e3;
                    font-size: 0;
                    transition: all 0.3s ease;
                }
                .related-blog-slider :global(.slick-dots li button:before) {
                    display: none;
                    content: none;
                }
                .related-blog-slider :global(.slick-dots li.slick-active button) {
                    width: 28px;
                    border-radius: 10px;
                    background: #e31e24;
                }
                .related-blog-slider :global(.slick-prev),
                .related-blog-slider :global(.slick-next) {
                    z-index: 2;
                }
                .related-blog-slider :global(.slick-prev) {
                    left: -30px;
                }
                .related-blog-slider :global(.slick-next) {
                    right: -30px;
                }
                .related-blog-slider :global(.slick-prev:before),
                .related-blog-slider :global(.slick-next:before) {
                    color: #333;
                }
            `}</style>
        </div>
    );
}
