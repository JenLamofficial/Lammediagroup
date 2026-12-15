// Shared script for Home, Services, Community and About.
// Paste each full web address between the quotes below. Every matching button updates at once.
const LINKS = {
  booking: '',     // HighLevel calendar link (shown after the questions)
  answers: '',     // HighLevel inbound webhook URL (receives the answers)
  checkout: 'https://buy.stripe.com/eVqaEX3jB1So6zJcRNfw400',  // Stripe payment link for the Bold Builders Community ($29/month)
  privacy: 'privacy-policy.html',
  terms: 'terms-of-use.html'
};
const NAMES = { booking: 'booking link', privacy: 'privacy policy', terms: 'terms of use' };

// Hero icons that circle the ring: [angle, tilt, size, icon]
const ICONS = {
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  text: 'M4 4h16v12H11l-5 4v-4H4zM8 10h.01M12 10h.01M16 10h.01',
  send: 'm3 11 18-7-7 17-3-7zM11 14l5-5',
  calendar: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2',
  pen: 'm4 20 3-10 7-3 3 3-3 7zM4 20l6-6M14 7l3-3 3 3-3 3',
  spark: 'm10 6 2 5 5 2-5 2-2 5-2-5-5-2 5-2zM18 3v5M15.500 5.500h5',
  people: 'M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M2 20c0-8 14-8 14 0M16 4c5 0 5 8 0 8M18 14c3 1 4 3 4 6',
  page: 'M3 4h18v16H3zM3 9h18M7 13h6M7 16h4'
};
const orbit = document.querySelector('#orbit');
if (orbit) orbit.innerHTML = [
  [-58.6, 98, 40, 'page'], [-22.5, 60, 46, 'send'], [13.3, -18, 46, 'people'], [41.9, -44, 52, 'mail'], [70.2, -30, 40, 'spark'],
  [104, 20, 46, 'text'], [138, 10, 40, 'pen'], [172, 0, 50, 'calendar'], [206, 25, 42, 'send'], [240, 10, 46, 'text'], [271, 10, 42, 'mail']
].map(([a, r, s, n]) => `<i style="--a:${a}deg;--r:${r}deg;--s:${s}px"><svg viewBox="0 0 24 24"><path d="${ICONS[n]}"/></svg></i>`).join('');

