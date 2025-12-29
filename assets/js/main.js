// Shared Components
const navbarHTML = `
<nav class="fixed w-full z-50 transition-all duration-300 glass-nav" id="navbar">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
            <!-- Logo -->
            <div class="flex-shrink-0 flex items-center">
                <a href="index.html" class="text-2xl font-bold tracking-tight text-black flex items-center gap-2">
                    <span class="text-3xl">🌿</span> Wonders of Lanka
                </a>
            </div>
            
            <!-- Desktop Menu -->
            <div class="hidden md:flex items-center space-x-8">
                <a href="index.html" class="text-gray-900 hover:text-nature-green font-medium transition-colors hover-underline-animation">Home</a>
                <a href="locations.html" class="text-gray-900 hover:text-nature-green font-medium transition-colors hover-underline-animation">Locations</a>
                <a href="about.html" class="text-gray-900 hover:text-nature-green font-medium transition-colors hover-underline-animation">About</a>
                <a href="contact.html" class="text-gray-900 hover:text-nature-green font-medium transition-colors hover-underline-animation">Contact</a>
                
                <!-- Auth & Booking Container -->
                <div class="flex items-center gap-4">
                    <div id="auth-section" class="flex items-center">
                        <!-- Login triggers Modal now -->
                        <button onclick="openAuthModal()" class="text-sm font-bold text-gray-700 hover:text-black flex items-center gap-2 border px-4 py-2 rounded-full hover:bg-gray-50 transition-all transform hover:scale-105 active:scale-95">
                            Sign in
                        </button>
                    </div>

                    <button onclick="checkAuthAndBook()" class="bg-black text-white px-6 py-2.5 rounded-full font-medium hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg">
                        Book Safari
                    </button>
                </div>
            </div>

            <!-- Mobile menu button -->
            <div class="md:hidden flex items-center">
                <button id="mobile-menu-btn" class="text-gray-900 hover:text-black focus:outline-none">
                    <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </div>
    </div>
    
    <!-- Mobile Menu -->
    <div class="md:hidden hidden bg-white border-b border-gray-100" id="mobile-menu">
        <div class="px-4 pt-2 pb-6 space-y-2">
            <a href="index.html" class="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Home</a>
            <a href="locations.html" class="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Locations</a>
            <a href="about.html" class="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">About</a>
            <a href="contact.html" class="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md">Contact</a>
            <div id="mobile-auth-section" class="px-3 py-2">
                 <button onclick="openAuthModal()" class="flex items-center gap-2 text-gray-900 font-medium w-full">
                    Sign in
                 </button>
            </div>
            <button onclick="checkAuthAndBook()" class="w-full text-left mt-4 bg-black text-white px-3 py-3 rounded-md font-medium hover:bg-gray-800">
                Book Safari
            </button>
        </div>
    </div>
</nav>
`;

const footerHTML = `
<footer class="bg-black text-white pt-16 pb-8">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div class="space-y-4">
                <h3 class="text-2xl font-bold">Wonders of Lanka</h3>
                <p class="text-gray-400 text-sm leading-relaxed">
                    Experiencing the wild heart of Sri Lanka. Premium safari adventures in Minneriya, Kaudulla, and Hurulu Eco Park.
                </p>
            </div>
            
            <div>
                <h4 class="text-lg font-semibold mb-4 text-gray-200">Explore</h4>
                <ul class="space-y-2 text-gray-400">
                    <li><a href="locations.html" class="hover:text-white transition-colors">Minneriya National Park</a></li>
                    <li><a href="locations.html" class="hover:text-white transition-colors">Kaudulla National Park</a></li>
                    <li><a href="locations.html" class="hover:text-white transition-colors">Hurulu Wewa Eco Park</a></li>
                </ul>
            </div>

            <div>
                <h4 class="text-lg font-semibold mb-4 text-gray-200">Company</h4>
                <ul class="space-y-2 text-gray-400">
                    <li><a href="about.html" class="hover:text-white transition-colors">About Us</a></li>
                    <li><a href="contact.html" class="hover:text-white transition-colors">Contact</a></li>
                    <li><a href="#" class="hover:text-white transition-colors">Privacy Policy</a></li>
                </ul>
            </div>

            <div>
                <h4 class="text-lg font-semibold mb-4 text-gray-200">Contact</h4>
                <ul class="space-y-2 text-gray-400 text-sm">
                    <li>+94 77 123 4567</li>
                    <li>hello@wondersoflanka.com</li>
                    <li>Habarana, Sri Lanka</li>
                </ul>
            </div>
        </div>
        <div class="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            &copy; 2025 Wonders of Lanka. All rights reserved.
        </div>
    </div>
</footer>
`;

