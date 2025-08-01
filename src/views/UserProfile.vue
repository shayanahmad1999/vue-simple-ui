<template>
    <div class="user-profile">
        <div class="profile-header">
            <div class="profile-avatar">
                <div class="avatar-placeholder">{{ userInitials }}</div>
            </div>
            <div class="profile-info">
                <h1 class="profile-name">{{ userData.name }}</h1>
                <p class="profile-role">{{ userData.role }}</p>
                <p class="profile-id">User ID: {{ $route.params.id }}</p>
            </div>
        </div>

        <div class="profile-content">
            <div class="profile-section">
                <h2>About</h2>
                <p>{{ userData.bio }}</p>
            </div>

            <div class="profile-section">
                <h2>Contact Information</h2>
                <div class="contact-grid">
                    <div class="contact-item">
                        <span class="contact-label">Email:</span>
                        <span class="contact-value">{{ userData.email }}</span>
                    </div>
                    <div class="contact-item">
                        <span class="contact-label">Phone:</span>
                        <span class="contact-value">{{ userData.phone }}</span>
                    </div>
                    <div class="contact-item">
                        <span class="contact-label">Location:</span>
                        <span class="contact-value">{{ userData.location }}</span>
                    </div>
                    <div class="contact-item">
                        <span class="contact-label">Joined:</span>
                        <span class="contact-value">{{ userData.joinDate }}</span>
                    </div>
                </div>
            </div>

            <div class="profile-section">
                <h2>Skills</h2>
                <div class="skills-list">
                    <span v-for="skill in userData.skills" :key="skill" class="skill-tag">
                        {{ skill }}
                    </span>
                </div>
            </div>

            <div class="profile-section">
                <h2>Recent Activity</h2>
                <div class="activity-list">
                    <div v-for="activity in userData.activities" :key="activity.id" class="activity-item">
                        <div class="activity-date">{{ activity.date }}</div>
                        <div class="activity-description">{{ activity.description }}</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="profile-actions">
            <button class="btn btn-primary" @click="sendMessage">Send Message</button>
            <button class="btn btn-secondary" @click="followUser">
                {{ isFollowing ? 'Unfollow' : 'Follow' }}
            </button>
            <router-link to="/" class="btn btn-outline">Back to Home</router-link>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Reactive data
const isFollowing = ref(false)
const userData = reactive({
    name: 'Loading...',
    role: '',
    bio: '',
    email: '',
    phone: '',
    location: '',
    joinDate: '',
    skills: [],
    activities: []
})

// Computed properties
const userInitials = computed(() => {
    return userData.name
        .split(' ')
        .map(name => name.charAt(0))
        .join('')
        .toUpperCase()
})

