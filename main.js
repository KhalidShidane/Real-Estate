document.addEventListener("DOMContentLoaded", function() {

    // 1. Shaqada Badhanka Jacaylka (Favorite Heart Button Toggle)
    const favButtons = document.querySelectorAll('.fav-btn');
    favButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const icon = this.querySelector('i');
            
            // Haddii uu markaa casaan yahay ka dhig madhan, haddii kalena u beddel casaan fidsan
            if (icon.classList.contains('fa-regular')) {
                icon.classList.remove('fa-regular');
                icon.classList.add('fa-solid');
                icon.style.color = 'red';
                alert("Property added to your Favorites!");
            } else {
                icon.classList.remove('fa-solid');
                icon.classList.add('fa-regular');
                icon.style.color = '';
                alert("Property removed from your Favorites!");
            }
        });
    });

    // 2. Fariinta marka Form-ka fariimaha la gudbiyo (Agent Contact Form Submission)
    const agentForm = document.getElementById('agent-form');
    if (agentForm) {
        agentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Thank you! Your inquiry message has been sent successfully to the listing agent.");
            agentForm.reset();
        });
    }

    // 3. Bedroom Filter Selector toggling
    const filterSizes = document.querySelectorAll('.btn-size');
    filterSizes.forEach(btn => {
        btn.addEventListener('click', function() {
            filterSizes.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
});