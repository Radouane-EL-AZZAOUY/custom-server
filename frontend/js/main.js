import { submitContact } from './apiClient.js';
import { fetchTop10FromItunes } from './top10Service.js';
import {
  getFormData,
  showSubmitMessage,
  downloadJson,
  renderTop10,
  showTop10Loading,
  showTop10Error,
  showTop10Empty,
} from './ui.js';

function setupFormHandler() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { name, email } = getFormData();
    const data = { nom: name, email };

    try {
      const result = await submitContact(data);
      if (result.ok) {
        showSubmitMessage('Saved successfully.');
      }
    } catch (err) {
      console.error('Server save failed:', err);
      showSubmitMessage('Save failed. Please try again.');
    }

    downloadJson(data);
  });
}

function setupTop10Handler() {
  const btn = document.getElementById('btn-top10');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    showTop10Loading();

    try {
      const songs = await fetchTop10FromItunes(10);
      if (songs.length === 0) {
        showTop10Empty();
      } else {
        renderTop10(songs);
      }
    } catch (err) {
      console.error(err);
      showTop10Error(err.message);
    }
  });
}

function init() {
  setupFormHandler();
  setupTop10Handler();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
