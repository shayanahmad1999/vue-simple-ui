<template>
    <div class="about">
        <div class="about-header">
            <h1 class="page-title">About Us</h1>
            <p class="page-subtitle">Learn more about our company and mission</p>
        </div>

        <div class="about-content">
            <div class="about-section">
                <div class="content-wrapper">
                    <div class="text-content">
                        <h2>Our Story</h2>
                        <p>
                            Founded in 2024, we are a passionate team dedicated to creating amazing web experiences
                            using modern technologies like Vue.js. Our journey began with a simple idea: to make
                            web development more accessible and enjoyable for everyone.
                        </p>
                        <p>
                            We believe in the power of clean code, beautiful design, and user-centered development.
                            Every project we undertake is crafted with attention to detail and a commitment to
                            excellence.
                        </p>
                    </div>
                    <div class="image-placeholder">
                        <div class="placeholder-icon">🏢</div>
                        <p>Company Image</p>
                    </div>
                </div>
            </div>

            <div class="about-section alternate">
                <div class="content-wrapper">
                    <div class="image-placeholder">
                        <div class="placeholder-icon">🎯</div>
                        <p>Mission Image</p>
                    </div>
                    <div class="text-content">
                        <h2>Our Mission</h2>
                        <p>
                            To empower developers and businesses with cutting-edge web solutions that are not only
                            functional but also delightful to use. We strive to bridge the gap between complex
                            technology and intuitive user experiences.
                        </p>
                        <p>
                            Through continuous learning and innovation, we aim to stay at the forefront of web
                            development trends and best practices.
                        </p>
                    </div>
                </div>
            </div>

            <div class="team-section">
                <h2>Meet Our Team</h2>
                <div class="team-grid">
                    <div class="team-member">
                        <div class="member-avatar">👨‍💻</div>
                        <h3>John Doe</h3>
                        <p class="member-role">Frontend Developer</p>
                        <p class="member-bio">Specializes in Vue.js and modern JavaScript frameworks</p>
                    </div>
                    <div class="team-member">
                        <div class="member-avatar">👩‍💻</div>
                        <h3>Jane Smith</h3>
                        <p class="member-role">UI/UX Designer</p>
                        <p class="member-bio">Creates beautiful and intuitive user interfaces</p>
                    </div>
                    <div class="team-member">
                        <div class="member-avatar">👨‍💼</div>
                        <h3>Mike Johnson</h3>
                        <p class="member-role">Project Manager</p>
                        <p class="member-bio">Ensures projects are delivered on time and within scope</p>
                    </div>
                </div>
            </div>

            <div class="contact-section">
                <h2>Get In Touch</h2>
                <p>Ready to work with us? We'd love to hear from you!</p>
                <div class="contact-info">
                    <div class="contact-item">
                        <span class="contact-icon">📧</span>
                        <span>contact@example.com</span>
                    </div>
                    <div class="contact-item">
                        <span class="contact-icon">📞</span>
                        <span>+1 (555) 123-4567</span>
                    </div>
                    <div class="contact-item">
                        <span class="contact-icon">📍</span>
                        <span>123 Web Street, Tech City, TC 12345</span>
                    </div>
                </div>
                <router-link to="/" class="btn btn-primary">Back to Home</router-link>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'

// Reactive data
const companyStats = reactive({
    founded: '2024',
    projects: '50+',
    clients: '25+'
})

// Component lifecycle hook
onMounted(() => {
    console.log('About component mounted')
})
</script>

<style scoped>
.about {
    padding: 0;
    margin: 0;
}

.about-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    text-align: center;
    padding: 80px 20px;
}

.page-title {
    font-size: 3rem;
    font-weight: bold;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.page-subtitle {
    font-size: 1.2rem;
    opacity: 0.9;
    max-width: 600px;
    margin: 0 auto;
}

.about-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.about-section {
    padding: 80px 0;
}

.about-section.alternate {
    background-color: #f8f9fa;
    margin: 0 -20px;
    padding: 80px 20px;
}

.content-wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
}

.alternate .content-wrapper {
    grid-template-columns: 1fr 1fr;
}

.text-content h2 {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
    color: #333;
}

.text-content p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #666;
    margin-bottom: 1.5rem;
}

.image-placeholder {
    background: #e9ecef;
    border-radius: 15px;
    padding: 3rem;
    text-align: center;
    min-height: 300px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.placeholder-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
}

.image-placeholder p {
    color: #6c757d;
    font-weight: 600;
}

.team-section {
    padding: 80px 0;
    text-align: center;
}

.team-section h2 {
    font-size: 2.5rem;
    margin-bottom: 3rem;
    color: #333;
}

.team-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
}

.team-member {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
}

.team-member:hover {
    transform: translateY(-5px);
}

.member-avatar {
    font-size: 4rem;
    margin-bottom: 1rem;
}

.team-member h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: #333;
}

.member-role {
    color: #667eea;
    font-weight: 600;
    margin-bottom: 1rem;
}

.member-bio {
    color: #666;
    line-height: 1.6;
}

.contact-section {
    background: #f8f9fa;
    margin: 0 -20px;
    padding: 80px 20px;
    text-align: center;
}

.contact-section h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: #333;
}

.contact-section>p {
    font-size: 1.2rem;
    color: #666;
    margin-bottom: 2rem;
}

.contact-info {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
}

.contact-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.1rem;
    color: #333;
}

.contact-icon {
    font-size: 1.2rem;
}

.btn {
    padding: 12px 30px;
    font-size: 1.1rem;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
    transition: all 0.3s ease;
    font-weight: 600;
    margin-top: 1rem;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

@media (max-width: 768px) {
    .page-title {
        font-size: 2.5rem;
    }

    .content-wrapper {
        grid-template-columns: 1fr;
        gap: 2rem;
    }

    .contact-info {
        flex-direction: column;
        gap: 1rem;
    }

    .team-grid {
        grid-template-columns: 1fr;
    }
}
</style>
