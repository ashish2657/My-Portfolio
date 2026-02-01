const root = document.getElementById('root');

// --- 1. DATA ---
const profileData = {
    name: "Ashish Nawani",
    role: "JavaScript Learner",
    image: "pp.jpeg",

    aboutLong:
        "My name is Ashish Nawani, and I am a student with a strong interest in web development and programming. I enjoy building clean, functional, and user-friendly websites while continuously improving my skills through practice and real projects. Based in Ajmer, Rajasthan, I believe consistent learning and hands-on experience are the keys to growth. My goal is to become a skilled developer and create reliable, visually appealing digital solutions.",

    education: [
        { school: "H.K.H Public School", years: "2008 – 2024" },
        { school: "Dezyne Ecole College", years: "2024 – 2027" }
    ],

    experience: [
        "Built responsive websites using HTML, CSS & JavaScript",
        "Built projects in JAVA",
        "Created interactive AI Agent",
        "Practiced GitHub version control"
    ],

    projects: [
        {
            title: "Rajasthan Tourism",
            desc: "A website which shows glory of Rajasthan built using HTML & CSS.",
            tech: ["HTML", "CSS"],
            link:"https://github.com/ashish2657/rajasthan-project-html"
        },
        {
            title: "YOGA & MED",
            desc: "Website for importance & awareness about Yoga.",
            tech: ["HTML", "CSS"],
            link:"https://github.com/ashish2657/Yoga-med.-website"
        },
        {
            title: "Linklist Projects",
            desc: "A collection of small linked practice projects.",
            tech: ["C++"],
            link:"https://github.com/ashish2657/CPP_Projects"
        },
        {
            title: "Ascii Project",
            desc: "A collection of small ASCII practice projects.",
            tech: [ "Java"],
            link:"https://github.com/ashish2657/Java_Projects"
        },
        {
            title: "AI Agent",
            desc: "A custom AI agent.",
            tech: [ "n8n"],
            link:"https://github.com/ashish2657/AI-Agent-"
        }
    ],

    contact: {
        email: "ashishnawani2@gmail.com",
        phone: "+91 8209580988",
        location: "Ajmer, Rajasthan, India",
        github: "#",
        linkedin: "#",
        instagram: "#"
    }
};

let isDark = false;

