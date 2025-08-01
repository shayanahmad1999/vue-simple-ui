<template>
    <div class="category-page">
        <div class="category-header">
            <h1 class="category-title">{{ categoryTitle }}</h1>
            <p class="category-description">Browse articles and content related to {{ categoryTitle }}.</p>
        </div>

        <div class="category-controls">
            <div class="sort-by">
                <label for="sort">Sort by:</label>
                <select id="sort" v-model="currentSort" @change="updateRoute">
                    <option value="name">Name</option>
                    <option value="date">Date</option>
                    <option value="popularity">Popularity</option>
                </select>
            </div>
            <div class="pagination">
                <button @click="prevPage" :disabled="currentPage === 1">Previous</button>
                <span>Page {{ currentPage }} of {{ totalPages }}</span>
                <button @click="nextPage" :disabled="currentPage === totalPages">Next</button>
            </div>
        </div>

        <div class="article-list">
            <div v-if="articles.length === 0" class="no-articles">
                No articles found for this category.
            </div>
            <div v-else>
                <div v-for="article in paginatedArticles" :key="article.id" class="article-card">
                    <h2 class="article-title">{{ article.title }}</h2>
                    <p class="article-meta">By {{ article.author }} on {{ article.date }}</p>
                    <p class="article-summary">{{ article.summary }}</p>
                    <router-link :to="`/article/${article.id}`" class="read-more">Read More</router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Props
const props = defineProps({
    category: {
        type: String,
        default: 'all'
    },
    page: {
        type: Number,
        default: 1
    },
    sort: {
        type: String,
        default: 'name'
    }
})

// Reactive data
const articles = ref([])
const articlesPerPage = ref(5)
const currentSort = ref(props.sort)
const currentPage = ref(props.page)

// Computed properties
const categoryTitle = computed(() => {
    return props.category.charAt(0).toUpperCase() + props.category.slice(1)
})

const filteredArticles = computed(() => {
    let filtered = articles.value
    if (props.category !== 'all') {
        filtered = filtered.filter(article =>
            article.category.toLowerCase() === props.category.toLowerCase()
        )
    }

    // Sorting logic
    if (currentSort.value === 'name') {
        filtered.sort((a, b) => a.title.localeCompare(b.title))
    } else if (currentSort.value === 'date') {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date))
    } else if (currentSort.value === 'popularity') {
        filtered.sort((a, b) => b.likes - a.likes)
    }
    return filtered
})

const totalPages = computed(() => {
    return Math.ceil(filteredArticles.value.length / articlesPerPage.value)
})

const paginatedArticles = computed(() => {
    const start = (currentPage.value - 1) * articlesPerPage.value
    const end = start + articlesPerPage.value
    return filteredArticles.value.slice(start, end)
})

// Methods
const fetchArticles = async () => {
    // Simulate API call to fetch articles based on category
    // In a real app, you'd make an actual API request here
    const allArticles = [
        { id: 1, title: 'Introduction to Vue.js', author: 'Jane Doe', date: '2023-01-15', category: 'Tech', summary: 'A beginner-friendly guide to getting started with Vue.js.', likes: 120 },
        { id: 2, title: 'Healthy Eating Habits', author: 'John Smith', date: '2023-02-01', category: 'Health', summary: 'Tips for maintaining a balanced diet and healthy lifestyle.', likes: 80 },
        { id: 3, title: 'Travel Photography Tips', author: 'Alice Brown', date: '2023-03-10', category: 'Travel', summary: 'How to capture stunning photos on your next adventure.', likes: 150 },
        { id: 4, title: 'Advanced CSS Techniques', author: 'Jane Doe', date: '2023-04-20', category: 'Tech', summary: 'Explore modern CSS features like Grid, Flexbox, and custom properties.', likes: 200 },
        { id: 5, title: 'Mindfulness for Beginners', author: 'Emily White', date: '2023-05-05', category: 'Health', summary: 'Simple practices to bring more awareness and calm into your daily life.', likes: 90 },
        { id: 6, title: 'Budget Travel Guide', author: 'Alice Brown', date: '2023-06-18', category: 'Travel', summary: 'Discover how to travel the world without breaking the bank.', likes: 110 },
        { id: 7, title: 'Vue Router Deep Dive', author: 'Jane Doe', date: '2023-07-25', category: 'Tech', summary: 'A comprehensive look at Vue Router features, including dynamic routes and navigation guards.', likes: 250 },
        { id: 8, title: 'Fitness at Home', author: 'John Smith', date: '2023-08-01', category: 'Health', summary: 'Effective home workout routines for all fitness levels.', likes: 70 },
        { id: 9, title: 'Exploring Local Cuisine', author: 'David Green', date: '2023-09-12', category: 'Food', summary: 'A culinary journey through the best local dishes.', likes: 130 },
        { id: 10, title: 'JavaScript ES6 Features', author: 'Jane Doe', date: '2023-10-01', category: 'Tech', summary: 'Understand the most important new features in ECMAScript 2015 (ES6).', likes: 180 }
    ]

    // Simulate network delay
    setTimeout(() => {
        articles.value = allArticles
    }, 300)
}

