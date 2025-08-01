<template>
  <nav class="navbar">
    <div class="nav-container">
      <!-- Logo/Brand -->
      <div class="nav-brand">
        <router-link to="/" class="brand-link">
          <div class="brand-logo">🚀</div>
          <span class="brand-text">MyApp</span>
        </router-link>
      </div>

      <!-- Desktop Navigation Links -->
      <div class="nav-links" :class="{ 'nav-links-open': isMobileMenuOpen }">
        <router-link to="/" class="nav-link" @click="closeMobileMenu">
          Home
        </router-link>

        <router-link to="/about" class="nav-link" @click="closeMobileMenu">
          About
        </router-link>

        <!-- Dropdown for User Profiles -->
        <div class="nav-dropdown" @mouseleave="closeDropdown">
          <button class="nav-link dropdown-toggle" @click="toggleDropdown" @mouseenter="openDropdown">
            Users
            <span class="dropdown-arrow" :class="{ 'dropdown-arrow-open': isDropdownOpen }">▼</span>
          </button>

          <div class="dropdown-menu" :class="{ 'dropdown-menu-open': isDropdownOpen }">
            <router-link to="/user/1" class="dropdown-item" @click="closeDropdownAndMobile">
              John Doe
            </router-link>
            <router-link to="/user/2" class="dropdown-item" @click="closeDropdownAndMobile">
              Jane Smith
            </router-link>
            <router-link to="/user/3" class="dropdown-item" @click="closeDropdownAndMobile">
              Mike Johnson
            </router-link>
            <div class="dropdown-divider"></div>
            <router-link to="/category" class="dropdown-item" @click="closeDropdownAndMobile">
              All Categories
            </router-link>
          </div>
        </div>

        <!-- Search Bar -->
        <div class="nav-search">
          <input type="text" placeholder="Search users..." class="search-input" v-model="searchQuery"
            @keyup.enter="performSearch">
          <button class="search-btn" @click="performSearch">🔍</button>
        </div>

        <!-- User Actions -->
        <div class="nav-actions">
          <!-- Show login/signup when not authenticated -->
          <div v-if="!isLoggedIn" class="auth-buttons">
            <router-link to="/login" class="nav-btn nav-btn-outline" @click="closeMobileMenu">
              Login
            </router-link>
            <router-link to="/signup" class="nav-btn nav-btn-primary" @click="closeMobileMenu">
              Sign Up
            </router-link>
          </div>

          <!-- Show user menu when authenticated -->
          <div v-else class="user-menu" @mouseleave="closeUserMenu">
            <button class="user-menu-toggle" @click="toggleUserMenu" @mouseenter="openUserMenu">
              <div class="user-avatar">{{ userInitials }}</div>
              <span class="user-name">{{ userName }}</span>
              <span class="dropdown-arrow" :class="{ 'dropdown-arrow-open': isUserMenuOpen }">▼</span>
            </button>

            <div class="user-dropdown" :class="{ 'user-dropdown-open': isUserMenuOpen }">
              <router-link to="/profile" class="dropdown-item" @click="closeUserMenuAndMobile">
                👤 My Profile
              </router-link>
              <router-link to="/settings" class="dropdown-item" @click="closeUserMenuAndMobile">
                ⚙️ Settings
              </router-link>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item logout-btn" @click="handleLogout">
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile Menu Toggle -->
      <button class="mobile-menu-toggle" @click="toggleMobileMenu"
        :class="{ 'mobile-menu-toggle-open': isMobileMenuOpen }">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
    </div>

    <!-- Mobile Overlay -->
    <div class="mobile-overlay" :class="{ 'mobile-overlay-open': isMobileMenuOpen }" @click="closeMobileMenu"></div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Reactive data
const isMobileMenuOpen = ref(false)
const isDropdownOpen = ref(false)
const isUserMenuOpen = ref(false)
const searchQuery = ref('')
const isLoggedIn = ref(false)
const userName = ref('')
const userEmail = ref('')

// Computed properties
const userInitials = computed(() => {
  if (!userName.value) return '?'
  return userName.value
    .split(' ')
    .map(name => name.charAt(0))
    .join('')
    .toUpperCase()
})

