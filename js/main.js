document.addEventListener('DOMContentLoaded', function() { //wait until the DOM fully loaded
    // Validare formular
    const form = document.querySelector('form'); //select the first form element in the document
    if(form) {
        form.addEventListener('submit', function(e) {
            const email = document.querySelector('input[type="email"]');
            const linkedin = document.querySelector('input[name="linkedin_profile"]');

            if(email && !validateEmail(email.value)) {
                e.preventDefault();
                alert('Please enter a valid email address');
            }
            //if email exist an is not valid
            //prevent form submission behavior
            //shoe alert message

            if(linkedin && !validateLinkedIn(linkedin.value)) {
                e.preventDefault();
                alert('Please enter a valid LinkedIn URL');
            }
            //la fel ca la email, doar ca pentru linkedin
        });
    }
});
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
//regular expression to check if the email format is valid
//^[^\s@]+ -> meches the begining of the string with any characters except spaces or @
//@[^\s@]+ -> ensures there is an @ symbol followed by valid characters
//\.[^\s@]+ -> ensures there is a . followed by valid characters at the end of the stirng
function validateLinkedIn(url) {
    return url.includes('linkedin.com/');
}
// check if the url contains linkedin.com/ as a sub string

//Functonalitate dark mode
document.addEventListener('DOMContentLoaded', function () { //wait for the DOM content to be fully loaded
    //select the button or element ued to toggle dark mode by it ID
    const darkModeToggle = document.getElementById('dark-mode-toggler');
    //define a function toc check if the dark-mode class is currently applied to the body
    const darkModeStatus = () => document.body.classList.contains('dark-mode');

    //check if the dark mode was previously enabled and change the text of the button accordingly
    if(localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = "Light Mode";
    }

    //add a click event listener to the dark mode toggle button
    darkModeToggle?.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const enabled = darkModeStatus();
        localStorage.setItem('darkMode', enabled ? 'enabled' : 'disabled');
        //update the toggle button text based on the current dark mode status
        darkModeToggle.textContent = enabled ? "Light Mode" : "Dark Mode";
    });

})