const saveButton = document.querySelector('#save-button');
const saveDialog = document.querySelector('#save-dialog');

saveButton.addEventListener('click', () => saveDialog.showModal());

saveDialog.addEventListener('click', (event) => {
  if (event.target === saveDialog) {
    const bounds = saveDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      saveDialog.close();
    }
  }
});