// --- 2. STYLES ---
const injectStyles = () => {
    const styleTag = document.getElementById('dynamic-styles') || document.createElement('style');
    styleTag.id = 'dynamic-styles';

    styleTag.innerHTML = `
    /* ===== CONTACT SECTION (NEW DESIGN) ===== */
.contact-wrapper {
    display: flex;
    background: #d9c29f;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 15px 40px rgba(0,0,0,0.15);
}

.contact-left {
    background: #6b1a2b;
    color: white;
    padding: 50px 40px;
    width: 35%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.contact-left h3 {
    margin-top: 0;
    font-size: 1.6rem;
}

.contact-left p {
    margin: 15px 0;
    font-size: 0.95rem;
}

.contact-social {
    display: flex;
    gap: 14px;
    margin-top: 30px;
}


.contact-right {
    padding: 50px;
    width: 65%;
}

.contact-right h2 {
    margin-top: 0;
    font-size: 2rem;
}

.contact-right input,
.contact-right textarea {
    width: 100%;
    padding: 14px 18px;
    margin-bottom: 20px;
    border-radius: 6px;
    border: none;
    font-size: 1rem;
}

.contact-right textarea {
    height: 150px;
    resize: none;
}

.contact-btn {
    background: #26030a;
    color: white;
    border: none;
    padding: 12px 35px;
    border-radius: 25px;
    cursor: pointer;
    font-weight: bold;
    letter-spacing: 1px;
}

@media (max-width: 900px) {
    .contact-wrapper {
        flex-direction: column;
    }
    .contact-left,
    .contact-right {
        width: 100%;
    }
}

        :root {
            --bg: ${isDark ? '#431d1d' : '#f5efe6'};
            --text: ${isDark ? '#0b0603f9' : '#000000'};
            --nav-bg: #7a0019;
            --nav-text: #f8fafc;
            --accent: #475569;
            --card: ${isDark ? '#434344' : '#ffffff'};
            --about-box: #d4c3a3;
            --about-text: #4a0404;
        }

        * { box-sizing: border-box; scroll-behavior: smooth; }

        body {
            margin: 0;
            font-family: 'Plus Jakarta Sans', sans-serif;
            background: var(--bg);
            color: var(--text);
            transition: 0.4s;
        }

        nav {
            position: fixed;
            top: 0;
            width: 100%;
            background: var(--nav-bg);
            padding: 15px 10%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            z-index: 1000;
        }
            nav strong {
    color: white;
}


        nav a {
            color: white;
            text-decoration: none;
            margin: 0 10px;
            font-weight: 600;
            font-size: 0.85rem;
        }

        .theme-toggle {
            border: 1px solid white;
            background: transparent;
            color: white;
            padding: 4px 12px;
            cursor: pointer;
        }

        .container {
            max-width: 1100px;
            margin: auto;
            padding: 0 25px;
        }

        section {
            padding: 100px 0 40px;
            ;
        }

        .hero-wrapper {
    display: flex;
    flex-direction: column;   /* 👈 makes content vertical */
    align-items: center;      /* 👈 centers horizontally */
    text-align: center;
    gap: 18px;
}
    .profile-img {
    width: 240px;
    height: 280px;
    object-fit: cover;

    border-radius: 18px;
    border: 6px solid #7a0019;
    box-shadow: 0 18px 40px rgba(122, 0, 25, 0.35);

    transition: transform 0.4s ease;
}

.profile-img:hover {
    transform: translateY(-6px);
}


        .section-header {
            background: var(--nav-bg);
            color: white;
            padding: 10px 30px;
            margin-bottom: 40px;
            display: inline-block;
            font-weight: 700;
        }

        /* ABOUT BOXES */
        .about-boxes {
            display: flex;
            gap: 40px;
            margin-top: 40px;
            flex-wrap: wrap;
        }

        .about-box {
            background: var(--about-box);
            color: var(--about-text);
            padding: 30px;
            border-radius: 18px;
            flex: 1;
            min-width: 280px;
        }

        /* PROJECTS */
        .project-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
        }

        .card {
            background: var(--card);
            padding: 30px;
            border: 1px solid #ddd;
        }
            /* ===== PROJECT CARD WITH VIEW BUTTON ===== */
.project-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

.project-info {
    flex: 1;
}

.project-action {
    display: flex;
    align-items: center;
}

/* VIEW BUTTON */
.view-btn {
    padding: 8px 18px;
    border-radius: 20px;
    background: #7a0019;
    color: #ffffff;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    white-space: nowrap;

    transition: all 0.3s ease;
}

.view-btn:hover {
    background: #4a0404;
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(122, 0, 25, 0.4);
}


        .contact-box {
            border: 2px solid var(--nav-bg);
            padding: 40px;
            text-align: center;
        }
          /* ===== CURVED FOOTER (SAFE VERSION) ===== */
.footer {
    position: relative;
    background: #d6c09a;
    padding: 20px 0px 0px;   /* ⬇ content comes up */
    text-align: center;
    margin-top: 40px;        /* ⬇ footer closer to section */
}

.footer::before {
    content: "";
    position: absolute;
    top: -40px;              /* ⬇ curve pulled down */
    left: 0;
    width: 100%;
    height: 70px;           /* ⬇ curve made smaller */
    background: #d6c09a;
    border-radius: 70% 70% 0 0;
}

.footer-content {
    position: relative;
    z-index: 1;
}

.footer h2 {
    margin: 5px;
    font-size: 2.2rem;
    color: #4a0404;
}

.footer p {
    max-width: 500px;
    margin: 16px auto 20px;
    font-size: 1rem;
    color: #4a0404;
}

.footer-links {
    display: flex;
    justify-content: center;
    gap: 15px;
    margin: 10px 0;
    font-weight: 600;
    color: #4a0404;
}

.footer-social {
    display: flex;
    justify-content: center;
    gap: 18px;
    margin: 20px 0;
}

/* ===== FOOTER SOCIAL ICONS ===== */
.social-icons {
    display: flex;
    justify-content: center;
    gap: 18px;
    margin: 20px 0;
}

.social-icons a {
    width: 38px;
    height: 38px;
    background: #7a0019;
    color: #ffffff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;

    transition: all 0.3s ease;
}

.social-icons a i {
    font-size: 1.2rem;
    transition: transform 0.3s ease;
}

/* 🔥 HOVER POP EFFECT */
.social-icons a:hover {
    background: #c44040;
    transform: translateY(-6px) scale(1.15);
    box-shadow: 0 10px 22px rgba(7, 3, 3, 0.6);
}

.social-icons a:hover i {
    transform: rotate(10deg) scale(1.2);
}


.footer-bottom {
    margin-top: 10px;
    font-size: 1rem;
    color: #7a0019;
}
    /* ===== EXPERIENCE / SKILLS SECTION ===== */
.experience-section {
    padding: 80px 0 60px;
    text-align: center;
}

.experience-section h2 {
    font-size: 2.2rem;
    margin-bottom: 50px;
    color: #4a0404;
}

.experience-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 30px;
    max-width: 1100px;
    margin: auto;
}

.experience-card {
    background: #d6c09a;
    border-radius: 20px;
    padding: 30px 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    transition: all 0.3s ease;
    cursor:pointer;
}
    .experience-card:hover {
    transform: translateY(-12px) scale(1.05);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.25);
    background: #e3cfac; /* slightly lighter beige */
}


.experience-icon {
    font-size: 2.8rem;
    color: #7a0019;
    margin-bottom: 15px;
    transition: transform 0.3s ease;
}
    .experience-card:hover .experience-icon {
    transform: scale(1.2) rotate(5deg);
}


.experience-card p {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 600;
    color: #4a0404;
}

/* RESPONSIVE */
@media (max-width: 900px) {
    .experience-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 500px) {
    .experience-grid {
        grid-template-columns: 1fr;
    }
}
    /* ===== HERO TRENDY CENTERED STYLE ===== */
.hero-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 18px;
}

/* Profile Image */
.profile-img {
    width: 240px;
    height: 280px;
    object-fit: cover;
    border-radius: 18px;
    border: 6px solid #7a0019;
    box-shadow: 0 18px 40px rgba(122, 0, 25, 0.35);
    transition: transform 0.4s ease;
}

.profile-img:hover {
    transform: translateY(-6px);
}

/* Name & Role */
#home h1 {
    font-size: 3.2rem;
    font-weight: 700;
    letter-spacing: 1.5px;
    margin: 0;
}

#home h2 {
    font-size: 1.2rem;
    font-weight: 500;
    color: #7a0019;
    margin-top: 6px;
}

/* Optional one-liner */
.hero-tagline {
    margin-top: 10px;
    font-size: 0.95rem;
    opacity: 0.8;
}


  
    `;

    if (!document.getElementById('dynamic-styles')) {
        document.head.appendChild(styleTag);
    }
    
    
};