// The booking questionnaire is shared by every page, so it is added here once
document.body.insertAdjacentHTML('beforeend', `<dialog id="quiz" aria-labelledby="quiz-title">
  <form id="quiz-form" novalidate>
    <div class="quiz-bar" aria-hidden="true"><span id="quiz-progress"></span></div>
    <div class="flex items-center justify-between gap-4 pl-5 pr-2 pt-2 md:pl-6">
      <p class="label text-ink-muted" id="quiz-count">Question 1 of 5</p>
      <button type="button" class="close" id="quiz-close" aria-label="Close"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button>
    </div>

    <div class="px-5 pb-6 pt-3 md:px-6">
      <h2 class="title" id="quiz-title" tabindex="-1">A few quick questions so we can prepare</h2>

      <fieldset class="quiz-step mt-5" data-step>
        <legend class="text-ink-muted">How can we reach you?</legend>
        <div class="mt-5 grid gap-4 sm:grid-cols-2">
          <label class="field"><span>First name</span><input name="first_name" autocomplete="given-name" required></label>
          <label class="field"><span>Last name</span><input name="last_name" autocomplete="family-name" required></label>
        </div>
        <label class="field mt-4"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
        <p class="small mt-2 text-ink-muted">By signing up, you agree to receive emails from Lam Media Group. You can unsubscribe at any time using the link in any email or by emailing <a class="inline-link" href="mailto:admin@lammediagroup.com">admin@lammediagroup.com</a>. See our <a class="inline-link" target="_blank" rel="noopener" href="#" data-link="privacy">Privacy Policy</a>.</p>
        <label class="field mt-4"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required></label>
        <label class="consent small mt-3"><input type="checkbox" name="sms_consent" value="yes"><span>Yes, text me. I agree to receive recurring text messages from Lam Media Group at the number I provided, including updates about events, the community, and offers. Consent is not a condition of any purchase. Message frequency varies. Message and data rates may apply. Reply STOP to cancel or HELP for help. See our <a class="inline-link" target="_blank" rel="noopener" href="#" data-link="privacy">Privacy Policy</a> and <a class="inline-link" target="_blank" rel="noopener" href="#" data-link="terms">Terms of Use</a>.</span></label>
      </fieldset>

      <fieldset class="quiz-step mt-5" data-step hidden>
        <legend class="text-ink-muted">Tell us about your business.</legend>
        <label class="field mt-5"><span>What do you do, and who do you serve?</span><textarea name="business" required></textarea></label>
        <label class="field mt-4"><span>Website or main social account (optional)</span><input name="website" autocomplete="url"></label>
      </fieldset>

      <fieldset class="quiz-step mt-5" data-step hidden>
        <legend class="text-ink-muted">Where are you stuck right now?</legend>
        <div class="mt-5 grid gap-3">
          <label class="choice"><input type="radio" name="stuck" value="Getting clear on my offer" required>Getting clear on my offer</label>
          <label class="choice"><input type="radio" name="stuck" value="Getting seen online">Getting seen online</label>
          <label class="choice"><input type="radio" name="stuck" value="Following up with leads">Following up with leads</label>
          <label class="choice"><input type="radio" name="stuck" value="Not sure yet">Not sure yet</label>
        </div>
      </fieldset>

      <fieldset class="quiz-step mt-5" data-step hidden>
        <legend class="text-ink-muted">How soon do you want to start?</legend>
        <div class="mt-5 grid gap-3">
          <label class="choice"><input type="radio" name="timing" value="Now" required>Now</label>
          <label class="choice"><input type="radio" name="timing" value="In 1 to 3 months">In 1 to 3 months</label>
          <label class="choice"><input type="radio" name="timing" value="Just exploring">Just exploring</label>
        </div>
      </fieldset>

      <fieldset class="quiz-step mt-5" data-step hidden>
        <legend class="text-ink-muted">What could you invest in marketing help each month?</legend>
        <!-- Placeholder ranges: change these to match your offers -->
        <div class="mt-5 grid gap-3">
          <label class="choice"><input type="radio" name="budget" value="Under $500" required>Under $500</label>
          <label class="choice"><input type="radio" name="budget" value="$500 to $1,500">$500 to $1,500</label>
          <label class="choice"><input type="radio" name="budget" value="$1,500 to $3,000">$1,500 to $3,000</label>
          <label class="choice"><input type="radio" name="budget" value="Over $3,000">Over $3,000</label>
          <label class="choice"><input type="radio" name="budget" value="Not sure yet">Not sure yet</label>
        </div>
      </fieldset>

      <div class="quiz-step mt-5" id="quiz-done" hidden>
        <p class="text-ink-muted" id="quiz-thanks"></p>
        <div class="mt-5 border border-line p-5" id="quiz-community" hidden>
          <p class="label text-ink-muted">A good first step</p>
          <p class="mt-2">The Bold Builders Community: networking Zooms every two weeks and a WhatsApp growth group, for $29 per month.</p>
          <a href="join.html" class="btn mt-4">Join the Community</a>
        </div>
        <p class="mt-6 font-medium">Pick a time for your intro call</p>
        <div class="calendar-slot mt-3" id="quiz-calendar"></div>
      </div>

      <p class="small mt-5 border border-line bg-raised px-4 py-3" id="quiz-notice" role="status"></p>

      <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between" id="quiz-nav">
        <button type="button" class="btn" id="quiz-back">Back</button>
        <button type="submit" class="btn dark" id="quiz-next">Next</button>
      </div>
    </div>
  </form>
</dialog>
<div id="notice" role="status"></div>`);

const notice = document.querySelector('#notice');
let timer;
const say = text => {
  const box = document.querySelector('#quiz').open ? document.querySelector('#quiz-notice') : notice;
  box.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => { box.textContent = ''; }, 5000);
};
const missing = e => { e.preventDefault(); say(`Preview only: the ${NAMES[e.currentTarget.dataset.link]} has not been added yet.`); };
document.querySelectorAll('[data-link]').forEach(a => {
  const key = a.dataset.link;
  if (key === 'booking') { a.addEventListener('click', e => { e.preventDefault(); openQuiz(); }); return; }
  if (LINKS[key]) { a.href = LINKS[key]; return; }
  a.addEventListener('click', missing);
});

