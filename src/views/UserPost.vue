<template>
    <div class="user-post">
        <div class="post-header">
            <h1 class="post-title">{{ postData.title }}</h1>
            <p class="post-meta">
                By <router-link :to="`/user/${postData.userId}`" class="author-link">{{ postData.author }}</router-link>
                on {{ postData.date }}
            </p>
        </div>

        <div class="post-content">
            <p v-for="(paragraph, index) in postData.content" :key="index" class="post-paragraph">
                {{ paragraph }}
            </p>
        </div>

        <div class="post-tags">
            <span v-for="tag in postData.tags" :key="tag" class="tag-item">#{{ tag }}</span>
        </div>

        <div class="post-actions">
            <button class="btn btn-primary" @click="likePost">Like ({{ postData.likes }})</button>
            <button class="btn btn-secondary" @click="sharePost">Share</button>
            <router-link :to="`/user/${postData.userId}`" class="btn btn-outline">Back to User</router-link>
        </div>

        <div class="comments-section">
            <h2>Comments ({{ postData.comments.length }})</h2>
            <div v-if="postData.comments.length === 0" class="no-comments">
                No comments yet. Be the first to comment!
            </div>
            <div v-else class="comment-list">
                <div v-for="comment in postData.comments" :key="comment.id" class="comment-item">
                    <div class="comment-author">{{ comment.author }}</div>
                    <div class="comment-text">{{ comment.text }}</div>
                    <div class="comment-date">{{ comment.date }}</div>
                </div>
            </div>
            <div class="add-comment">
                <textarea v-model="newComment" placeholder="Add a comment..." class="comment-textarea"></textarea>
                <button class="btn btn-primary" @click="addComment">Post Comment</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, watch, onMounted } from 'vue'

// Props
const props = defineProps(['id', 'postId'])

// Reactive data
const postData = reactive({
    title: 'Loading Post...',
    author: '',
    userId: '',
    date: '',
    content: [],
    tags: [],
    likes: 0,
    comments: []
})

const newComment = ref('')

// Methods
const fetchPostData = async () => {
    // Simulate API call with postId and userId from props
    const postId = props.postId
    const userId = props.id // 'id' is the user ID from the parent route

    // Mock data for posts
    const mockPosts = {
        'user1-post1': {
            title: 'Understanding Vue Router: A Deep Dive',
            author: 'John Doe',
            userId: '1',
            date: '2024-01-10',
            content: [
                'Vue Router is the official routing library for Vue.js. It seamlessly integrates with Vue.js core to provide powerful and flexible routing capabilities for single-page applications (SPAs).',
                'One of the key features of Vue Router is its ability to handle dynamic routes. This allows you to map URL patterns to components, where parts of the URL can act as parameters. For example, a route like /users/:id can display different user profiles based on the ID provided in the URL.',
                'Lazy loading components with Vue Router is a great way to improve your application\'s performance. Instead of loading all components upfront, you can configure your routes to load components only when they are needed, reducing the initial bundle size and improving load times.',
                'Navigation guards are another powerful feature, allowing you to control navigation flow. You can use them to perform authentication checks, fetch data before entering a route, or prevent users from leaving a route.'
            ],
            tags: ['Vue.js', 'Vue Router', 'Frontend', 'SPA', 'JavaScript'],
            likes: 125,
            comments: [
                { id: 1, author: 'VueFan', text: 'Great explanation! Very helpful.', date: '2024-01-11' },
                { id: 2, author: 'DevLearner', text: 'I learned a lot about lazy loading from this.', date: '2024-01-12' }
            ]
        },
        'user1-post2': {
            title: 'Building Responsive Layouts with CSS Grid',
            author: 'John Doe',
            userId: '1',
            date: '2023-11-20',
            content: [
                'CSS Grid Layout is a two-dimensional layout system for the web. It allows you to design complex responsive web design layouts more easily and consistently across different browsers. Unlike Flexbox, which is primarily for one-dimensional layouts, Grid excels at arranging content in both rows and columns simultaneously.',
                'This article explores how to leverage CSS Grid to create flexible and adaptable layouts that look great on any device. We\'ll cover basic grid concepts, defining grid templates, placing items, and creating responsive adjustments using media queries.'
            ],
            tags: ['CSS', 'CSS Grid', 'Responsive Design', 'Web Development'],
            likes: 80,
            comments: [
                { id: 3, author: 'DesignGuru', text: 'Excellent tutorial on CSS Grid!', date: '2023-11-21' }
            ]
        },
        'user2-post1': {
            title: 'The Art of User Research: Uncovering User Needs',
            author: 'Jane Smith',
            userId: '2',
            date: '2024-02-01',
            content: [
                'User research is the systematic investigation of users and their requirements, in order to add realistic contexts and insights to the design process. It\'s a crucial step in creating products that truly meet the needs and expectations of your target audience.',
                'This post delves into various user research methodologies, including interviews, surveys, usability testing, and ethnographic studies. We\'ll discuss how to choose the right method for your project and effectively analyze the gathered data to inform your design decisions.'
            ],
            tags: ['UX', 'User Research', 'Design', 'Product Development'],
            likes: 150,
            comments: [
                { id: 4, author: 'ProductManager', text: 'Very insightful. User research is often overlooked.', date: '2024-02-02' }
            ]
        }
    }

    // Simulate loading delay
    setTimeout(() => {
        const post = mockPosts[`user${userId}-post${postId}`] || {
            title: `Post ${postId} for User ${userId}`,
            author: 'Unknown',
            userId: userId,
            date: 'N/A',
            content: ['This post could not be found or does not exist.'],
            tags: [],
            likes: 0,
            comments: []
        }

        // Update reactive object properties
        Object.assign(postData, post)
    }, 500)
}