// --- 3. RENDER ---
function render() {
    injectStyles();

    root.innerHTML = `
        <nav>
            <strong>ASHISH NAWANI</strong>
            <div>
                <a href="#home">HOME</a>
                <a href="#about">ABOUT</a>
                <a href="#projects">PROJECTS</a>
                <a href="#contact">CONTACT</a>
                <button class="theme-toggle" onclick="toggleTheme()">
                    ${isDark ? 'LIGHT' : 'DARK'}
                </button>
            </div>
        </nav>

        <div class="container">
            <section id="home">
                <div class="hero-wrapper">
                    <div>
                        <h1>${profileData.name}</h1>
                        <h2>${profileData.role}</h2>
                        <p class="hero-tagline">Building clean & modern web experiences</p>
                    </div>
                    <img src="${profileData.image}" class="profile-img">
                </div>
            </section>

            <section id="about">
                <div class="section-header">01 // ABOUT</div>
                <p style="max-width:900px; line-height:2;">${profileData.aboutLong}</p>

                <div class="about-boxes">
                    <div class="about-box">
                        <h3>Education</h3>
                        ${profileData.education.map(e =>
                            `<p><b>${e.school}</b><br>${e.years}</p>`
                        ).join("")}
                    </div>

                    <div class="about-box">
                        <h3>Experience</h3>
                        <ul>
                            ${profileData.experience.map(i => `<li>${i}</li>`).join("")}
                        </ul>
                    </div>
                </div>
            </section>
            <section class="experience-section">
    <h2>My Experience</h2>

    <div class="experience-grid">
        <div class="experience-card">
            <div class="experience-icon">⌨️</div>
            <p>HTML</p>
        </div>

        <div class="experience-card">
            <div class="experience-icon">🎨</div>
            <p>CSS</p>
        </div>

        <div class="experience-card">
            <div class="experience-icon">JS</div>
            <p>JavaScript</p>
        </div>

        <div class="experience-card">
            <div class="experience-icon">🗄️</div>
            <p>SQL</p>
        </div>

        <div class="experience-card">
            <div class="experience-icon">☕</div>
            <p>Java</p>
        </div>

        <div class="experience-card">
            <div class="experience-icon">C</div>
            <p>C, C++</p>
        </div>
    </div>
</section>


            <section id="projects">
    <div class="section-header">02 // PROJECTS</div>

    <div class="project-grid">
        ${profileData.projects.map(p => `
            <div class="card project-card">
                <div class="project-info">
                    <h3>${p.title}</h3>
                    <p>${p.desc}</p>
                    <small>${p.tech.join(" / ")}</small>
                </div>

                <div class="project-action">
                    <a href="${p.link}" target="_blank" class="view-btn">
                        View →
                    </a>
                </div>
            </div>
        `).join("")}
    </div>
</section>


            <section id="contact">
    <div class="section-header">03 // CONTACT</div>

    <div class="contact-wrapper">

        <!-- LEFT PANEL -->
        <div class="contact-left">
            <div>
                <h3>Contact Us</h3>
                <p>📍 ${profileData.contact.location}</p>
                <p>✉ ${profileData.contact.email}</p>
                <p>📞 ${profileData.contact.phone}</p>
            </div>

            <div class="contact-social social-icons">
    <a href="https://instagram.com" target="_blank" class="instagram">
        <i class="fab fa-instagram"></i>
    </a>

    <a href="https://t.me" target="_blank" class="telegram">
        <i class="fab fa-telegram"></i>
    </a>

    <a href="https://github.com" target="_blank" class="github">
        <i class="fab fa-github"></i>
    </a>
</div>

        </div>

        <!-- RIGHT PANEL -->
        <div class="contact-right">
            <h2>Get in Touch</h2>
            <p>Feel free to drop us a line below!</p>

            <input type="text" id="contact-name" placeholder="Your Name">
<input type="email" id="contact-email" placeholder="Your Email">
<textarea id="contact-message" placeholder="Type your message here"></textarea>

<button class="contact-btn" onclick="sendMessage()">SEND</button>

<p id="contact-status" style="
    margin-top:15px;
    color:#2e7d32;
    font-weight:600;
    display:none;
">
    ✅ Message Sent Successfully
</p>

        </div>

    </div>
</section>

        </div>
        <footer class="footer">
    <div class="footer-content">
        <h2>AN</h2>
        <p>
            I focus on building responsive, scalable and user-friendly
            websites using modern web technologies.
        </p>

        <div class="footer-links">
            <span>Home</span>
            <span>About</span>
            <span>Projects</span>
            <span>Contact</span>
        </div>

        <div class="footer-social social-icons">
    <a href="https://instagram.com" target="_blank">
        <i class="fab fa-instagram"></i>
    </a>

    <a href="https://t.me" target="_blank">
        <i class="fab fa-telegram"></i>
    </a>

    <a href="https://github.com" target="_blank">
        <i class="fab fa-github"></i>
    </a>
</div>


        <div class="footer-bottom">
            Dezyne Ecole College <br>
            © 2026 Ashish Nawani | All Rights Reserved
        </div>
    </div>
</footer>

        
    `;
}

window.toggleTheme = () => {
    isDark = !isDark;
    render();
};
window.sendMessage = () => {
    const name = document.getElementById("contact-name");
    const email = document.getElementById("contact-email");
    const message = document.getElementById("contact-message");
    const status = document.getElementById("contact-status");

    // Simple validation
    if (!name.value || !email.value || !message.value) {
        alert("Please fill all fields");
        return;
    }

    // Clear inputs
    name.value = "";
    email.value = "";
    message.value = "";

    // Show success message
    status.style.display = "block";

    // Hide message after 2.5 seconds
    setTimeout(() => {
        status.style.display = "none";
    }, 2500);
};


render();
