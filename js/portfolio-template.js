"use strict";
import { portfolio } from "./db-portfolio.js";

const portfolioEl = document.querySelector(".portfolio__content");

function portfolioMarkup(portfolio) {
  for (let i = 0; i < portfolio.length; i++) {
    portfolioEl.insertAdjacentHTML("beforeEnd",
    `
		<article class="portfolio__card">
			<h2 class="hidden">${portfolio[i].title}</h2>
			<div class="portfolio__card-overlay">
				<a href="${portfolio[i].url}" class="portfolio__card-link" target="_blank">${portfolio[i].title}</a>
				<p>${portfolio[i].version}</p>
			</div>
			<img src="images/${portfolio[i].image}" alt="clothing-store">
		</article>
		`
    );
  }
}

portfolioMarkup(portfolio);