const bookingModalHTML = `
<div id="booking-modal" class="fixed inset-0 z-[100] hidden transition-opacity duration-300 opacity-0 pointer-events-none">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="closeBooking()"></div>
    <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg bg-white rounded-2xl shadow-2xl p-6 md:p-8 scale-95 transition-transform duration-300">
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-900">Book Your Safari</h2>
            <button onclick="closeBooking()" class="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <svg class="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
        
        <div id="modal-user-info" class="hidden mb-4 p-3 bg-green-50 rounded-lg flex items-center gap-3">
            <img id="modal-user-img" src="" class="w-8 h-8 rounded-full">
            <div>
                <p class="text-sm text-gray-500">Booking as</p>
                <p id="modal-user-name" class="font-bold text-gray-900 text-sm"></p>
            </div>
        </div>

        <form class="space-y-4" onsubmit="event.preventDefault(); alert('Booking request sent! We will contact you shortly.'); closeBooking();">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Select Location</label>
                <select class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all">
                    <option>Minneriya National Park</option>
                    <option>Kaudulla National Park</option>
                    <option>Hurulu Wewa Eco Park</option>
                </select>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input type="date" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                    <select class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all">
                        <option>1-3 (Jeep)</option>
                        <option>4-6 (Large Jeep)</option>
                        <option>6+ (Group)</option>
                    </select>
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input type="text" id="booking-name" placeholder="John Doe" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" placeholder="+94 7X XXX XXXX" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all">
            </div>
            <button type="submit" class="w-full bg-black text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transform hover:scale-[1.02] transition-all shadow-xl">
                Confirm Booking
            </button>
        </form>
    </div>
</div>
`;