// Methods
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  // Prevent body scroll when mobile menu is open
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value
}

const openDropdown = () => {
  isDropdownOpen.value = true
}

const closeDropdown = () => {
  setTimeout(() => {
    isDropdownOpen.value = false
  }, 150) // Small delay to allow clicking dropdown items
}

const closeDropdownAndMobile = () => {
  isDropdownOpen.value = false
  closeMobileMenu()
}

const toggleUserMenu = () => {
  isUserMenuOpen.value = !isUserMenuOpen.value
}

const openUserMenu = () => {
  isUserMenuOpen.value = true
}

const closeUserMenu = () => {
  setTimeout(() => {
    isUserMenuOpen.value = false
  }, 150)
}

const closeUserMenuAndMobile = () => {
  isUserMenuOpen.value = false
  closeMobileMenu()
}

const checkAuthStatus = () => {
  isLoggedIn.value = localStorage.getItem('isLoggedIn') === 'true'
  if (isLoggedIn.value) {
    userEmail.value = localStorage.getItem('userEmail') || ''
    userName.value = localStorage.getItem('userName') || userEmail.value.split('@')[0]
  }
}

const handleLogout = () => {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('userEmail')
  localStorage.removeItem('userName')
  isLoggedIn.value = false
  userName.value = ''
  userEmail.value = ''
  closeUserMenuAndMobile()
  router.push('/')
}

const performSearch = () => {
  if (searchQuery.value.trim()) {
    // Navigate to user profile if search query is a number
    if (!isNaN(searchQuery.value.trim())) {
      router.push(`/user/${searchQuery.value.trim()}`)
    } else {
      // You could implement a search results page here
      alert(`Searching for: ${searchQuery.value}`)
    }
    searchQuery.value = ''
    closeMobileMenu()
  }
}

// Lifecycle hooks
onMounted(() => {
  // Check authentication status on component mount
  checkAuthStatus()

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!document.querySelector('.navbar').contains(e.target)) {
      closeMobileMenu()
      isDropdownOpen.value = false
      isUserMenuOpen.value = false
    }
  })

  // Listen for storage changes (login/logout in other tabs)
  window.addEventListener('storage', (e) => {
    if (e.key === 'isLoggedIn') {
      checkAuthStatus()
    }
  })
})

onBeforeUnmount(() => {
  // Clean up body overflow style
  document.body.style.overflow = ''
})
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.nav-brand {
  display: flex;
  align-items: center;
}

.brand-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: white;
  font-weight: bold;
  font-size: 1.5rem;
  transition: transform 0.3s ease;
}

.brand-link:hover {
  transform: scale(1.05);
}

.brand-logo {
  font-size: 2rem;
  margin-right: 0.5rem;
}

.brand-text {
  font-size: 1.5rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  transition: all 0.3s ease;
  position: relative;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.3);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

/* Dropdown Styles */
.nav-dropdown {
  position: relative;
}

.dropdown-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dropdown-arrow {
  font-size: 0.8rem;
  transition: transform 0.3s ease;
}

.dropdown-arrow-open {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  min-width: 200px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s ease;
  z-index: 1001;
}

.dropdown-menu-open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-item {
  display: block;
  padding: 0.75rem 1rem;
  color: #333;
  text-decoration: none;
  transition: background-color 0.3s ease;
  border-radius: 0;
}

.dropdown-item:hover {
  background: #f8f9fa;
  color: #667eea;
}

.dropdown-item.router-link-active {
  background: #667eea;
  color: white;
}

.dropdown-divider {
  height: 1px;
  background: #eee;
  margin: 0.5rem 0;
}

/* Search Styles */
.nav-search {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 25px;
  padding: 0.25rem;
  backdrop-filter: blur(10px);
}

