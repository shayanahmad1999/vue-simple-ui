<template>
    <div class="login-page">
        <div class="login-container">
            <div class="login-header">
                <h1 class="login-title">Welcome Back</h1>
                <p class="login-subtitle">Sign in to your account</p>
            </div>

            <form @submit.prevent="handleLogin" class="login-form">
                <div class="form-group">
                    <label for="email" class="form-label">Email Address</label>
                    <input type="email" id="email" v-model="formData.email" class="form-input"
                        :class="{ 'form-input-error': errors.email }" placeholder="Enter your email" required />
                    <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
                </div>

                <div class="form-group">
                    <label for="password" class="form-label">Password</label>
                    <div class="password-input-wrapper">
                        <input :type="showPassword ? 'text' : 'password'" id="password" v-model="formData.password"
                            class="form-input" :class="{ 'form-input-error': errors.password }"
                            placeholder="Enter your password" required />
                        <button type="button" @click="togglePasswordVisibility" class="password-toggle">
                            {{ showPassword ? '👁️' : '🙈' }}
                        </button>
                    </div>
                    <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
                </div>

                <div class="form-options">
                    <label class="checkbox-wrapper">
                        <input type="checkbox" v-model="formData.rememberMe" />
                        <span class="checkbox-label">Remember me</span>
                    </label>
                    <router-link to="/forgot-password" class="forgot-password-link">
                        Forgot password?
                    </router-link>
                </div>

                <button type="submit" class="login-button" :disabled="isLoading"
                    :class="{ 'login-button-loading': isLoading }">
                    <span v-if="isLoading" class="loading-spinner"></span>
                    {{ isLoading ? 'Signing In...' : 'Sign In' }}
                </button>

                <div v-if="loginError" class="login-error">
                    {{ loginError }}
                </div>

                <div v-if="loginSuccess" class="login-success">
                    Login successful! Redirecting...
                </div>
            </form>

            <div class="social-login">
                <div class="divider">
                    <span>Or continue with</span>
                </div>
                <div class="social-buttons">
                    <button @click="loginWithGoogle" class="social-button google">
                        <span class="social-icon">🔍</span>
                        Google
                    </button>
                    <button @click="loginWithGithub" class="social-button github">
                        <span class="social-icon">🐙</span>
                        GitHub
                    </button>
                </div>
            </div>

            <div class="signup-prompt">
                <p>Don't have an account?
                    <router-link to="/signup" class="signup-link">Sign up here</router-link>
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// Reactive data
const formData = reactive({
    email: '',
    password: '',
    rememberMe: false
})

const errors = ref({})
const isLoading = ref(false)
const loginError = ref('')
const loginSuccess = ref(false)
const showPassword = ref(false)

// Methods
const validateForm = () => {
    errors.value = {}

    // Email validation
    if (!formData.email) {
        errors.value.email = 'Email is required'
    } else if (!isValidEmail(formData.email)) {
        errors.value.email = 'Please enter a valid email address'
    }

    // Password validation
    if (!formData.password) {
        errors.value.password = 'Password is required'
    } else if (formData.password.length < 6) {
        errors.value.password = 'Password must be at least 6 characters'
    }

    return Object.keys(errors.value).length === 0
}

const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

const handleLogin = async () => {
    loginError.value = ''
    loginSuccess.value = false

    if (!validateForm()) {
        return
    }

    isLoading.value = true

    try {
        // Simulate API call
        await simulateLogin()

        loginSuccess.value = true

        // Store user session (in a real app, you'd use proper authentication)
        localStorage.setItem('isLoggedIn', 'true')
        localStorage.setItem('userEmail', formData.email)

        // Redirect after successful login
        setTimeout(() => {
            const redirectTo = route.query.redirect || '/'
            router.push(redirectTo)
        }, 1500)

    } catch (error) {
        loginError.value = error.message
    } finally {
        isLoading.value = false
    }
}