// NEW Auth Modal HTML (TripAdvisor Style)
const authModalHTML = `
<div id="auth-modal" class="fixed inset-0 z-[110] hidden transition-opacity duration-300 opacity-0 pointer-events-none text-forest-black">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="closeAuthModal()"></div>
    <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[400px] bg-white rounded-3xl shadow-2xl p-8 scale-95 transition-transform duration-300">
        
        <!-- Close Button -->
        <button onclick="closeAuthModal()" class="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg class="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>

        <!-- View 1: Options -->
        <div id="auth-view-options" class="block">
            <div class="text-center mb-6">
                <span class="text-5xl">🌿</span>
                <h2 class="text-2xl font-bold mt-4 text-forest-black">Sign in to unlock the best of Wonders of Lanka.</h2>
            </div>
            
            <button onclick="googleLogin()" class="w-full border-2 border-forest-black text-forest-black rounded-full py-3 mb-4 font-bold flex items-center justify-center gap-3 hover:bg-gray-50 transition-all">
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" class="w-5 h-5" alt="Google">
                Continue with Google
            </button>
            
            <button onclick="showEmailLogin()" class="w-full border-2 border-forest-black text-forest-black rounded-full py-3 font-bold hover:bg-gray-50 flex items-center justify-center gap-3 transition-all">
                <svg class="w-5 h-5 text-forest-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Continue with email
            </button>

            <p class="text-[10px] text-center mt-8 text-gray-500 leading-tight">
                By proceeding, you agree to our Terms of Use and confirm you have read our Privacy and Cookie Statement.
            </p>
        </div>

        <!-- View 2: Email Login Form -->
        <div id="auth-view-email-login" class="hidden">
            <div class="text-center mb-6">
                <span class="text-4xl">🌿</span>
                <h2 class="text-2xl font-bold mt-2 text-forest-black">Welcome back.</h2>
            </div>
            
            <form onsubmit="handleEmailSignIn(event)" class="space-y-4">
                <div>
                    <label class="block text-sm font-bold text-forest-black mb-1">Email address</label>
                    <input type="email" id="login-email" required class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-nature-green focus:ring-0 outline-none transition-all">
                </div>
                <div>
                     <label class="block text-sm font-bold text-forest-black mb-1">Password</label>
                     <div class="relative">
                        <input type="password" id="login-password" required class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-nature-green focus:ring-0 outline-none transition-all">
                        <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                             <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        </button>
                     </div>
                </div>
                 <button type="button" onclick="showForgotPassword()" class="text-sm font-bold text-nature-green hover:underline">Forgot password?</button>

                <button type="submit" class="w-full bg-nature-green text-white rounded-full py-3.5 font-bold hover:bg-[#233f26] transition-all shadow-md mt-4">
                    Sign in
                </button>
            </form>

            <div class="mt-6 flex items-center justify-between text-sm">
                 <div class="h-[1px] bg-gray-300 flex-1"></div>
                 <span class="px-3 text-gray-500">Not a member?</span>
                 <div class="h-[1px] bg-gray-300 flex-1"></div>
            </div>
            <button onclick="showSignup()" class="block w-full text-center mt-4 text-sm font-bold text-nature-green hover:underline">
                Join to unlock the best of Wonders of Lanka.
            </button>
             <button onclick="showAuthOptions()" class="block w-full text-center mt-2 text-xs text-gray-500 hover:text-black">
                Back to options
            </button>
        </div>

         <!-- View 3: Email Signup Form -->
        <div id="auth-view-email-signup" class="hidden">
             <div class="text-center mb-6">
                <span class="text-4xl">🌿</span>
                <h2 class="text-2xl font-bold mt-2 text-forest-black">Join now.</h2>
            </div>
             <form onsubmit="handleEmailSignUp(event)" class="space-y-4">
                 <div>
                    <label class="block text-sm font-bold text-forest-black mb-1">Full Name</label>
                    <input type="text" id="signup-name" required class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-nature-green focus:ring-0 outline-none transition-all">
                </div>
                <div>
                    <label class="block text-sm font-bold text-forest-black mb-1">Email address</label>
                    <input type="email" id="signup-email" required class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-nature-green focus:ring-0 outline-none transition-all">
                </div>
                <div>
                     <label class="block text-sm font-bold text-forest-black mb-1">Password</label>
                     <input type="password" id="signup-password" required class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-nature-green focus:ring-0 outline-none transition-all">
                </div>

                <button type="submit" class="w-full bg-nature-green text-white rounded-full py-3.5 font-bold hover:bg-[#233f26] transition-all shadow-md mt-4">
                    Join
                </button>
            </form>
             <div class="mt-6 flex items-center justify-between text-sm">
                 <div class="h-[1px] bg-gray-300 flex-1"></div>
                 <span class="px-3 text-gray-500">Already a member?</span>
                 <div class="h-[1px] bg-gray-300 flex-1"></div>
            </div>
             <button onclick="showEmailLogin()" class="block w-full text-center mt-4 text-sm font-bold text-nature-green hover:underline">
                Sign in
            </button>
             <button onclick="showAuthOptions()" class="block w-full text-center mt-2 text-xs text-gray-500 hover:text-black">
                Back to options
            </button>
        </div>

        <!-- View 4: Forgot Password -->
        <div id="auth-view-forgot-password" class="hidden">
             <div class="text-center mb-6">
                <span class="text-4xl">🔑</span>
                <h2 class="text-2xl font-bold mt-2 text-forest-black">Reset Password.</h2>
                <p class="text-sm text-gray-500 mt-2">Enter your email to receive reset instructions.</p>
            </div>
             <form onsubmit="handleForgotPassword(event)" class="space-y-4">
                <div>
                    <label class="block text-sm font-bold text-forest-black mb-1">Email address</label>
                    <input type="email" id="reset-email" required class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-nature-green focus:ring-0 outline-none transition-all">
                </div>

                <button type="submit" class="w-full bg-nature-green text-white rounded-full py-3.5 font-bold hover:bg-[#233f26] transition-all shadow-md mt-4">
                    Send Reset Link
                </button>
            </form>
             
             <button onclick="showEmailLogin()" class="block w-full text-center mt-6 text-sm font-bold text-nature-green hover:underline">
                Back to Sign in
            </button>
        </div>
    </div>
</div>
`;

