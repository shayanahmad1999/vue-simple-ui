import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';
import UserProfile from '../views/UserProfile.vue';
import Login from '../views/Login.vue';
import Signup from '../views/Signup.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'Home'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: {
      title: 'About Us'
    }
  },
  {
    // Dynamic route with parameter
    path: '/user/:id',
    name: 'UserProfile',
    component: UserProfile,
    meta: {
      title: 'User Profile'
    },
    // Route guard to validate the ID parameter
    beforeEnter: (to, from, next) => {
      const userId = to.params.id;
      // Check if the ID is a valid number or string
      if (userId && userId.toString().trim() !== '') {
        next();
      } else {
        // Redirect to home if invalid ID
        next('/');
      }
    }
  },
  {
    // Dynamic route with multiple parameters
    path: '/user/:id/posts/:postId',
    name: 'UserPost',
    component: () => import('../views/UserPost.vue'), // Lazy loading
    meta: {
      title: 'User Post'
    },
    props: true // Pass route params as props to component
  },
  {
    // Dynamic route with optional parameter
    path: '/category/:category?',
    name: 'Category',
    component: () => import('../views/Category.vue'),
    meta: {
      title: 'Category'
    },
    props: route => ({
      category: route.params.category || 'all',
      page: parseInt(route.query.page) || 1,
      sort: route.query.sort || 'name'
    })
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: 'Login',
      requiresGuest: true // Only accessible when not logged in
    }
  },
  {
    path: '/signup',
    name: 'Signup',
    component: Signup,
    meta: {
      title: 'Sign Up',
      requiresGuest: true // Only accessible when not logged in
    }
  },
  {
    // Catch-all route for 404 pages
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue'),
    meta: {
      title: '404 - Page Not Found'
    }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  // Scroll behavior for better UX
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  }
});

// Global navigation guard
router.beforeEach((to, from, next) => {
  // Set page title based on route meta
  if (to.meta.title) {
    document.title = `${to.meta.title} - My Vue App`;
  }
  
  // Check authentication status
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  
  // Handle guest-only routes (login, signup)
  if (to.meta.requiresGuest && isLoggedIn) {
    next('/'); // Redirect to home if already logged in
    return;
  }
  
  // Handle protected routes (if any)
  if (to.meta.requiresAuth && !isLoggedIn) {
    next(`/login?redirect=${encodeURIComponent(to.fullPath)}`); // Redirect to login with return URL
    return;
  }
  
  next();
});

// Global after navigation guard
router.afterEach((to, from) => {
  // Analytics tracking or other post-navigation logic
  console.log(`Navigated from ${from.path} to ${to.path}`);
});

export default router;