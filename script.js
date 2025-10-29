document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling for navigation links

    document.querySelectorAll('nav ul li a').forEach(anchor => {

        anchor.addEventListener('click', function (e) {

            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({

                behavior: 'smooth'

            });

        });

    });

    // Handle contact form submission

    const contactForm = document.getElementById('contact-form');

    const formMessages = document.getElementById('form-messages');

    if (contactForm) {

        contactForm.addEventListener('submit', function (e) {

            e.preventDefault();

            // In a real application, you would send this data to a backend server.

            // For this example, we'll just simulate a submission.

            const name = document.getElementById('name').value;

            const email = document.getElementById('email').value;

            const message = document.getElementById('message').value;

            console.log('Form Submitted:', { name, email, message });

            // Simulate a successful submission

            formMessages.classList.remove('hidden', 'error');

            formMessages.classList.add('success');

            formMessages.textContent = 'Thank you for your message, Deepak! I will get back to you soon.';

            contactForm.reset(); // Clear the form

            // Hide message after a few seconds

            setTimeout(() => {

                formMessages.classList.add('hidden');

            }, 5000);

            // You could also simulate an error

            /*

            formMessages.classList.remove('hidden', 'success');

            formMessages.classList.add('error');

            formMessages.textContent = 'Oops! Something went wrong. Please try again later.';

            */

        });

    }

});