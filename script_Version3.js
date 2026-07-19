name=script.js
// Scholarship Data
const scholarships = [
    {id: 1, name: "Tech Future Scholarship", organization: "Google", amount: 50000, degree: "undergraduate", field: "technology", description: "Supporting talented students pursuing careers in technology and computer science.", deadline: "2024-12-31", eligibility: "GPA 3.5+, Enrolled in Tech degree"},
    {id: 2, name: "Medical Excellence Award", organization: "Harvard Medical School", amount: 75000, degree: "graduate", field: "medicine", description: "Full scholarship for exceptional medical students with research interests.", deadline: "2024-11-30", eligibility: "MD/PhD Track, Research Experience"},
    {id: 3, name: "Engineering Innovation Grant", organization: "MIT", amount: 60000, degree: "undergraduate", field: "engineering", description: "Funding for innovative engineering projects and research initiatives.", deadline: "2025-01-15", eligibility: "Engineering Major, 3.7+ GPA"},
    {id: 4, name: "Business Leaders Fund", organization: "Stanford", amount: 80000, degree: "graduate", field: "business", description: "Supporting future business leaders with scholarship funding.", deadline: "2024-12-15", eligibility: "MBA Program, Leadership Experience"},
    {id: 5, name: "Arts & Creative Expression", organization: "NEA", amount: 25000, degree: "undergraduate", field: "arts", description: "Encouraging artistic expression and creative pursuits.", deadline: "2025-02-28", eligibility: "Arts Major, Portfolio Required"},
    {id: 6, name: "Science Research Fellowship", organization: "NSF", amount: 45000, degree: "graduate", field: "science", description: "Supporting groundbreaking research in natural sciences.", deadline: "2024-10-31", eligibility: "Research Track, Published Work"},
    {id: 7, name: "Women in Technology", organization: "Microsoft", amount: 35000, degree: "undergraduate", field: "technology", description: "Empowering women in technology fields with scholarships and mentorship.", deadline: "2024-11-15", eligibility: "Female Student, Tech Major"},
    {id: 8, name: "Global Health Initiative", organization: "WHO", amount: 55000, degree: "graduate", field: "medicine", description: "Supporting healthcare professionals committed to global health.", deadline: "2025-01-31", eligibility: "Healthcare Field, Global Health Passion"},
    {id: 9, name: "Sustainable Engineering", organization: "Tesla", amount: 70000, degree: "undergraduate", field: "engineering", description: "Funding for sustainable and green engineering projects.", deadline: "2024-12-01", eligibility: "Environmental Focus, Engineering Major"},
    {id: 10, name: "Data Science Masters", organization: "IBM", amount: 65000, degree: "graduate", field: "technology", description: "Supporting advanced studies in data science and AI.", deadline: "2025-02-15", eligibility: "Data Science Program, Strong Analytics Background"},
    {id: 11, name: "Public Policy Fellowship", organization: "Kennedy School", amount: 50000, degree: "graduate", field: "arts", description: "Developing future policy makers and public leaders.", deadline: "2024-12-10", eligibility: "Public Policy Interest, Leadership Experience"},
    {id: 12, name: "STEM Excellence Award", organization: "Lockheed Martin", amount: 48000, degree: "undergraduate", field: "engineering", description: "Supporting excellence in science, technology, engineering, and mathematics.", deadline: "2025-01-20", eligibility: "STEM Major, 3.6+ GPA"}
];

let filteredScholarships = [...scholarships];
let savedScholarships = JSON.parse(localStorage.getItem('savedScholarships')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    displayScholarships(scholarships);
    setupMenuToggle();
    showToast('🎓 Welcome to ScholarAI!', 'success');
});

// Display Scholarships
function displayScholarships(data) {
    const grid = document.getElementById('scholarshipsGrid');
    if (data.length === 0) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1/-1;"><div class="empty-state-icon">🔍</div><h3>No scholarships found</h3><p>Try adjusting your filters.</p></div>`;
        return;
    }
    grid.innerHTML = data.map(scholarship => `
        <div class="scholarship-card">
            <div class="scholarship-card-header">
                <div class="scholarship-degree">${capitalizeFirst(scholarship.degree)}</div>
                <h3>${scholarship.name}</h3>
                <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">${scholarship.organization}</p>
            </div>
            <div class="scholarship-card-body">
                <div class="scholarship-amount">$${scholarship.amount.toLocaleString()}</div>
                <p>${scholarship.description}</p>
                <div class="scholarship-details">
                    <div class="detail-item"><span class="detail-label">📚 Field:</span><span>${capitalizeFirst(scholarship.field)}</span></div>
                    <div class="detail-item"><span class="detail-label">📅 Deadline:</span><span>${formatDate(scholarship.deadline)}</span></div>
                    <div class="detail-item"><span class="detail-label">✓ Eligibility:</span><span>${scholarship.eligibility}</span></div>
                </div>
            </div>
            <div class="scholarship-card-footer">
                <button class="card-btn card-btn-primary" onclick="viewDetails(${scholarship.id})">📖 Details</button>
                <button class="card-btn card-btn-secondary" onclick="toggleSave(${scholarship.id})">${isSaved(scholarship.id) ? '❤️ Saved' : '🤍 Save'}</button>
            </div>
        </div>
    `).join('');
}

