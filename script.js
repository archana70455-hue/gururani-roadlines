
/* =====================================
   1. DISPLAY CURRENT YEAR
===================================== */

const yearElements = document.querySelectorAll(".year");

yearElements.forEach(function(element) {
    element.textContent = new Date().getFullYear();
});


/* =====================================
   2. CONTACT FORM
===================================== */

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const message = document.getElementById("formMessage");

        message.textContent =
            "Thank you for your enquiry! This is a demo form. Backend connection is required to receive your details.";

        message.style.color = "#10243a";

        enquiryForm.reset();

    });

}


/* =====================================
   3. FAQ SEARCH
===================================== */

const faqSearch = document.getElementById("faqSearch");

if (faqSearch) {

    faqSearch.addEventListener("input", function() {

        const searchText = this.value.toLowerCase().trim();

        const questions = document.querySelectorAll(".faq-item");

        const faqGroups = document.querySelectorAll(".faq-group");

        let found = 0;

        questions.forEach(function(item) {

            const question = item.textContent.toLowerCase();

            if (question.includes(searchText)) {

                item.style.display = "block";
                found++;

            } else {

                item.style.display = "none";

            }

        });


        /* Hide empty FAQ groups */

        faqGroups.forEach(function(group) {

            const visibleQuestions = group.querySelectorAll(
                '.faq-item:not([style*="display: none"])'
            );

            group.style.display =
                visibleQuestions.length > 0 ? "block" : "none";

        });


        /* Show no results message */

        const noResults = document.getElementById("noResults");

        if (noResults) {

            noResults.style.display =
                found === 0 ? "block" : "none";

        }

    });

}
