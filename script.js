searchForm = document.querySelector('.search-form');

document.querySelector('#search-btn').onclick = () =>{
  searchForm.classList.toggle('active');
}


window.onscroll = () =>{

  searchForm.classList.remove('active');

  if(window.scrollY > 80){
    document.querySelector('.header .header-2').classList.add('active');
  }else{
    document.querySelector('.header .header-2').classList.remove('active');
  }

}

window.onload = () =>{

  if(window.scrollY > 80){
    document.querySelector('.header .header-2').classList.add('active');
  }else{
    document.querySelector('.header .header-2').classList.remove('active');
  }

  fadeOut();

}


var swiper = new Swiper(".featured-slider", {
  spaceBetween: 10,
  loop:true,
  centeredSlides: true,
  autoplay: {
    delay: 9500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    450: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  },
});

var swiper = new Swiper(".arrivals-slider", {
  spaceBetween: 10,
  loop:true,
  centeredSlides: true,
  autoplay: {
    delay: 9500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

var swiper = new Swiper(".reviews-slider", {
  spaceBetween: 10,
  grabCursor:true,
  loop:true,
  centeredSlides: true,
  autoplay: {
    delay: 9500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

var swiper = new Swiper(".blogs-slider", {
  spaceBetween: 10,
  grabCursor:true,
  loop:true,
  centeredSlides: true,
  autoplay: {
    delay: 9500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
// --- ADD TO CART LOGIC (LocalStorage powered) ---
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();

    const title = btn.dataset.title;
    const price = parseFloat(btn.dataset.price);
    const img = btn.dataset.img;

    // Retrieve current cart or create a new one
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Check if book already exists in cart
    const existing = cart.find(item => item.title === title);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ title, price, img, quantity: 1 });
    }

    // Save updated cart back to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Show quick confirmation
    const toast = document.createElement('div');
    toast.textContent = `"${title}" added to your cart!`;
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.background = '#28a745';
    toast.style.color = 'white';
    toast.style.padding = '10px 20px';
    toast.style.borderRadius = '6px';
    toast.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    toast.style.zIndex = '9999';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  });
});
// === LOGIN FUNCTIONALITY ===
const loginBtn = document.querySelector('#login-btn');
const loginFormContainer = document.querySelector('.login-form-container');
const closeLoginBtn = document.querySelector('#close-login-btn');
const loginForm = document.querySelector('#loginForm');

loginBtn.addEventListener('click', () => {
  loginFormContainer.classList.add('active');
});

closeLoginBtn.addEventListener('click', () => {
  loginFormContainer.classList.remove('active');
});

window.addEventListener('click', (e) => {
  if (e.target === loginFormContainer) {
    loginFormContainer.classList.remove('active');
  }
});

// Demo Login Validation (Front-End Only)
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.querySelector('#loginEmail').value.trim();
  const password = document.querySelector('#loginPassword').value.trim();

  // Simple demo check (replace with real backend later)
  if (email === "sivats335@gmail.com" && password === "123") {
    alert("✅ Login Successful! Welcome back, Admin.");
    loginFormContainer.classList.remove('active');
    loginForm.reset();
    localStorage.setItem('loggedInUser', email);
  } else {
    alert("❌ Invalid credentials. Try again!");
  }
});
// === SIGN-UP FUNCTIONALITY ===
const signupFormContainer = document.querySelector('.signup-form-container');
const closeSignupBtn = document.querySelector('#close-signup-btn');
const signupForm = document.querySelector('#signupForm');
const openLoginLink = document.querySelector('#open-login');

// Show SignUp form when clicking "Create one" in login
document.querySelector('.login-form-container a[href="#"]').addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('.login-form-container').classList.remove('active');
  signupFormContainer.classList.add('active');
});

// Close signup form
closeSignupBtn.addEventListener('click', () => {
  signupFormContainer.classList.remove('active');
});

// Switch back to login form
openLoginLink.addEventListener('click', (e) => {
  e.preventDefault();
  signupFormContainer.classList.remove('active');
  document.querySelector('.login-form-container').classList.add('active');
});

// Sign-Up Logic (Front-End Only)
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.querySelector('#signupName').value.trim();
  const email = document.querySelector('#signupEmail').value.trim();
  const password = document.querySelector('#signupPassword').value.trim();
  const confirm = document.querySelector('#signupConfirm').value.trim();

  if (password !== confirm) {
    alert("❌ Passwords do not match!");
    return;
  }

  // Get existing users or initialize
  let users = JSON.parse(localStorage.getItem('users')) || [];

  // Check if email already exists
  if (users.find(user => user.email === email)) {
    alert("⚠️ Email already registered. Please log in instead.");
    return;
  }

  // Add new user
  users.push({ name, email, password });
  localStorage.setItem('users', JSON.stringify(users));

  alert("✅ Account created successfully! Please log in.");
  signupForm.reset();

  signupFormContainer.classList.remove('active');
  document.querySelector('.login-form-container').classList.add('active');
});

