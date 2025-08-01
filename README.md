# Vue.js Dynamic Routes with Navbar Component

This project demonstrates how to implement dynamic routing and a comprehensive navbar component in a Vue.js application using Vue Router.

## 🚀 Features

- **Dynamic Routes**: User profiles with URL parameters (`/user/:id`)
- **Responsive Navbar**: Mobile-friendly navigation with dropdown menus
- **Route Transitions**: Smooth animations between page changes
- **Search Functionality**: Search users by ID directly from the navbar
- **404 Error Handling**: Custom not found page for invalid routes
- **Mobile Responsive**: Fully responsive design for all screen sizes
- **Loading States**: Global loading overlay for better UX

## 📁 Project Structure

```
src/
├── components/
│   └── Navbar.vue          # Main navigation component
├── views/
│   ├── Home.vue            # Home page component
│   ├── About.vue           # About page component
│   ├── UserProfile.vue     # Dynamic user profile component
│   └── NotFound.vue        # 404 error page
├── router/
│   └── index.js            # Router configuration
├── App.vue                 # Main app component
└── main.js                 # App entry point
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install vue-router@4
```

### 2. Router Configuration

Create `src/router/index.js` with the provided router configuration. This includes:

- Static routes (`/`, `/about`)
- Dynamic routes (`/user/:id`)
- Route guards for validation
- 404 catch-all route
- Global navigation guards

### 3. Component Integration

Place the components in their respective directories:

- `Navbar.vue` → `src/components/`
- `Home.vue`, `About.vue`, `UserProfile.vue`, `NotFound.vue` → `src/views/`
- `App.vue` → `src/`

### 4. Main App Setup

Update your `src/main.js`:

```javascript
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(router)
app.mount('#app')
```

## 🔗 Dynamic Routes Explained

### Basic Dynamic Route

```javascript
{
  path: '/user/:id',
  name: 'UserProfile',
  component: UserProfile
}
```

### Accessing Route Parameters

```javascript
// In component
const userId = this.$route.params.id

// Or using Composition API
import { useRoute } from 'vue-router'
const route = useRoute()
const userId = route.params.id
```

### Multiple Parameters

```javascript
{
  path: '/user/:id/posts/:postId',
  name: 'UserPost',
  component: UserPost,
  props: true // Pass params as props
}
```

### Optional Parameters

```javascript
{
  path: '/category/:category?',
  name: 'Category',
  component: Category
}
```

## 🧭 Navbar Features

### Navigation Links

- **Home**: Static route to homepage
- **About**: Static route to about page
- **Users Dropdown**: Dynamic links to user profiles
- **Search**: Direct navigation to user profiles by ID

### Mobile Responsiveness

- Hamburger menu for mobile devices
- Slide-out navigation panel
- Touch-friendly interface
- Responsive breakpoints

### Interactive Elements

- Dropdown menus with hover/click functionality
- Search input with enter key support
- Active route highlighting
- Smooth transitions and animations

## 📱 Component Usage Examples

### Navigating to Dynamic Routes

```vue
<!-- Template -->
<router-link :to="`/user/${userId}`">View Profile</router-link>

<!-- Programmatic navigation -->
<script>
export default {
  methods: {
    viewUser(userId) {
      this.$router.push(`/user/${userId}`)
    },
  },
}
</script>
```

### Watching Route Changes

```javascript
export default {
  watch: {
    $route(to, from) {
      // React to route changes
      if (to.params.id !== from.params.id) {
        this.loadUserData()
      }
    },
  },
}
```

### Route Guards

```javascript
// In router configuration
{
  path: '/user/:id',
  component: UserProfile,
  beforeEnter: (to, from, next) => {
    const userId = to.params.id;
    if (isValidUserId(userId)) {
      next();
    } else {
      next('/404');
    }
  }
}
```

## 🎨 Styling Features

### CSS Custom Properties

The components use CSS custom properties for easy theming:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --text-color: #333;
  --background-color: #f8f9fa;
}
```

### Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

### Animations

- Route transitions with fade effects
- Hover animations on interactive elements
- Loading spinners and overlays
- Mobile menu slide animations

## 🔧 Customization

### Adding New Routes

1. Create the component in `src/views/`
2. Add route configuration in `src/router/index.js`
3. Update navbar links if needed

### Modifying the Navbar

- Edit `src/components/Navbar.vue`
- Add new navigation items to the `nav-links` section
- Update mobile menu structure accordingly

### Styling Customization

- Modify CSS custom properties for global theme changes
- Update component-specific styles in `<style scoped>` sections
- Add new utility classes in `App.vue`

## 🚦 Route Examples

| Route            | Description           | Component       |
| ---------------- | --------------------- | --------------- |
| `/`              | Homepage              | Home.vue        |
| `/about`         | About page            | About.vue       |
| `/user/1`        | User profile for ID 1 | UserProfile.vue |
| `/user/2`        | User profile for ID 2 | UserProfile.vue |
| `/category`      | All categories        | Category.vue    |
| `/category/tech` | Tech category         | Category.vue    |
| `/invalid-route` | 404 error page        | NotFound.vue    |

## 📚 Best Practices

1. **Route Validation**: Always validate route parameters
2. **Loading States**: Show loading indicators for async operations
3. **Error Handling**: Implement proper 404 and error pages
4. **SEO**: Use meta tags and proper page titles
5. **Accessibility**: Include proper ARIA labels and keyboard navigation
6. **Performance**: Use lazy loading for large components

## 🔍 Testing Routes

Test your dynamic routes by navigating to:

- `http://localhost:3000/user/1`
- `http://localhost:3000/user/2`
- `http://localhost:3000/user/3`
- `http://localhost:3000/invalid-route` (should show 404)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.
