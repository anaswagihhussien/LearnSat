// courses-dynamic.js
// Dynamic filtering and search for courses page
// By Cascade AI - Modular, clean, and well-commented

// Sample data - replace with API in production
const coursesData = [
  {
    id: 1,
    title: "Advanced JavaScript Development",
    category: "Programming",
    level: "Intermediate",
    duration: 15,
    price: 89,
    rating: 4.8,
    reviews: 89,
    students: 1245,
    instructor: "Dr. Marcus Thompson",
    image: "assets/img/education/courses-3.webp",
    badge: "Best Seller",
    description: "Master advanced JavaScript concepts and modern development practices.",
    isFree: false
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    category: "Design",
    level: "Beginner",
    duration: 8,
    price: 0,
    rating: 4.6,
    reviews: 156,
    students: 2891,
    instructor: "Sarah Johnson",
    image: "assets/img/education/courses-7.webp",
    badge: "Free",
    description: "Learn the fundamentals of user interface and user experience design.",
    isFree: true
  },
  {
    id: 3,
    title: "Digital Marketing Strategies",
    category: "Business",
    level: "Beginner",
    duration: 22,
    price: 149,
    rating: 5.0,
    reviews: 42,
    students: 678,
    instructor: "David Rodriguez",
    image: "assets/img/education/courses-12.webp",
    badge: "New",
    description: "Comprehensive guide to modern digital marketing techniques.",
    isFree: false
  },
  {
    id: 4,
    title: "Machine Learning with Python",
    category: "Programming",
    level: "Advanced",
    duration: 35,
    price: 199,
    rating: 4.7,
    reviews: 73,
    students: 534,
    instructor: "Prof. Anna Chen",
    image: "assets/img/education/courses-5.webp",
    badge: "",
    description: "Deep dive into machine learning algorithms and Python implementation.",
    isFree: false
  },
  {
    id: 5,
    title: "Social Media Marketing",
    category: "Marketing",
    level: "Intermediate",
    duration: 12,
    price: 59,
    rating: 4.5,
    reviews: 234,
    students: 3457,
    instructor: "Michael Davis",
    image: "assets/img/education/courses-9.webp",
    badge: "Popular",
    description: "Master social media marketing across all major platforms.",
    isFree: false
  },
  {
    id: 6,
    title: "Graphic Design Mastery",
    category: "Design",
    level: "Intermediate",
    duration: 18,
    price: 99,
    rating: 4.9,
    reviews: 127,
    students: 1892,
    instructor: "Lisa Martinez",
    image: "assets/img/education/courses-14.webp",
    badge: "Certificate",
    description: "Complete guide to professional graphic design principles and tools.",
    isFree: false
  }
];

let filteredCourses = [...coursesData];
let currentSort = 'popular';

document.addEventListener('DOMContentLoaded', function() {
  initializeFilters();
  initializeSearch();
  initializeSort();
  renderCourses(filteredCourses);
  updateResultsCount();
});

function initializeFilters() {
  const filterCheckboxes = document.querySelectorAll('.filter-checkbox input[type="checkbox"]');
  filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      if (this.parentElement.textContent.trim().includes('All')) {
        const filterGroup = this.closest('.filter-group');
        const otherCheckboxes = filterGroup.querySelectorAll('input[type="checkbox"]:not(:first-child)');
        if (this.checked) {
          otherCheckboxes.forEach(cb => cb.checked = false);
        }
      } else {
        const filterGroup = this.closest('.filter-group');
        const allCheckbox = filterGroup.querySelector('input[type="checkbox"]:first-child');
        if (this.checked && allCheckbox) {
          allCheckbox.checked = false;
        }
      }
      applyFilters();
    });
  });
}

function initializeSearch() {
  const searchInput = document.querySelector('.search-box input');
  let searchTimeout;
  searchInput.addEventListener('input', function() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      applyFilters();
    }, 300);
  });
}

function initializeSort() {
  const sortSelect = document.querySelector('.sort-dropdown select');
  sortSelect.addEventListener('change', function() {
    currentSort = this.value;
    applySorting();
  });
}

function applyFilters() {
  const searchTerm = document.querySelector('.search-box input').value.toLowerCase();
  const categoryCheckboxes = document.querySelectorAll('.filter-group:nth-child(1) .filter-checkbox input[type="checkbox"]:checked');
  const selectedCategories = Array.from(categoryCheckboxes).map(cb => cb.parentElement.textContent.trim()).filter(cat => cat !== 'All Categories');
  const levelCheckboxes = document.querySelectorAll('.filter-group:nth-child(2) .filter-checkbox input[type="checkbox"]:checked');
  const selectedLevels = Array.from(levelCheckboxes).map(cb => cb.parentElement.textContent.trim()).filter(level => level !== 'All Levels');
  const durationCheckboxes = document.querySelectorAll('.filter-group:nth-child(3) .filter-checkbox input[type="checkbox"]:checked');
  const selectedDurations = Array.from(durationCheckboxes).map(cb => cb.parentElement.textContent.trim());
  const priceCheckboxes = document.querySelectorAll('.filter-group:nth-child(4) .filter-checkbox input[type="checkbox"]:checked');
  const selectedPrices = Array.from(priceCheckboxes).map(cb => cb.parentElement.textContent.trim());
  filteredCourses = coursesData.filter(course => {
    const matchesSearch = !searchTerm || course.title.toLowerCase().includes(searchTerm) || course.description.toLowerCase().includes(searchTerm) || course.instructor.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(course.category);
    const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(course.level);
    const matchesDuration = selectedDurations.length === 0 || selectedDurations.some(duration => {
      if (duration === 'Under 5 hours') return course.duration < 5;
      if (duration === '5-20 hours') return course.duration >= 5 && course.duration <= 20;
      if (duration === '20+ hours') return course.duration > 20;
      return false;
    });
    const matchesPrice = selectedPrices.length === 0 || selectedPrices.some(price => {
      if (price === 'Free') return course.isFree;
      if (price === 'Paid') return !course.isFree;
      return false;
    });
    return matchesSearch && matchesCategory && matchesLevel && matchesDuration && matchesPrice;
  });
  applySorting();
}