// Methods
const fetchUserData = async () => {
    // Simulate API call with user ID from route params
    const userId = route.params.id

    // Mock data based on user ID
    const mockUsers = {
        '1': {
            name: 'John Doe',
            role: 'Frontend Developer',
            bio: 'Passionate frontend developer with 5+ years of experience in Vue.js, React, and modern web technologies. Love creating beautiful and functional user interfaces.',
            email: 'john.doe@example.com',
            phone: '+1 (555) 123-4567',
            location: 'San Francisco, CA',
            joinDate: 'January 2022',
            skills: ['Vue.js', 'JavaScript', 'CSS', 'HTML', 'React', 'Node.js'],
            activities: [
                { id: 1, date: '2024-01-15', description: 'Completed Vue.js certification course' },
                { id: 2, date: '2024-01-10', description: 'Published article on Vue Router best practices' },
                { id: 3, date: '2024-01-05', description: 'Contributed to open source Vue component library' }
            ]
        },
        '2': {
            name: 'Jane Smith',
            role: 'UI/UX Designer',
            bio: 'Creative UI/UX designer focused on user-centered design principles. Experienced in creating intuitive interfaces and conducting user research.',
            email: 'jane.smith@example.com',
            phone: '+1 (555) 987-6543',
            location: 'New York, NY',
            joinDate: 'March 2021',
            skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research', 'Wireframing'],
            activities: [
                { id: 1, date: '2024-01-12', description: 'Launched new design system for company products' },
                { id: 2, date: '2024-01-08', description: 'Conducted user interviews for mobile app redesign' },
                { id: 3, date: '2024-01-03', description: 'Presented design workshop on accessibility' }
            ]
        },
        '3': {
            name: 'Mike Johnson',
            role: 'Full Stack Developer',
            bio: 'Full stack developer with expertise in both frontend and backend technologies. Passionate about building scalable web applications.',
            email: 'mike.johnson@example.com',
            phone: '+1 (555) 456-7890',
            location: 'Austin, TX',
            joinDate: 'June 2020',
            skills: ['Vue.js', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS'],
            activities: [
                { id: 1, date: '2024-01-14', description: 'Deployed microservices architecture for new project' },
                { id: 2, date: '2024-01-09', description: 'Optimized database queries reducing load time by 40%' },
                { id: 3, date: '2024-01-04', description: 'Mentored junior developers on Vue.js best practices' }
            ]
        }
    }

    // Simulate loading delay
    setTimeout(() => {
        const user = mockUsers[userId] || {
            name: `User ${userId}`,
            role: 'Unknown Role',
            bio: 'No information available for this user.',
            email: 'N/A',
            phone: 'N/A',
            location: 'N/A',
            joinDate: 'N/A',
            skills: [],
            activities: []
        }

        // Update reactive object properties
        Object.assign(userData, user)
    }, 500)
}

const sendMessage = () => {
    alert(`Sending message to ${userData.name}`)
}

const followUser = () => {
    isFollowing.value = !isFollowing.value
    const action = isFollowing.value ? 'Following' : 'Unfollowed'
    alert(`${action} ${userData.name}`)
}

// Watchers
watch(
    () => route.params.id,
    (newId, oldId) => {
        if (newId !== oldId) {
            fetchUserData()
        }
    }
)

// Lifecycle hooks
onMounted(() => {
    fetchUserData()
})
</script>

<style scoped>
.user-profile {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem;
}

.profile-header {
    display: flex;
    align-items: center;
    gap: 2rem;
    margin-bottom: 3rem;
    padding: 2rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 15px;
    color: white;
}

.profile-avatar {
    flex-shrink: 0;
}

.avatar-placeholder {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    font-weight: bold;
    color: white;
    border: 4px solid rgba(255, 255, 255, 0.3);
}

.profile-info h1 {
    font-size: 2.5rem;
    margin: 0 0 0.5rem 0;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.profile-role {
    font-size: 1.3rem;
    margin: 0 0 0.5rem 0;
    opacity: 0.9;
}

.profile-id {
    font-size: 1rem;
    margin: 0;
    opacity: 0.7;
}

.profile-content {
    display: grid;
    gap: 2rem;
}

.profile-section {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.profile-section h2 {
    color: #333;
    margin-bottom: 1.5rem;
    font-size: 1.8rem;
    border-bottom: 2px solid #667eea;
    padding-bottom: 0.5rem;
}

.contact-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}

.contact-item {
    display: flex;
    justify-content: space-between;
    padding: 0.5rem 0;
    border-bottom: 1px solid #eee;
}

.contact-label {
    font-weight: 600;
    color: #666;
}

.contact-value {
    color: #333;
}

.skills-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.skill-tag {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
}

.activity-list {
    display: grid;
    gap: 1rem;
}

.activity-item {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    background: #f8f9fa;
    border-radius: 10px;
    border-left: 4px solid #667eea;
}

.activity-date {
    font-weight: 600;
    color: #667eea;
    min-width: 100px;
    font-size: 0.9rem;
}

.activity-description {
    color: #333;
    flex: 1;
}

.profile-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-top: 3rem;
    flex-wrap: wrap;
}

.btn {
    padding: 12px 24px;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
    transition: all 0.3s ease;
    font-weight: 600;
    font-size: 1rem;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

.btn-secondary {
    background: #28a745;
    color: white;
}

.btn-secondary:hover {
    background: #218838;
    transform: translateY(-2px);
}

.btn-outline {
    background: transparent;
    color: #667eea;
    border: 2px solid #667eea;
}

.btn-outline:hover {
    background: #667eea;
    color: white;
    transform: translateY(-2px);
}

@media (max-width: 768px) {
    .profile-header {
        flex-direction: column;
        text-align: center;
    }

    .profile-info h1 {
        font-size: 2rem;
    }

    .contact-grid {
        grid-template-columns: 1fr;
    }

    .activity-item {
        flex-direction: column;
        gap: 0.5rem;
    }

    .activity-date {
        min-width: auto;
    }

    .profile-actions {
        flex-direction: column;
        align-items: center;
    }

    .btn {
        width: 200px;
    }
}
</style>