// View Details
function viewDetails(id) {
    const scholarship = scholarships.find(s => s.id === id);
    if (!scholarship) return;
    const modal = document.getElementById('scholarshipModal');
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>📋 ${scholarship.name}</h2>
        <div class="modal-details">
            <div class="modal-detail-row"><span class="modal-detail-label">🏢 Organization</span><span class="modal-detail-value">${scholarship.organization}</span></div>
            <div class="modal-detail-row"><span class="modal-detail-label">💰 Award</span><span class="modal-detail-value" style="color: #10b981; font-weight: bold;">$${scholarship.amount.toLocaleString()}</span></div>
            <div class="modal-detail-row"><span class="modal-detail-label">🎓 Degree</span><span class="modal-detail-value">${capitalizeFirst(scholarship.degree)}</span></div>
            <div class="modal-detail-row"><span class="modal-detail-label">📚 Field</span><span class="modal-detail-value">${capitalizeFirst(scholarship.field)}</span></div>
            <div class="modal-detail-row"><span class="modal-detail-label">📅 Deadline</span><span class="modal-detail-value">${formatDate(scholarship.deadline)}</span></div>
            <div class="modal-detail-row"><span class="modal-detail-label">✓ Eligibility</span><span class="modal-detail-value">${scholarship.eligibility}</span></div>
        </div>
        <p style="margin-top: 1.5rem; color: #64748b;">📝 ${scholarship.description}</p>
        <button class="btn btn-primary" style="width: 100%; margin-top: 1.5rem;" onclick="applyScholarship(${scholarship.id})">🚀 Apply Now</button>
    `;
    modal.style.display = 'block';
    showToast('Scholarship details loaded! 📖', 'success');
}

// Close Modal
function closeModal() {
    document.getElementById('scholarshipModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('scholarshipModal');
    if (event.target === modal) modal.style.display = 'none';
}

// Apply
function applyScholarship(id) {
    const scholarship = scholarships.find(s => s.id === id);
    if (scholarship) {
        showToast(`Application started for "${scholarship.name}"! ✅`, 'success');
        setTimeout(() => {
            alert(`🎉 Thank you for your interest in "${scholarship.name}"!\n\n✉️ Confirmation email sent!\n\nGood luck! 🍀`);
            closeModal();
        }, 1500);
    }
}

// Save
function toggleSave(id) {
    const index = savedScholarships.indexOf(id);
    const scholarship = scholarships.find(s => s.id === id);
    if (index > -1) {
        savedScholarships.splice(index, 1);
        showToast(`Removed from saved! 💔`, 'error');
    } else {
        savedScholarships.push(id);
        showToast(`Added to saved! ❤️`, 'success');
    }
    localStorage.setItem('savedScholarships', JSON.stringify(savedScholarships));
    displayScholarships(filteredScholarships);
}

function isSaved(id) {
    return savedScholarships.includes(id);
}

// Filter
function applyFilters() {
    const degreeFilter = document.getElementById('degreeFilter').value;
    const fieldFilter = document.getElementById('fieldFilter').value;
    const amountFilter = document.getElementById('amountFilter').value;
    const searchInput = document.getElementById('searchInput').value.toLowerCase();

    filteredScholarships = scholarships.filter(scholarship => {
        let matches = true;
        if (degreeFilter && scholarship.degree !== degreeFilter) matches = false;
        if (fieldFilter && scholarship.field !== fieldFilter) matches = false;
        if (amountFilter) {
            const [min, max] = parseAmountRange(amountFilter);
            if (scholarship.amount < min || scholarship.amount > max) matches = false;
        }
        if (searchInput) {
            const searchableText = `${scholarship.name} ${scholarship.organization} ${scholarship.description}`.toLowerCase();
            if (!searchableText.includes(searchInput)) matches = false;
        }
        return matches;
    });

    displayScholarships(filteredScholarships);
    if (filteredScholarships.length > 0) {
        showToast(`🎯 Found ${filteredScholarships.length} scholarship(s)!`, 'success');
    } else {
        showToast('❌ No scholarships found. Try different filters!', 'error');
    }
}

function resetFilters() {
    document.getElementById('degreeFilter').value = '';
    document.getElementById('fieldFilter').value = '';
    document.getElementById('amountFilter').value = '';
    document.getElementById('searchInput').value = '';
    filteredScholarships = [...scholarships];
    displayScholarships(scholarships);
    showToast('🔄 Filters reset!', 'success');
}

function parseAmountRange(range) {
    const ranges = {
        '1000-5000': [1000, 5000],
        '5000-10000': [5000, 10000],
        '10000-50000': [10000, 50000],
        '50000': [50000, 1000000]
    };
    return ranges[range] || [0, 1000000];
}

// Contact
function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    const formMessage = document.getElementById('formMessage');

    if (name && email && message) {
        formMessage.textContent = '✅ Message sent successfully! We will get back to you soon.';
        formMessage.className = 'form-message success';
        formMessage.style.display = 'block';
        showToast('📧 Message sent!', 'success');
        setTimeout(() => {
            event.target.reset();
            formMessage.style.display = 'none';
        }, 5000);
    } else {
        formMessage.textContent = '❌ Please fill in all fields.';
        formMessage.className = 'form-message error';
        formMessage.style.display = 'block';
        showToast('❌ Fill all fields!', 'error');
    }
}

// Menu
function setupMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

// Scroll
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
}

// Toast
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Helpers
function showFeatureInfo(feature) {
    showToast(`✨ ${feature}`, 'success');
}

function handleSocialClick(platform) {
    showToast(`🔗 Opening ${capitalizeFirst(platform)}...`, 'success');
    setTimeout(() => {
        alert(`Visit ScholarAI on ${capitalizeFirst(platform)}!`);
    }, 1000);
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}