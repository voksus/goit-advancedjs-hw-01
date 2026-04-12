import SimpleLightbox from 'simplelightbox/dist/simple-lightbox.esm.js';
import 'simplelightbox/dist/simple-lightbox.min.css';
import '../css/1-gallery.css';
import { images } from './1-gallery-data.js';

const gallery = document.querySelector('.gallery');

const elements = images
  .map(image => {
    return `
    <li class="gallery-item">
      <a class="gallery-link" href="${image.original}">
        <img
          class="gallery-image"
          src="${image.preview}"
          alt="${image.description}"
        />
      </a>
    </li>
  `;
  })
  .join('');

gallery.insertAdjacentHTML('beforeend', elements);

const lightbox = new SimpleLightbox('.gallery-link', {
  captionsData: 'alt',
  captionDelay: 250,
  overlayOpacity: 1,
});