.search-input {
  background: transparent;
  border: none;
  color: white;
  padding: 0.5rem 1rem;
  outline: none;
  width: 200px;
  font-size: 0.9rem;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.search-btn {
  background: rgba(255, 255, 255, 0.3);
  border: none;
  border-radius: 50%;
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.search-btn:hover {
  background: rgba(255, 255, 255, 0.4);
}

/* Action Buttons */
.nav-actions {
  display: flex;
  gap: 1rem;
}

.auth-buttons {
  display: flex;
  gap: 1rem;
}

.nav-btn {
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
  font-size: 0.9rem;
}

.nav-btn-outline {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.nav-btn-outline:hover {
  background: white;
  color: #667eea;
  transform: translateY(-2px);
}

.nav-btn-primary {
  background: white;
  color: #667eea;
  border: 2px solid white;
}

.nav-btn-primary:hover {
  background: transparent;
  color: white;
  transform: translateY(-2px);
}

/* User Menu Styles */
.user-menu {
  position: relative;
}

.user-menu-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.user-menu-toggle:hover {
  background: rgba(255, 255, 255, 0.2);
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.9rem;
}

.user-name {
  font-weight: 600;
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  min-width: 200px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s ease;
  z-index: 1001;
}

.user-dropdown-open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.logout-btn {
  background: none;
  border: none;
  width: 100%;
  text-align: left;
  cursor: pointer;
  font-size: inherit;
}

/* Mobile Styles */
.mobile-menu-toggle {
  display: none;
  flex-direction: column;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  z-index: 1002;
}

.hamburger-line {
  width: 25px;
  height: 3px;
  background: white;
  margin: 3px 0;
  transition: all 0.3s ease;
  border-radius: 2px;
}

.mobile-menu-toggle-open .hamburger-line:nth-child(1) {
  transform: rotate(-45deg) translate(-5px, 6px);
}

.mobile-menu-toggle-open .hamburger-line:nth-child(2) {
  opacity: 0;
}

.mobile-menu-toggle-open .hamburger-line:nth-child(3) {
  transform: rotate(45deg) translate(-5px, -6px);
}

.mobile-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.mobile-overlay-open {
  opacity: 1;
}

@media (max-width: 768px) {
  .mobile-menu-toggle {
    display: flex;
  }

  .mobile-overlay {
    display: block;
  }

  .nav-links {
    position: fixed;
    top: 70px;
    right: -100%;
    width: 300px;
    height: calc(100vh - 70px);
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    flex-direction: column;
    align-items: flex-start;
    padding: 2rem;
    gap: 1rem;
    transition: right 0.3s ease;
    z-index: 1001;
    overflow-y: auto;
  }

  .nav-links-open {
    right: 0;
  }

  .nav-link {
    width: 100%;
    text-align: left;
    padding: 1rem;
    border-radius: 10px;
  }

  .nav-dropdown {
    width: 100%;
  }

  .dropdown-menu {
    position: static;
    box-shadow: none;
    background: rgba(255, 255, 255, 0.1);
    margin-top: 0.5rem;
    border-radius: 10px;
  }

  .dropdown-item {
    color: white;
    padding: 0.75rem 1rem;
  }

  .dropdown-item:hover {
    background: rgba(255, 255, 255, 0.2);
    color: white;
  }

  .nav-search {
    width: 100%;
    margin: 1rem 0;
  }

  .search-input {
    width: 100%;
  }

  .nav-actions {
    width: 100%;
    flex-direction: column;
    gap: 0.5rem;
  }

  .auth-buttons {
    width: 100%;
    flex-direction: column;
    gap: 0.5rem;
  }

  .nav-btn {
    width: 100%;
    text-align: center;
    padding: 1rem;
  }

  .user-menu {
    width: 100%;
  }

  .user-menu-toggle {
    width: 100%;
    justify-content: center;
    padding: 1rem;
  }

  .user-dropdown {
    position: static;
    box-shadow: none;
    background: rgba(255, 255, 255, 0.1);
    margin-top: 0.5rem;
    border-radius: 10px;
    opacity: 1;
    visibility: visible;
    transform: none;
  }

  .user-dropdown .dropdown-item {
    color: white;
    padding: 0.75rem 1rem;
  }

  .user-dropdown .dropdown-item:hover {
    background: rgba(255, 255, 255, 0.2);
    color: white;
  }
}

@media (max-width: 480px) {
  .nav-container {
    padding: 0 0.5rem;
  }

  .brand-text {
    display: none;
  }

  .nav-links {
    width: 100%;
    right: -100%;
  }
}
</style>
