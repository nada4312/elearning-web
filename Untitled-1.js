// ---------- VANILLA JS ----------
document.addEventListener('DOMContentLoaded', function() {

    const facultyFilter = document.querySelector('.filters select:first-of-type');
    const sortSelect = document.querySelector('.filters select:last-of-type');
    const courseGrid = document.querySelector('.course-grid');
    const courseCards = Array.from(document.querySelectorAll('.course-card'));

    // ---------- FACULTY FILTER ----------
    facultyFilter.addEventListener('change', () => {
        const selected = facultyFilter.value.toLowerCase();

        courseCards.forEach(card => {
            const faculty = card.querySelector('.course-faculty')
                                .textContent.toLowerCase();

            card.style.display =
                selected === "all" || faculty.includes(selected)
                ? "flex"
                : "none";
        });
    });

    // ---------- SORT COURSES ----------
    sortSelect.addEventListener('change', () => {
        const sorted = courseCards.slice();

        sorted.sort((a, b) => {
            const A = a.querySelector('.course-title').textContent.toLowerCase();
            const B = b.querySelector('.course-title').textContent.toLowerCase();

            if (sortSelect.value === 'Newest') return -1;
            if (sortSelect.value === 'Oldest') return 1;
            return A.localeCompare(B);
        });

        sorted.forEach(card => courseGrid.appendChild(card));
    });

});

// ---------- JQUERY ----------
$(document).ready(function() {

    // ---------- SEARCH ----------
    $('.filters input').on('input', function() {
        let query = $(this).val().toLowerCase();

        $('.course-card').each(function() {
            let title = $(this).find('.course-title').text().toLowerCase();
            let faculty = $(this).find('.course-faculty').text().toLowerCase();

            $(this).toggle(title.includes(query) || faculty.includes(query));
        });
    });

    // ---------- CLICKABLE CARDS ----------
    $('.course-card').on('click', function() {
        const page = $(this).data('page');
        if (page) {
            window.location.href = page;
        }
    });
    
    
});