// Booking questionnaire: five short steps, then the calendar
const quiz = document.querySelector('#quiz'), form = document.querySelector('#quiz-form');
const steps = [...form.querySelectorAll('[data-step]')], done = form.querySelector('#quiz-done');
const back = form.querySelector('#quiz-back'), next = form.querySelector('#quiz-next');
let step = 0;

function show(n) {
  step = n;
  steps.forEach((s, i) => { s.hidden = i !== n; });
  done.hidden = n < steps.length;
  form.querySelector('#quiz-nav').hidden = n >= steps.length;
  form.querySelector('#quiz-progress').style.transform = `scaleX(${Math.min(n + 1, steps.length) / steps.length})`;
  form.querySelector('#quiz-count').textContent = n < steps.length ? `Question ${n + 1} of ${steps.length}` : 'Almost done';
  form.querySelector('#quiz-title').textContent = n < steps.length ? 'A few quick questions so we can prepare' : 'Thank you';
  back.style.visibility = n === 0 ? 'hidden' : '';
  next.textContent = n === steps.length - 1 ? 'See available times' : 'Next';
}

function openQuiz() {
  if (step >= steps.length) { form.reset(); show(0); }
  quiz.showModal();
}

form.querySelector('#quiz-close').addEventListener('click', () => quiz.close());
quiz.addEventListener('click', e => { if (e.target === quiz) quiz.close(); });
back.addEventListener('click', () => { show(step - 1); form.querySelector('#quiz-title').focus(); });

form.addEventListener('submit', async e => {
  e.preventDefault();
  const fields = [...steps[step].querySelectorAll('input, textarea')];
  const bad = fields.find(f => !f.checkValidity());
  if (bad) { bad.reportValidity(); return; }
  if (step < steps.length - 1) { show(step + 1); form.querySelector('#quiz-title').focus(); return; }

  const data = Object.fromEntries(new FormData(form));
  data.sms_consent = data.sms_consent === 'yes' ? 'yes' : 'no';
  data.source = 'Website intro call questionnaire';
  if (LINKS.answers) {
    try { await fetch(LINKS.answers, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); }
    catch { /* still show the calendar so nobody gets stuck */ }
  }

  // Suggest the community to people who are exploring or on the smallest budget
  const early = data.timing === 'Just exploring' || data.budget === 'Under $500';
  form.querySelector('#quiz-thanks').textContent = `Thanks, ${data.first_name}. Your answers help us make the most of your call.`;
  form.querySelector('#quiz-community').hidden = !early;

  const slot = form.querySelector('#quiz-calendar');
  if (LINKS.booking) {
    const url = new URL(LINKS.booking);
    ['first_name', 'last_name', 'email', 'phone'].forEach(k => url.searchParams.set(k, data[k]));
    slot.innerHTML = '';
    const frame = document.createElement('iframe');
    frame.src = url; frame.title = 'Book your intro call';
    slot.append(frame);
  } else {
    // No calendar yet: send the answers by email so the lead is not lost
    const body = Object.entries(data).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`).join('\n');
    const mail = `mailto:admin@lammediagroup.com?subject=${encodeURIComponent('Intro call request')}&body=${encodeURIComponent(body)}`;
    slot.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = 'One last step: send us your answers and we will reply within one business day with times for your call. ';
    const a = document.createElement('a');
    a.href = mail; a.className = 'btn primary mt-4'; a.textContent = 'Send my answers';
    slot.append(p, a);
  }
  show(steps.length);
  form.querySelector('#quiz-title').focus();
});
show(0);

// Any link to "#book" (or a page opened with #book) starts the questionnaire
document.querySelectorAll('a[href$="#book"]').forEach(a => a.addEventListener('click', e => {
  if (new URL(a.href).pathname === location.pathname) { e.preventDefault(); openQuiz(); }
}));
if (location.hash === '#book') openQuiz();

// Community checkout: Stripe only opens after the box is ticked
const join = document.querySelector('#join-form');
if (join) join.addEventListener('submit', e => {
  e.preventDefault();
  const agree = document.querySelector('#agree'), error = document.querySelector('#join-error');
  if (!agree.checked) { error.textContent = 'Please tick the box to agree before joining.'; agree.focus(); return; }
  error.textContent = '';
  location.href = LINKS.checkout || 'mailto:admin@lammediagroup.com?subject=' + encodeURIComponent('Join the Bold Builders Community');
});

// Close the phone menu after a link in it is used
document.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false));