const updateRoute = () => {
    router.push({
        path: `/category/${props.category}`,
        query: { page: currentPage.value, sort: currentSort.value }
    })
}

const prevPage = () => {
    if (currentPage.value > 1) {
        currentPage.value--
        updateRoute()
    }
}

const nextPage = () => {
    if (currentPage.value < totalPages.value) {
        currentPage.value++
        updateRoute()
    }
}

// Watchers
watch(() => props.category, () => {
    fetchArticles()
})

watch(() => props.page, (newVal) => {
    currentPage.value = newVal
})

watch(() => props.sort, (newVal) => {
    currentSort.value = newVal
})

// Lifecycle hooks
onMounted(() => {
    fetchArticles()
})
</script>

<style scoped>
.category-page {
    max-width: 1000px;
    margin: 2rem auto;
    padding: 2rem;
    background: white;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.category-header {
    text-align: center;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #eee;
}

.category-title {
    font-size: 2.8rem;
    color: #333;
    margin-bottom: 0.5rem;
}

.category-description {
    font-size: 1.1rem;
    color: #666;
}

.category-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    gap: 1rem;
}

.sort-by label {
    margin-right: 0.5rem;
    font-weight: 600;
    color: #555;
}

.sort-by select {
    padding: 0.5rem 1rem;
    border-radius: 8px;
    border: 1px solid #ddd;
    font-size: 1rem;
    background-color: #f9f9f9;
    cursor: pointer;
}

.pagination button {
    padding: 0.5rem 1rem;
    border: 1px solid #667eea;
    border-radius: 8px;
    background-color: #667eea;
    color: white;
    cursor: pointer;
    transition: background-color 0.3s ease, opacity 0.3s ease;
}

.pagination button:disabled {
    background-color: #ccc;
    border-color: #ccc;
    cursor: not-allowed;
    opacity: 0.7;
}

.pagination button:hover:not(:disabled) {
    background-color: #5a6fd8;
}

.pagination span {
    margin: 0 1rem;
    font-weight: 600;
    color: #333;
}

.article-list {
    display: grid;
    gap: 1.5rem;
}

.no-articles {
    text-align: center;
    color: #888;
    padding: 2rem;
    border: 1px dashed #ccc;
    border-radius: 10px;
}

.article-card {
    background: #f9f9f9;
    padding: 1.5rem;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.article-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.article-title {
    font-size: 1.8rem;
    color: #333;
    margin-bottom: 0.5rem;
}

.article-meta {
    font-size: 0.9rem;
    color: #777;
    margin-bottom: 1rem;
}

.article-summary {
    font-size: 1rem;
    color: #555;
    line-height: 1.6;
    margin-bottom: 1rem;
}

.read-more {
    display: inline-block;
    background-color: #667eea;
    color: white;
    padding: 0.6rem 1.2rem;
    border-radius: 20px;
    text-decoration: none;
    font-weight: 600;
    transition: background-color 0.3s ease;
}

.read-more:hover {
    background-color: #5a6fd8;
}

@media (max-width: 768px) {
    .category-page {
        padding: 1rem;
        margin: 1rem auto;
    }

    .category-title {
        font-size: 2.2rem;
    }

    .category-controls {
        flex-direction: column;
        align-items: flex-start;
    }

    .pagination {
        width: 100%;
        display: flex;
        justify-content: space-between;
    }
}
</style>
