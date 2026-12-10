const headerTitles = new Map();

headerTitles.set(Country.Italy, `<span style="color:green">Coo</span><span style="color:white">k</span><span style="color:red">Old🍕</span>`);
headerTitles.set(Country.France, `<span style="color:blue">Coo</span><span style="color:white">k</span><span style="color:red">Old🥖</span>`);
headerTitles.set(Country.Japan, `<span style="color:white">Coo</span><span style="color:red">k</span><span style="color:white">Old🍱</span>`);
headerTitles.set(Country.Ukraine, `<span style="color:lightskyblue">Cook</span><span style="color:yellow">Old🥟</span>`);
headerTitles.set(Country.Saved, `<span style="color: rgb(65, 65, 65);">Cook</span><span style="color:grey">Old</span>`);

let selectedCountry = localStorage.getItem('selectedCountry');
let titleStyle = headerTitles.get(selectedCountry);

document.querySelector('.header-title').innerHTML = titleStyle;
document.title = selectedCountry[0].toUpperCase() + selectedCountry.substring(1);