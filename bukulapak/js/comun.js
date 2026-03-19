const samplePosts = [
    {
        id: 1,
        user: {
            name: "Agra",
            handle: "@sigmagyatt",
        },
        content: "Just finished reading 'The Midnight Library' by Matt Haig. What an incredible journey through regret and second chances! Highly recommend to anyone looking for a thought-provoking read. #BookRecommendations",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        stats: {
            comments: 24,
            reposts: 12,
            likes: 156,
            shares: 8
        },
        time: "2h ago"
    },
    {
        id: 2,
        user: {
            name: "Ezra",
            handle: "@EzraGamedev",
        },
        content: "Does anyone have recommendations for books similar to 'Project Hail Mary'? I loved the science-heavy but accessible approach Andy Weir takes. #SciFiBooks #ReadingCommunity",
        stats: {
            comments: 42,
            reposts: 18,
            likes: 203,
            shares: 15
        },
        time: "5h ago"
    },
    {
        id: 3,
        user: {
            name: "Zannito",
            handle: "@toni_marclyn",
        },
        content: "I've set a goal to read 50 books this year! Currently on book #23 - 'The House in the Cerulean Sea'. Anyone else doing a reading challenge? #ReadingChallenge2024",
        image: "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        stats: {
            comments: 37,
            reposts: 25,
            likes: 289,
            shares: 12
        },
        time: "1d ago"
    },
    {
        id: 4,
        user: {
            name: "Aziz",
            handle: "@lester",
        },
        content: "Is tokyo ghoul recomended ?",
        stats: {
            comments: 7,
            reposts: 0,
            likes: 28,
            shares: 12
        },
        time: "1d ago"
    }
];

// DOM Elements
const postForm = document.getElementById('postForm');
const postContent = document.getElementById('postContent');
const postsFeed = document.getElementById('postsFeed');

// Initialize with sample posts
document.addEventListener('DOMContentLoaded', function() {
    samplePosts.forEach(post => {
        addPostToFeed(post);
    });
});

// Handle new post submission
postForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const content = postContent.value.trim();
    if (content) {
        const newPost = {
            id: Date.now(),
            user: {
                name: "You",
                handle: "@Gus Richie",
                avatar: "https://randomuser.me/api/portraits/men/32.jpg"
            },
            content: content,
            stats: {
                comments: 0,
                reposts: 0,
                likes: 0,
                shares: 0
            },
            time: "Just now"
        };
        
        addPostToFeed(newPost);
        postContent.value = '';
    }
});

// Function to add post to feed
function addPostToFeed(post) {
    const postElement = document.createElement('article');
    postElement.className = 'post';
    postElement.innerHTML = `
        <div class="post-header">
            <div class="avatar">
                <span class="material-symbols-outlined">account_circle</span>
            </div>
            <div class="post-user">
                <span class="post-user-name">${post.user.name}</span>
                <span class="post-user-handle">${post.user.handle} · ${post.time}</span>
            </div>
        </div>
        <div class="post-content">
            <p>${post.content}</p>
            ${post.image ? `<img src="${post.image}" class="post-image" alt="Post image">` : ''}
        </div>
        <div class="post-footer">
            <div class="post-stats">
                <div class="post-stat">
                    <span class="material-symbols-outlined">chat_bubble</span>
                    <span>${post.stats.comments}</span>
                </div>
                <div class="post-stat">
                    <span class="material-symbols-outlined">repeat</span>
                    <span>${post.stats.reposts}</span>
                </div>
                <div class="post-stat">
                    <span class="material-symbols-outlined">favorite</span>
                    <span>${post.stats.likes}</span>
                </div>
                <div class="post-stat">
                    <span class="material-symbols-outlined">share</span>
                    <span>${post.stats.shares}</span>
                </div>
            </div>
        </div>
    `;
    
    // Add to the top of the feed
    postsFeed.insertBefore(postElement, postsFeed.firstChild);
}