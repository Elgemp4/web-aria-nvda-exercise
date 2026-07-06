// Exercice Web Accessibility & ARIA avec NVDA
// Cette base fonctionne visuellement, mais elle contient volontairement des problèmes d'accessibilité.
// Le compétiteur doit corriger le HTML, le CSS et ce JavaScript.
console.log("ici")
const form = document.querySelector('#registration-form')
const globalMessage = document.querySelector('#global-message')
const modal = document.querySelector('#confirm-modal')
const openModalButton = document.querySelector('#open-modal')
const closeModalButton = document.querySelector('#close-modal')
const confirmModalAction = document.querySelector('#confirm-modal-action')

document.querySelectorAll('.details-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.querySelector(`#${button.dataset.target}`)
    const isHidden = target.hasAttribute('hidden')

    if (isHidden) {
      target.removeAttribute('hidden')
      button.textContent = 'Masquer détails'
      button.ariaExpanded = true
    } else {
      target.setAttribute('hidden', '')
      button.textContent = 'Voir détails'
      button.ariaExpanded = false

    }
  })
})

form.addEventListener('submit', (event) => {
  event.preventDefault()

  const fullname = document.querySelector('#fullname')
  const email = document.querySelector('#email')
  const workshop = document.querySelector('#workshop')
  const terms = document.querySelector('#terms')

  clearErrors()

  let firstInvalidField = null

  if (!fullname.value.trim()) {
    showError('fullname', 'Le nom complet est obligatoire.')
    firstInvalidField = firstInvalidField || fullname
  }

  if (!email.value.trim()) {
    showError('email', 'L’adresse email est obligatoire.')
    firstInvalidField = firstInvalidField || email
  }

  if (!workshop.value) {
    showError('workshop', 'Veuillez choisir un atelier.')
    firstInvalidField = firstInvalidField || workshop
  }

  if (!terms.checked) {
    showError('terms', 'Vous devez accepter les conditions.')
    firstInvalidField = firstInvalidField || terms
  }

  if (firstInvalidField) {
    globalMessage.textContent = 'Le formulaire contient des erreurs.'
    globalMessage.className = 'global-message'
    firstInvalidField.focus()
    // TODO : annoncer le message global avec aria-live
    return
  }

  globalMessage.textContent = 'Inscription validée.'
  globalMessage.className = 'global-message success'
})

function showError(id, message) {
  const input = document.querySelector(`#${id}`)
  const errorElement = document.querySelector(`#${id}-error`);
  errorElement.textContent = message
  input.ariaInvalid = true
  input.ariaErrorMessageElements = [errorElement]
}

function clearErrors() {
  document.querySelectorAll('.error').forEach((error) => {
    error.textContent = ''
  })
  document.querySelectorAll('input').forEach((input) => {
    input.ariaInvalid = false
    input.ariaErrorMessageElements = null
  });

}

openModalButton.addEventListener('click', () => {
  modal.removeAttribute('hidden')
  modal.querySelector("#confirm-modal-action").focus()
})

function closeModal() {
  modal.setAttribute('hidden', '')
  openModalButton.focus()
}

closeModalButton.addEventListener('click', closeModal)
confirmModalAction.addEventListener('click', closeModal)

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hasAttribute('hidden')) {
    closeModal()
  }
})
