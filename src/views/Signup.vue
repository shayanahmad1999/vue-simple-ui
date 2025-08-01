<template>
    <div class="signup-page">
        <div class="signup-container">
            <div class="signup-header">
                <h1 class="signup-title">Create Account</h1>
                <p class="signup-subtitle">Join us today and get started</p>
            </div>

            <form @submit.prevent="handleSignup" class="signup-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="firstName" class="form-label">First Name</label>
                        <input type="text" id="firstName" v-model="formData.firstName" class="form-input"
                            :class="{ 'form-input-error': errors.firstName }" placeholder="Enter your first name"
                            required />
                        <span v-if="errors.firstName" class="error-message">{{ errors.firstName }}</span>
                    </div>

                    <div class="form-group">
                        <label for="lastName" class="form-label">Last Name</label>
                        <input type="text" id="lastName" v-model="formData.lastName" class="form-input"
                            :class="{ 'form-input-error': errors.lastName }" placeholder="Enter your last name"
                            required />
                        <span v-if="errors.lastName" class="error-message">{{ errors.lastName }}</span>
                    </div>
                </div>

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
                            placeholder="Create a password" required />
                        <button type="button" @click="togglePasswordVisibility" class="password-toggle">
                            {{ showPassword ? '👁️' : '🙈' }}
                        </button>
                    </div>
                    <div class="password-strength">
                        <div class="strength-bar">
                            <div class="strength-fill" :class="passwordStrengthClass"
                                :style="{ width: passwordStrengthWidth }"></div>
                        </div>
                        <span class="strength-text">{{ passwordStrengthText }}</span>
                    </div>
                    <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
                </div>

                <div class="form-group">
                    <label for="confirmPassword" class="form-label">Confirm Password</label>
                    <div class="password-input-wrapper">
                        <input :type="showConfirmPassword ? 'text' : 'password'" id="confirmPassword"
                            v-model="formData.confirmPassword" class="form-input"
                            :class="{ 'form-input-error': errors.confirmPassword }" placeholder="Confirm your password"
                            required />
                        <button type="button" @click="toggleConfirmPasswordVisibility" class="password-toggle">
                            {{ showConfirmPassword ? '👁️' : '🙈' }}
                        </button>
                    </div>
                    <span v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</span>
                </div>

                <div class="form-group">
                    <label class="checkbox-wrapper">
                        <input type="checkbox" v-model="formData.agreeToTerms"
                            :class="{ 'checkbox-error': errors.agreeToTerms }" />
                        <span class="checkbox-label">
                            I agree to the
                            <a href="#" class="terms-link">Terms of Service</a>
                            and
                            <a href="#" class="terms-link">Privacy Policy</a>
                        </span>
                    </label>
                    <span v-if="errors.agreeToTerms" class="error-message">{{ errors.agreeToTerms }}</span>
                </div>

                <div class="form-group">
                    <label class="checkbox-wrapper">
                        <input type="checkbox" v-model="formData.subscribeNewsletter" />
                        <span class="checkbox-label">
                            Subscribe to our newsletter for updates and tips
                        </span>
                    </label>
                </div>

                <button type="submit" class="signup-button" :disabled="isLoading"
                    :class="{ 'signup-button-loading': isLoading }">
                    <span v-if="isLoading" class="loading-spinner"></span>
                    {{ isLoading ? 'Creating Account...' : 'Create Account' }}
                </button>

                <div v-if="signupError" class="signup-error">
                    {{ signupError }}
                </div>

                <div v-if="signupSuccess" class="signup-success">
                    Account created successfully! Redirecting to login...
                </div>
            </form>

            <div class="social-signup">
                <div class="divider">
                    <span>Or sign up with</span>
                </div>
                <div class="social-buttons">
                    <button @click="signupWithGoogle" class="social-button google">
                        <span class="social-icon">🔍</span>
                        Google
                    </button>
                    <button @click="signupWithGithub" class="social-button github">
                        <span class="social-icon">🐙</span>
                        GitHub
                    </button>
                </div>
            </div>

            <div class="login-prompt">
                <p>Already have an account?
                    <router-link to="/login" class="login-link">Sign in here</router-link>
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Reactive data
const formData = reactive({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    subscribeNewsletter: false
})

const errors = ref({})
const isLoading = ref(false)
const signupError = ref('')
const signupSuccess = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Computed properties
const passwordStrength = computed(() => {
    const password = formData.password
    if (!password) return 0

    let strength = 0

    // Length check
    if (password.length >= 8) strength += 1
    if (password.length >= 12) strength += 1

    // Character variety checks
    if (/[a-z]/.test(password)) strength += 1
    if (/[A-Z]/.test(password)) strength += 1
    if (/[0-9]/.test(password)) strength += 1
    if (/[^A-Za-z0-9]/.test(password)) strength += 1

    return Math.min(strength, 5)
})

const passwordStrengthWidth = computed(() => {
    return `${(passwordStrength.value / 5) * 100}%`
})

const passwordStrengthClass = computed(() => {
    if (passwordStrength.value <= 1) return 'strength-weak'
    if (passwordStrength.value <= 3) return 'strength-medium'
    return 'strength-strong'
})

const passwordStrengthText = computed(() => {
    if (!formData.password) return ''
    if (passwordStrength.value <= 1) return 'Weak'
    if (passwordStrength.value <= 3) return 'Medium'
    return 'Strong'
})