function applySorting() {
  switch(currentSort) {
    case 'Most Popular':
    case 'popular':
      filteredCourses.sort((a, b) => b.students - a.students);
      break;
    case 'Newest First':
      filteredCourses.sort((a, b) => b.id - a.id);
      break;
    case 'Price: Low to High':
      filteredCourses.sort((a, b) => a.price - b.price);
      break;
    case 'Price: High to Low':
      filteredCourses.sort((a, b) => b.price - a.price);
      break;
    case 'Duration: Short to Long':
      filteredCourses.sort((a, b) => a.duration - b.duration);
      break;
  }
  renderCourses(filteredCourses);
  updateResultsCount();
}

function renderCourses(courses) {
  const coursesGrid = document.querySelector('.courses-grid .row');
  if (courses.length === 0) {
    coursesGrid.innerHTML = `
      <div class="col-12">
        <div class="no-results">
          <i class="bi bi-search"></i>
          <h3>No courses found</h3>
          <p>Try adjusting your filters or search terms</p>
          <button class="btn btn-primary" onclick="clearAllFilters()">Clear Filters</button>
        </div>
      </div>
    `;
    return;
  }
  coursesGrid.innerHTML = courses.map(course => `
    <div class="col-lg-6 col-md-6">
      <div class="course-card" data-aos="fade-up" data-aos-delay="100">
        <div class="course-image">
          <img src="${course.image}" alt="${course.title}" class="img-fluid">
          ${course.badge ? `<div class="course-badge ${course.badge === 'Free' ? 'badge-free' : course.badge === 'New' ? 'badge-new' : course.badge === 'Certificate' ? 'badge-certificate' : ''}">${course.badge}</div>` : ''}
          ${!course.isFree ? `<div class="course-price">$${course.price}</div>` : ''}
        </div>
        <div class="course-content">
          <div class="course-meta">
            <span class="category">${course.category}</span>
            <span class="level">${course.level}</span>
          </div>
          <h3>${course.title}</h3>
          <p>${course.description}</p>
          <div class="course-stats">
            <div class="stat">
              <i class="bi bi-clock"></i>
              <span>${course.duration} hours</span>
            </div>
            <div class="stat">
              <i class="bi bi-people"></i>
              <span>${course.students.toLocaleString()} students</span>
            </div>
            <div class="rating">
              ${generateStars(course.rating)}
              <span>${course.rating} (${course.reviews} reviews)</span>
            </div>
          </div>
          <div class="instructor-info">
            <img src="assets/img/person/person-m-3.webp" alt="${course.instructor}" class="instructor-avatar">
            <span class="instructor-name">${course.instructor}</span>
          </div>
          <a href="course-details.html?id=${course.id}" class="btn-course">
            ${course.isFree ? 'Start Free Course' : 'Enroll Now'}
          </a>
        </div>
      </div>
    </div>
  `).join('');
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let starsHTML = '';
  for (let i = 0; i < fullStars; i++) {
    starsHTML += '<i class="bi bi-star-fill"></i>';
  }
  if (hasHalfStar) {
    starsHTML += '<i class="bi bi-star-half"></i>';
  }
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    starsHTML += '<i class="bi bi-star"></i>';
  }
  return starsHTML;
}

function updateResultsCount() {
  const existingCount = document.querySelector('.results-count');
  if (existingCount) {
    existingCount.remove();
  }
  const coursesHeader = document.querySelector('.courses-header');
  const countElement = document.createElement('div');
  countElement.className = 'results-count';
  countElement.innerHTML = `
    <span>Showing ${filteredCourses.length} of ${coursesData.length} courses</span>
  `;
  coursesHeader.appendChild(countElement);
}

function clearAllFilters() {
  document.querySelector('.search-box input').value = '';
  const allCheckboxes = document.querySelectorAll('.filter-checkbox input[type="checkbox"]');
  allCheckboxes.forEach(checkbox => {
    checkbox.checked = checkbox.parentElement.textContent.trim().includes('All');
  });
  document.querySelector('.sort-dropdown select').value = 'Sort by: Most Popular';
  currentSort = 'popular';
  applyFilters();
}
