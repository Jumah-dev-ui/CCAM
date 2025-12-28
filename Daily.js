/* Basic interactivity: nav toggle, smooth scroll, form validation, mailto fallback */

document.addEventListener('DOMContentLoaded', function(){
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle for mobile
  const navToggle = document.getElementById('navToggle');
  const navList = document.querySelector('.nav-list');

  navToggle && navToggle.addEventListener('click', function(){
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('show');
  });

  // smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav
        if(navList.classList.contains('show')) navList.classList.remove('show');
      }
    });
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    formStatus.textContent = '';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    // simple validation
    if(!name || !email || !phone || !message){
      formStatus.textContent = 'Please fill all fields before sending.';
      formStatus.style.color = 'crimson';
      return;
    }

    // Attempt to send: primary: developer should add server or EmailJS.
    // Fallback: mailto opens user's mail client.
    const to = 'jumahkatongole1@gmail.com';
    const subject = encodeURIComponent(`Contact from website: ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`);
    const mailto = `mailto:${to}?subject=${subject}&body=${body}`;

    // Try to open mail client
    window.location.href = mailto;

    // Indicate success message (note: true delivery requires server-side or email service)
    formStatus.textContent = 'Your email client should open. If it does not, please ensure you have an email app configured. To enable automatic sending, configure an email API or server endpoint.';
    formStatus.style.color = 'green';

    // For automatic sending via EmailJS (client side) or your endpoint, uncomment and configure below:
    /*
    // Example with EmailJS:
    emailjs.init('YOUR_EMAILJS_USER_ID'); // replace
    emailjs.send('service_xxx','template_xxx', {
      from_name: name,
      from_email: email,
      phone: phone,
      message: message
    }).then(function(){
      formStatus.textContent = 'Message sent — thank you!';
      formStatus.style.color = 'green';
    }, function(err){
      formStatus.textContent = 'Sending failed. Please use your email client or try again later.';
      formStatus.style.color = 'crimson';
      console.error(err);
    });
    */

  });

  // Newsletter form (simple client-side stub)
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm && newsletterForm.addEventListener('submit', function(e){
    e.preventDefault();
    const email = document.getElementById('nlEmail').value.trim();
    if(!email){
      alert('Please enter an email');
      return;
    }
    // Preferably POST to your mailing-list provider or server.
    alert('Thanks — your email was recorded (client-side). Hook this to a newsletter provider for real subscriptions.');
    document.getElementById('nlEmail').value = '';
  });

  // Accessibility: close nav when clicking outside on mobile
  document.addEventListener('click', function(e){
    if(!e.target.closest('.main-nav') && navList.classList.contains('show')){
      navList.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Optional: service card click -> navigate to service pages (cards already have Learn more links)
});
