import { renderSakshiPage, renderSurprisePage } from '../views/sakshiPage.js';
import { renderEveningPage } from '../views/sakshiEveningPage.js';

export function getSakshiPage(_req, res) {
  res.status(200).type('html').send(renderSakshiPage());
}

export function getSurprisePage(_req, res) {
  res.status(200).type('html').send(renderSurprisePage());
}

export function getEveningPage(_req, res) {
  res.status(200).type('html').send(renderEveningPage());
}
