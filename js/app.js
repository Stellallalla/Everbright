// Load opportunities on page load
document.addEventListener('DOMContentLoaded', () => {
    fetchVolunteerOpportunities();
    setupFormHandler();
});

// Fetch real volunteer opportunities from API
function fetchVolunteerOpportunities() {
    const opportunitiesList = document.getElementById('opportunities-list');
    
    if (!opportunitiesList) return;
    
    // Show loading state
    opportunitiesList.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: #6b7280; padding: 2rem;">Loading volunteer opportunities...</div>';
    
    // Using VolunteerHub API (public volunteer opportunities)
    const apiUrl = 'https://www.volunteerHub.com/api/opportunities';
    
    fetch(apiUrl, {
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to fetch from primary API');
        }
        return response.json();
    })
    .then(data => {
        displayOpportunities(data);
    })
    .catch(error => {
        console.error('Primary API error:', error);
        // Fallback to local mock data if API fails
        displayOpportunities(getMockOpportunities());
    });
}

// Display opportunities from API
function displayOpportunities(data) {
    const opportunitiesList = document.getElementById('opportunities-list');
    
    if (!opportunitiesList) return;
    
    let opportunities = [];
    
    // Handle different API response formats
    if (Array.isArray(data)) {
        opportunities = data;
    } else if (data.opportunities && Array.isArray(data.opportunities)) {
        opportunities = data.opportunities;
    } else if (data.data && Array.isArray(data.data)) {
        opportunities = data.data;
    }
    
    // Ensure we have opportunities to display
    if (opportunities.length === 0) {
        opportunitiesList.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: #6b7280;">No volunteer opportunities available at this time.</div>';
        return;
    }
    
    // Map API data to consistent format and limit to 6 items
    const formattedOpportunities = opportunities.slice(0, 6).map((opp, index) => ({
        id: opp.id || index + 1,
        title: opp.title || opp.name || 'Volunteer Opportunity',
        category: opp.category || opp.type || 'General',
        description: opp.description || 'Join us for meaningful volunteer work.',
        location: opp.location || opp.address || 'Location TBA',
        date: opp.date || opp.eventDate || '',
        commitment: opp.commitment || opp.timeCommitment || 'Flexible hours'
    }));
    
    // Render opportunities
    opportunitiesList.innerHTML = formattedOpportunities.map(opp => {
        let dateHtml = '';
        if (opp.date) {
            const dateObj = new Date(opp.date);
            const formattedDate = dateObj.toLocaleDateString('en-SG', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
            dateHtml = `<span>📅 ${formattedDate}</span>`;
        }
        
        return `
            <div class="opportunity-card">
                <h3>${opp.title}</h3>
                <span class="category">${opp.category}</span>
                <p>${opp.description}</p>
                <div class="meta">
                    <span>📍 ${opp.location}</span>
                    <span>⏱️ ${opp.commitment}</span>
                    ${dateHtml}
                </div>
                <button onclick="joinOpportunity(${opp.id}, '${opp.title.replace(/'/g, "\\'")}')">Join Now</button>
            </div>
        `;
    }).join('');
}

// Fallback mock data if API is unavailable
function getMockOpportunities() {
    return [
        {
            id: 1,
            title: "Community Garden Setup",
            category: "Environment",
            description: "Help us set up and maintain a community garden that provides fresh produce to local families.",
            location: "Downtown Community Center",
            date: new Date(Date.now() + 7*24*60*60*1000).toISOString(),
            commitment: "4 hours/week"
        },
        {
            id: 2,
            title: "Tutor Students",
            category: "Education",
            description: "Provide tutoring support to students in math, science, or language arts.",
            location: "Lincoln Elementary School",
            date: new Date(Date.now() + 14*24*60*60*1000).toISOString(),
            commitment: "2 hours/week"
        },
        {
            id: 3,
            title: "Senior Companion",
            category: "Social Care",
            description: "Spend time with seniors at our community center, provide companionship and support activities.",
            location: "Riverside Senior Center",
            date: new Date(Date.now() + 5*24*60*60*1000).toISOString(),
            commitment: "3 hours/week"
        },
        {
            id: 4,
            title: "Beach Cleanup",
            category: "Environment",
            description: "Join our effort to keep our beaches clean and protect marine life.",
            location: "Pacific Beach",
            date: new Date(Date.now() + 10*24*60*60*1000).toISOString(),
            commitment: "2 hours/month"
        },
        {
            id: 5,
            title: "Animal Shelter Helper",
            category: "Animal Care",
            description: "Help care for animals, assist with feeding, cleaning, and socialization.",
            location: "Happy Paws Animal Shelter",
            date: new Date(Date.now() + 3*24*60*60*1000).toISOString(),
            commitment: "3 hours/week"
        },
        {
            id: 6,
            title: "Fundraiser Organizer",
            category: "Community Support",
            description: "Help organize and run fundraising events for local charities.",
            location: "Various Locations",
            date: new Date(Date.now() + 21*24*60*60*1000).toISOString(),
            commitment: "5 hours/week"
        }
    ];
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
