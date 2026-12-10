function selectCountry(country)
{
    localStorage.setItem('selectedCountry', country);
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

menuToggle.addEventListener('click', () => {
    navigation.classList.toggle('active');
});