// Firebase Logic
const firebaseConfig = {
    apiKey: "YOUR_API_KEY_HERE",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Application State
let currentUser = null;

// Initialization
function injectComponents() {
    const headerEl = document.getElementById('header-placeholder');
    const footerEl = document.getElementById('footer-placeholder');

    if (headerEl) headerEl.innerHTML = navbarHTML;
    if (footerEl) footerEl.innerHTML = footerHTML;

    // Inject Booking Modal
    if (!document.getElementById('booking-modal')) {
        document.body.insertAdjacentHTML('beforeend', bookingModalHTML);
    }

    // Inject Auth Modal
    if (!document.getElementById('auth-modal')) {
        document.body.insertAdjacentHTML('beforeend', authModalHTML);
    }

    // Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }

    // Load Firebase
    loadFirebase().then(() => {
        try {
            if (!firebase.apps.length) {
                firebase.initializeApp(firebaseConfig);
            }
            firebase.auth().onAuthStateChanged((user) => {
                currentUser = user;
                updateAuthUI(user);
                // Close modal on success if logged in
                if (user) {
                    closeAuthModal();
                    checkPendingBooking();
                }
            });
        } catch (e) {
            console.error("Firebase Init Error:", e);
        }
    });
}

function loadFirebase() {
    return new Promise((resolve, reject) => {
        if (window.firebase) { resolve(); return; }
        const appScript = document.createElement('script');
        appScript.src = "https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js";
        const authScript = document.createElement('script');
        authScript.src = "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js";

        appScript.onload = () => document.head.appendChild(authScript);
        authScript.onload = resolve;
        appScript.onerror = reject;
        document.head.appendChild(appScript);
    });
}

// Modal Controls
window.openAuthModal = function () {
    const modal = document.getElementById('auth-modal');
    if (modal) {
        // Reset to Options View by default
        showAuthOptions();
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0', 'pointer-events-none');
            modal.querySelector('div[class*="scale-95"]').classList.remove('scale-95');
            modal.querySelector('div[class*="scale-95"]').classList.add('scale-100');
        }, 10);
    }
}

