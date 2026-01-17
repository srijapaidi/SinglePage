import React from 'react'
import "./../Styles/HomePage.css"

function HomePage() {
    return (
        <div>

            {/* HEADER / HERO SECTION */}
            <header className="hero">
                <img
                    src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
                    alt="Car Hero"
                    className="hero-image" />
                <div className="hero-text">
                    <h1>Premium Car Services</h1>
                    <p>Comfort, Safety & Reliability</p>
                </div>
            </header>

            {/* IMAGE GALLERY SECTION */}
            <section className="section">
                <h2>Our Car Collection</h2>
                <div className="grid">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div className="card" key={index}>
                            <img
                                src={`https://picsum.photos/400/300?random=${index + 1}`}
                                alt="Car" />
                            <p>Car Model {index + 1}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* LOCATIONS SECTION */}
            <section className="section">
                <h2>Our Locations</h2>
                <div className="grid">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div className="card" key={index}>
                            <img
                                src={`https://picsum.photos/400/300?random=${index + 10}`}
                                alt="Location" />
                            <p>Location {index + 1}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* FOOTER */}
            <footer className="footer">
                <div className="footer-content">
                    <p>
                        📞 Contact: <a href="tel:+919876543210">+91 98765 43210</a>
                    </p>
                    <p>
                        📍 Address: 123, Main Road, Hyderabad, India
                    </p>
                    <div className="social-links">
                        <a
                            href="https://wa.me/919876543210"
                            target="_blank"
                            rel="noreferrer"
                        >
                            WhatsApp
                        </a>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Instagram
                        </a>
                    </div>
                </div>
            </footer>

        </div>
    )
}

export default HomePage
