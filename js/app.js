// Sample volunteer opportunities data
const opportunities = [
    {
        id: 1,
        title: "Community Garden Setup",
        category: "Environment",
        description: "Help us set up and maintain a community garden that provides fresh produce to local families.",
        location: "Downtown Community Center",
        commitment: "4 hours/week"
    },
    {
        id: 2,
        title: "Tutor Students",
        category: "Education",
        description: "Provide tutoring support to students in math, science, or language arts.",
        location: "Lincoln Elementary School",
        commitment: "2 hours/week"
    },
    {
        id: 3,
        title: "Senior Companion",
        category: "Social Care",
        description: "Spend time with seniors at our community center, provide companionship and support activities.",
        location: "Riverside Senior Center",
        commitment: "3 hours/week"
    },
    {
        id: 4,
        title: "Beach Cleanup",
        category: "Environment",
        description: "Join our effort to keep our beaches clean and protect marine life.",
        location: "Pacific Beach",
        commitment: "2 hours/month"
    },
    {
        id: 5,
        title: "Animal Shelter Helper",
        category: "Animal Care",
        description: "Help care for animals, assist with feeding, cleaning, and socialization.",
        location: "Happy Paws Animal Shelter",
        commitment: "3 hours/week"
    },
    {
        id: 6,
        title: "Fundraiser Organizer",
        category: "Community Support",
        description: "Help organize and run fundraising events for local charities.",
        location: "Various Locations",
        commitment: "5 hours/week"
    }
];

// Load opportunities on page load
document.addEventListener('DOMContentLoaded', () => {
    loadOpportunities();
    setupFormHandler();
});

// Load and display opportunities
function loadOpportunities() {
    const opportunitiesList = document.getElementById('opportunities-list');
    
    if (!opportunitiesList) return;
    
    opportunitiesList.innerHTML = opportunities.map(opp => `
        <div class="opportunity-card">
            <h3>${opp.title}</h3>
            <span class="category">${opp.category}</span>
            <p>${opp.description}</p>
            <div class="meta">
                <span>📍 ${opp.location}</span>
                <span>⏱️ ${opp.commitment}</span>
            </div>
            <button onclick="joinOpportunity(${opp.id}, '${opp.title}')">Join Now</button>
        </div>
    `).join('');
}

// Handle opportunity join action
function joinOpportunity(id, title) {
    alert(`Great! You've expressed interest in "${title}". We'll send you more details soon!`);
    console.log(`User joined opportunity: ${id}`);
}

// Setup contact form handler
function setupFormHandler() {
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        
        // Log form submission (in a real app, this would send to a server)
        console.log('Contact form submitted:', {
            name: name,
            email: contactForm.querySelector('input[type="email"]').value,
            message: contactForm.querySelector('textarea').value
        });
        
        // Show confirmation
        alert(`Thank you, ${name}! We've received your message and will get back to you soon.`);
        contactForm.reset();
    });
}

// Smooth scroll for navigation links
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// CTA Button handler
document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            const opportunitiesSection = document.getElementById('opportunities');
            if (opportunitiesSection) {
                opportunitiesSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});

// Scroll to contact section
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}
