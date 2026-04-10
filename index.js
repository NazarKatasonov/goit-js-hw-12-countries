import debounce from "lodash.debounce";
import fetchCountries from "./fetchCountries";
import { alert } from "@pnotify/core";

const input = document.querySelector("#search-input");
const list = document.querySelector("#country-list");
const info = document.querySelector("#country-info");

input.addEventListener("input", debounce(onSearch, 500));

function onSearch(e) {
  const query = e.target.value.trim();

  clearMarkup();

  if (!query) return;

  fetchCountries(query).then(renderCountries).catch(handleError);
}

function renderCountries(countries) {
  if (countries.length > 10) {
    showNotification();
    return;
  }

  if (countries.length >= 2 && countries.length <= 10) {
    renderCountryList(countries);
    return;
  }

  if (countries.length === 1) {
    renderCountryCard(countries[0]);
  }
}

function renderCountryList(countries) {
  const markup = countries
    .map((country) => `<li>${country.name}</li>`)
    .join("");

  list.innerHTML = markup;
}

function renderCountryCard(country) {
  const languages = country.languages.map((lang) => lang.name).join(", ");

  const markup = `
    <h2>${country.name}</h2>
    <p><b>Столиця:</b> ${country.capital}</p>
    <p><b>Населення:</b> ${country.population}</p>
    <p><b>Мови:</b> ${languages}</p>
    <img src="${country.flag}" width="200" />
  `;

  info.innerHTML = markup;
}

function clearMarkup() {
  list.innerHTML = "";
  info.innerHTML = "";
}

function showNotification() {
  alert({
    text: "Занадто багато результатів. Уточніть запит!",
  });
}

function handleError() {
  alert({
    text: "Нічого не знайдено",
  });
}