const likePost = () => {
    postData.likes++
    alert('You liked this post!')
}

const sharePost = () => {
    alert('This post has been shared!')
}

const addComment = () => {
    if (newComment.value.trim()) {
        postData.comments.push({
            id: postData.comments.length + 1,
            author: 'Anonymous',
            text: newComment.value.trim(),
            date: new Date().toLocaleDateString()
        })
        newComment.value = ''
    }
}

// Watchers
watch(() => props.id, fetchPostData)
watch(() => props.postId, fetchPostData)

// Lifecycle hooks
onMounted(() => {
    fetchPostData()
})
</script>

<style scoped>
.user-post {
    max-width: 800px;
    margin: 2rem auto;
    padding: 2rem;
    background: white;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.post-header {
    text-align: center;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #eee;
}

.post-title {
    font-size: 2.5rem;
    color: #333;
    margin-bottom: 0.5rem;
}

.post-meta {
    font-size: 0.9rem;
    color: #666;
}

.author-link {
    color: #667eea;
    text-decoration: none;
    font-weight: 600;
}

.author-link:hover {
    text-decoration: underline;
}

.post-content {
    margin-bottom: 2rem;
}

.post-paragraph {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #444;
    margin-bottom: 1rem;
}

.post-tags {
    margin-bottom: 2rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    justify-content: center;
}

.tag-item {
    background: #e0e7ff;
    color: #667eea;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
}

.post-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 3rem;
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

.comments-section {
    margin-top: 3rem;
    border-top: 1px solid #eee;
    padding-top: 2rem;
}

.comments-section h2 {
    font-size: 1.8rem;
    color: #333;
    margin-bottom: 1.5rem;
}

.no-comments {
    color: #666;
    text-align: center;
    padding: 1rem;
    border: 1px dashed #ccc;
    border-radius: 10px;
}

.comment-list {
    display: grid;
    gap: 1rem;
    margin-bottom: 1.5rem;
}

.comment-item {
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 10px;
    border-left: 4px solid #667eea;
}

.comment-author {
    font-weight: 600;
    color: #333;
    margin-bottom: 0.25rem;
}

.comment-text {
    color: #555;
    line-height: 1.6;
}

.comment-date {
    font-size: 0.8rem;
    color: #888;
    text-align: right;
    margin-top: 0.5rem;
}

.add-comment {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.comment-textarea {
    width: 100%;
    min-height: 100px;
    padding: 1rem;
    border: 1px solid #ddd;
    border-radius: 10px;
    font-family: inherit;
    font-size: 1rem;
    resize: vertical;
}

@media (max-width: 768px) {
    .user-post {
        padding: 1rem;
        margin: 1rem auto;
    }

    .post-title {
        font-size: 2rem;
    }

    .post-actions {
        flex-direction: column;
        align-items: center;
    }

    .btn {
        width: 200px;
    }
}
</style>
