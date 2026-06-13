import '../scss/styles.scss';
import Modal from 'bootstrap/js/dist/modal';
import { DateTime } from 'luxon';

const modalEl = document.getElementById('timeModal');
const modal = new Modal(modalEl);
const hh = document.getElementById('hh');

document.getElementById('showBtn').addEventListener('click', () => {
  hh.textContent = DateTime.local()
    .setLocale('ru')
    .toFormat('dd.LL.y HH:mm:ss');
  modal.show();
});

document.querySelectorAll('[data-close]').forEach((el) => {
  el.addEventListener('click', () => modal.hide());
});
