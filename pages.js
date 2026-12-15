// Links shared by the community sign-up and policy pages. Paste each full web address between the quotes.
const LINKS = {
  checkout: 'https://buy.stripe.com/eVqaEX3jB1So6zJcRNfw400',  // Stripe payment link for the Bold Builders Community ($29/month)
  privacy: 'privacy-policy.html',
  terms: 'terms-of-use.html'
};
const NAMES = { privacy: 'Privacy Policy', terms: 'Terms of Use' };

const notice = document.querySelector('#notice');
let timer;
function say(text) {
  notice.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => { notice.textContent = ''; }, 5000);
}
document.querySelectorAll('[data-link]').forEach(a => {
  const key = a.dataset.link;
  if (LINKS[key]) { a.href = LINKS[key]; return; }
  a.addEventListener('click', e => { e.preventDefault(); say(`Preview only: the ${NAMES[key]} has not been added yet.`); });
});