const simulateLogin = async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Mock authentication logic
    const validCredentials = [
        { email: 'admin@example.com', password: 'password123' },
        { email: 'user@example.com', password: 'userpass' },
        { email: 'demo@example.com', password: 'demo123' }
    ]

    const isValid = validCredentials.some(
        cred => cred.email === formData.email && cred.password === formData.password
    )

    if (!isValid) {
        throw new Error('Invalid email or password. Try demo@example.com / demo123')
    }
}

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value
}

const loginWithGoogle = () => {
    alert('Google login would be implemented here')
}

const loginWithGithub = () => {
    alert('GitHub login would be implemented here')
}

// Lifecycle hooks
onMounted(() => {
    // Check if user is already logged in
    if (localStorage.getItem('isLoggedIn') === 'true') {
        router.push('/')
    }
})
</script>

<style scoped>
.login-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 2rem;
}

.login-container {
    background: white;
    border-radius: 20px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    padding: 3rem;
    width: 100%;
    max-width: 450px;
}

.login-header {
    text-align: center;
    margin-bottom: 2rem;
}

.login-title {
    font-size: 2.5rem;
    color: #333;
    margin-bottom: 0.5rem;
    font-weight: 700;
}

.login-subtitle {
    color: #666;
    font-size: 1.1rem;
}

.login-form {
    margin-bottom: 2rem;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-label {
    display: block;
    margin-bottom: 0.5rem;
    color: #333;
    font-weight: 600;
    font-size: 0.9rem;
}

.form-input {
    width: 100%;
    padding: 1rem;
    border: 2px solid #e1e5e9;
    border-radius: 10px;
    font-size: 1rem;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
    background-color: #f8f9fa;
}

.form-input:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    background-color: white;
}

.form-input-error {
    border-color: #e74c3c;
}

.password-input-wrapper {
    position: relative;
}

.password-toggle {
    position: absolute;
    right: 1rem;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.2rem;
    padding: 0.25rem;
}

.error-message {
    color: #e74c3c;
    font-size: 0.8rem;
    margin-top: 0.25rem;
    display: block;
}

.form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
}

.checkbox-wrapper {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.checkbox-wrapper input[type="checkbox"] {
    margin-right: 0.5rem;
}

.checkbox-label {
    font-size: 0.9rem;
    color: #666;
}

.forgot-password-link {
    color: #667eea;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
}

.forgot-password-link:hover {
    text-decoration: underline;
}

.login-button {
    width: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    padding: 1rem;
    border-radius: 10px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
}

.login-button:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

.login-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
}

.loading-spinner {
    width: 20px;
    height: 20px;
    border: 2px solid transparent;
    border-top: 2px solid white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

.login-error {
    background: #fee;
    color: #e74c3c;
    padding: 1rem;
    border-radius: 8px;
    margin-top: 1rem;
    text-align: center;
    font-size: 0.9rem;
}

.login-success {
    background: #efe;
    color: #27ae60;
    padding: 1rem;
    border-radius: 8px;
    margin-top: 1rem;
    text-align: center;
    font-size: 0.9rem;
}

.social-login {
    margin-bottom: 2rem;
}

.divider {
    text-align: center;
    margin: 1.5rem 0;
    position: relative;
}

.divider::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: #e1e5e9;
}

.divider span {
    background: white;
    padding: 0 1rem;
    color: #666;
    font-size: 0.9rem;
}

.social-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.social-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem;
    border: 2px solid #e1e5e9;
    border-radius: 8px;
    background: white;
    cursor: pointer;
    transition: border-color 0.3s ease, transform 0.3s ease;
    font-weight: 500;
}

.social-button:hover {
    border-color: #667eea;
    transform: translateY(-1px);
}

.social-icon {
    font-size: 1.2rem;
}

.signup-prompt {
    text-align: center;
    color: #666;
}

.signup-link {
    color: #667eea;
    text-decoration: none;
    font-weight: 600;
}

.signup-link:hover {
    text-decoration: underline;
}

@media (max-width: 768px) {
    .login-page {
        padding: 1rem;
    }

    .login-container {
        padding: 2rem;
    }

    .login-title {
        font-size: 2rem;
    }

    .social-buttons {
        grid-template-columns: 1fr;
    }

    .form-options {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
    }
}
</style>
