import { renderSakshiPage, renderSurprisePage } from '../views/sakshiPage.js';

export function getSakshiPage(_req, res) {
  res.status(200).type('html').send(renderSakshiPage());
}

export function getSurprisePage(_req, res) {
  res.status(200).type('html').send(renderSurprisePage());
}
