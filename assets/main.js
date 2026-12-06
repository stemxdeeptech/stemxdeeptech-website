// STEMx DeepTech — menu, hero trace length, waitlist form
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Hero trace: set exact path length so the draw animation is clean
  var trace = document.querySelector('.scope .trace');
  if (trace && trace.getTotalLength) {
    trace.style.setProperty('--len', Math.ceil(trace.getTotalLength()));
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Waitlist form
  var form = document.getElementById('waitlist');
  if (!form) return;
  var status = form.querySelector('.form-status');

  // Preselect topic from ?topic=
  var topic = new URLSearchParams(location.search).get('topic');
  var select = form.querySelector('#topic');
  if (topic && select && select.querySelector('option[value="' + topic + '"]')) select.value = topic;

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
      status.className = 'form-status err';
      status.textContent = 'The form is not connected yet. Please email hello@stemxdeeptech.com instead.';
      return;
    }
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    status.className = 'form-status';
    status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('bad status');
        form.reset();
        status.className = 'form-status ok';
        status.textContent = form.querySelector('input[name="form"][value="organisation-proposal"]')
          ? "Request received. We'll contact you within two working days to arrange the first call."
          : "You're on the waitlist. We'll email you when your batch opens.";
      })
      .catch(function () {
        status.className = 'form-status err';
        status.textContent = 'Your details were not sent. Check your connection and try again, or email hello@stemxdeeptech.com.';
      })
      .finally(function () { btn.disabled = false; });
  });
})();
