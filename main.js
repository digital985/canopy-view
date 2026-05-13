document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Header Effect on Scroll
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Set Minimum Date for Booking Form to Today
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    const today = new Date().toISOString().split('T')[0];
    if(checkinInput && checkoutInput) {
        checkinInput.min = today;
        
        checkinInput.addEventListener('change', () => {
            checkoutInput.min = checkinInput.value;
        });
    }

    // 3. Handle Form Submission (Prototype Alert)
    const bookingForm = document.getElementById('booking-form');
    if(bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real scenario, this would send data to a backend or redirect to a booking engine.
            alert('Searching for best available rates...');
        });
    }
});