// Methods
const validateForm = () => {
    errors.value = {}

    // First name validation
    if (!formData.firstName.trim()) {
        errors.value.firstName = 'First name is required'
    } else if (formData.firstName.trim().length < 2) {
        errors.value.firstName = 'First name must be at least 2 characters'
    }

    // Last name validation
    if (!formData.lastName.trim()) {
        errors.value.lastName = 'Last name is required'
    } else if (formData.lastName.trim().length < 2) {
        errors.value.lastName = 'Last name must be at least 2 characters'
    }

    // Email validation
    if (!formData.email) {
        errors.value.email = 'Email is required'
    } else if (!isValidEmail(formData.email)) {
        errors.value.email = 'Please enter a valid email address'
    }

    // Password validation
    if (!formData.password) {
        errors.value.password = 'Password is required'
    } else if (formData.password.length < 8) {
        errors.value.password = 'Password must be at least 8 characters'
    } else if (passwordStrength.value < 3) {
        errors.value.password = 'Password is too weak. Include uppercase, lowercase, numbers, and special characters'
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
        errors.value.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
        errors.value.confirmPassword = 'Passwords do not match'
    }

    // Terms agreement validation
    if (!formData.agreeToTerms) {
        errors.value.agreeToTerms = 'You must agree to the Terms of Service and Privacy Policy'
    }

    return Object.keys(errors.value).length === 0
}

const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

const handleSignup = async () => {
    signupError.value = ''
    signupSuccess.value = false

    if (!validateForm()) {
        return
    }

    isLoading.value = true

    try {
        // Simulate API call
        await simulateSignup()

        signupSuccess.value = true

        // Redirect to login after successful signup
        setTimeout(() => {
            router.push('/login')
        }, 2000)

    } catch (error) {
        signupError.value = error.message
    } finally {
        isLoading.value = false
    }
}

const simulateSignup = async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Check if email already exists (mock check)
    const existingEmails = ['admin@example.com', 'user@example.com']

    if (existingEmails.includes(formData.email)) {
        throw new Error('An account with this email already exists')
    }

    // Simulate successful account creation
    console.log('Account created:', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        subscribeNewsletter: formData.subscribeNewsletter
    })
}

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value
}

const toggleConfirmPasswordVisibility = () => {
    showConfirmPassword.value = !showConfirmPassword.value
}

const signupWithGoogle = () => {
    alert('Google signup would be implemented here')
}

const signupWithGithub = () => {
    alert('GitHub signup would be implemented here')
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
.signup-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 2rem;
}

.signup-container {
    background: white;
    border-radius: 20px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    padding: 3rem;
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
}

.signup-header {
    text-align: center;
    margin-bottom: 2rem;
}

.signup-title {
    font-size: 2.5rem;
    color: #333;
    margin-bottom: 0.5rem;
    font-weight: 700;
}

.signup-subtitle {
    color: #666;
    font-size: 1.1rem;
}

.signup-form {
    margin-bottom: 2rem;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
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

.password-strength {
    margin-top: 0.5rem;
}

.strength-bar {
    height: 4px;
    background: #e1e5e9;
    border-radius: 2px;
    overflow: hidden;
    margin-bottom: 0.25rem;
}

.strength-fill {
    height: 100%;
    transition: width 0.3s ease, background-color 0.3s ease;
}

.strength-weak {
    background-color: #e74c3c;
}

.strength-medium {
    background-color: #f39c12;
}

.strength-strong {
    background-color: #27ae60;
}

.strength-text {
    font-size: 0.8rem;
    color: #666;
}

.error-message {
    color: #e74c3c;
    font-size: 0.8rem;
    margin-top: 0.25rem;
    display: block;
}

.checkbox-wrapper {
    display: flex;
    align-items: flex-start;
    cursor: pointer;
    gap: 0.5rem;
}

.checkbox-wrapper input[type="checkbox"] {
    margin-top: 0.25rem;
}

.checkbox-label {
    font-size: 0.9rem;
    color: #666;
    line-height: 1.4;
}

.checkbox-error {
    border-color: #e74c3c;
}

.terms-link {
    color: #667eea;
    text-decoration: none;
}

.terms-link:hover {
    text-decoration: underline;
}

.signup-button {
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

.signup-button:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

.signup-button:disabled {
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

.signup-error {
    background: #fee;
    color: #e74c3c;
    padding: 1rem;
    border-radius: 8px;
    margin-top: 1rem;
    text-align: center;
    font-size: 0.9rem;
}

.signup-success {
    background: #efe;
    color: #27ae60;
    padding: 1rem;
    border-radius: 8px;
    margin-top: 1rem;
    text-align: center;
    font-size: 0.9rem;
}

.social-signup {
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

.login-prompt {
    text-align: center;
    color: #666;
}

.login-link {
    color: #667eea;
    text-decoration: none;
    font-weight: 600;
}

.login-link:hover {
    text-decoration: underline;
}

@media (max-width: 768px) {
    .signup-page {
        padding: 1rem;
    }

    .signup-container {
        padding: 2rem;
        max-height: 95vh;
    }

    .signup-title {
        font-size: 2rem;
    }

    .form-row {
        grid-template-columns: 1fr;
    }

    .social-buttons {
        grid-template-columns: 1fr;
    }
}
</style>