window.closeAuthModal = function () {
    const modal = document.getElementById('auth-modal');
    if (modal) {
        modal.classList.add('opacity-0', 'pointer-events-none');
        modal.querySelector('div[class*="scale-100"]').classList.add('scale-95');
        modal.querySelector('div[class*="scale-100"]').classList.remove('scale-100');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

// Auth Views Switching
window.showAuthOptions = function () {
    document.getElementById('auth-view-options').classList.remove('hidden');
    document.getElementById('auth-view-email-login').classList.add('hidden');
    document.getElementById('auth-view-email-signup').classList.add('hidden');
    document.getElementById('auth-view-forgot-password').classList.add('hidden');
}

window.showEmailLogin = function () {
    document.getElementById('auth-view-options').classList.add('hidden');
    document.getElementById('auth-view-email-login').classList.remove('hidden');
    document.getElementById('auth-view-email-signup').classList.add('hidden');
    document.getElementById('auth-view-forgot-password').classList.add('hidden');
}

window.showSignup = function () {
    document.getElementById('auth-view-options').classList.add('hidden');
    document.getElementById('auth-view-email-login').classList.add('hidden');
    document.getElementById('auth-view-email-signup').classList.remove('hidden');
    document.getElementById('auth-view-forgot-password').classList.add('hidden');
}

window.showForgotPassword = function () {
    document.getElementById('auth-view-options').classList.add('hidden');
    document.getElementById('auth-view-email-login').classList.add('hidden');
    document.getElementById('auth-view-email-signup').classList.add('hidden');
    document.getElementById('auth-view-forgot-password').classList.remove('hidden');
}

// Auth Actions
window.googleLogin = function () {
    if (firebaseConfig.apiKey === "YOUR_API_KEY_HERE") { alert("Config Missing"); return; }
    const provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider).catch(e => alert(e.message));
}

window.handleEmailSignIn = function (e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;
    firebase.auth().signInWithEmailAndPassword(email, pass).catch(e => alert(e.message));
}

window.handleEmailSignUp = function (e) {
    e.preventDefault();
    const email = document.getElementById('signup-email').value;
    const pass = document.getElementById('signup-password').value;
    const name = document.getElementById('signup-name').value;

    firebase.auth().createUserWithEmailAndPassword(email, pass).then(cred => {
        return cred.user.updateProfile({ displayName: name });
    }).catch(e => alert(e.message));
}

window.handleForgotPassword = function (e) {
    e.preventDefault();
    const email = document.getElementById('reset-email').value;

    firebase.auth().sendPasswordResetEmail(email)
        .then(() => {
            alert("Password reset email sent! Please check your inbox.");
            showEmailLogin();
        })
        .catch((error) => {
            alert(error.message);
        });
}

window.logout = function () {
    firebase.auth().signOut();
}

// UI Updates
function updateAuthUI(user) {
    const authSection = document.getElementById('auth-section');
    const mobileAuthSection = document.getElementById('mobile-auth-section');
    const bookingNameInput = document.getElementById('booking-name');
    const modalUserInfo = document.getElementById('modal-user-info');

    // Desktop
    if (authSection) {
        if (user) {
            authSection.innerHTML = `
                <div class="flex items-center gap-3">
                    <img src="${user.photoURL || 'https://ui-avatars.com/api/?name=' + user.displayName}" class="w-8 h-8 rounded-full border border-gray-200">
                    <span class="hidden lg:block text-sm font-medium">${user.displayName ? user.displayName.split(' ')[0] : 'User'}</span>
                    <button onclick="logout()" class="text-xs text-red-500 hover:text-red-700 font-medium">Logout</button>
                </div>
            `;
        } else {
            authSection.innerHTML = `
                <button onclick="openAuthModal()" class="text-sm font-bold text-gray-700 hover:text-black flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-50 transition-all">
                    Sign in
                </button>
            `;
        }
    }

    if (mobileAuthSection) {
        if (user) {
            mobileAuthSection.innerHTML = `
                <div class="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                     <img src="${user.photoURL || 'https://ui-avatars.com/api/?name=' + user.displayName}" class="w-10 h-10 rounded-full">
                     <div>
                        <p class="font-bold text-gray-900">${user.displayName || 'User'}</p>
                        <button onclick="logout()" class="text-xs text-red-500 font-medium">Sign Out</button>
                     </div>
                </div>
            `;
        } else {
            mobileAuthSection.innerHTML = `
                 <button onclick="openAuthModal()" class="flex items-center gap-2 text-gray-900 font-medium w-full">
                    Sign in / Join
                 </button>
            `;
        }
    }

    if (user && bookingNameInput) bookingNameInput.value = user.displayName;
    if (modalUserInfo) {
        if (user) {
            modalUserInfo.classList.remove('hidden');
            document.getElementById('modal-user-img').src = user.photoURL || 'https://ui-avatars.com/api/?name=' + user.displayName;
            document.getElementById('modal-user-name').textContent = user.displayName;
        } else {
            modalUserInfo.classList.add('hidden');
        }
    }
}

// Booking Logic
window.checkAuthAndBook = function () {
    if (!currentUser) {
        // Set a flag that we wanted to book
        sessionStorage.setItem('pendingBooking', 'true');
        openAuthModal(); // Trigger the requested popup!
    } else {
        openBooking();
    }
}

window.openBooking = function () {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0', 'pointer-events-none');
            modal.querySelector('div[class*="scale-95"]').classList.remove('scale-95');
            modal.querySelector('div[class*="scale-95"]').classList.add('scale-100');
        }, 10);
    }
}

window.closeBooking = function () {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.add('opacity-0', 'pointer-events-none');
        modal.querySelector('div[class*="scale-100"]').classList.add('scale-95');
        modal.querySelector('div[class*="scale-100"]').classList.remove('scale-100');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

function checkPendingBooking() {
    if (sessionStorage.getItem('pendingBooking') === 'true') {
        sessionStorage.removeItem('pendingBooking');
        // Small delay to ensure UI updates finish
        setTimeout(() => {
            openBooking();
        }, 500);
    }
}

document.addEventListener('DOMContentLoaded', injectComponents);
