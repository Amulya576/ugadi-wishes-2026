
    (function() {
      // LOGIN OVERLAY ELEMENTS
      const loginOverlay = document.getElementById('loginOverlay');
      const ugadiPortal = document.getElementById('ugadiPortal');
      const emailInput = document.getElementById('emailInput');
      const emailLoginBtn = document.getElementById('emailLoginBtn');
      const emailHint = document.getElementById('emailHint');
      const userEmailDisplay = document.getElementById('userEmailDisplay');

      // MAIN APP ELEMENTS
      const userNameInput = document.getElementById('userNameInput');
      const previewBtn = document.getElementById('previewWishBtn');
      const wishCardsContainer = document.getElementById('wishCardsContainer');
      
      // Name display spans
      const teluguNameSpan = document.getElementById('teluguNameSpan');
      const englishNameSpan = document.getElementById('englishNameSpan');

      // Fixed message templates (Telugu & English only)
      const teluguBase = 'ఉగాది శుభాకాంక్షలు';
      const teluguSuffix = 'షడ్రుచుల సంబరం మీకు సంతోషాలను తెచ్చును.';
      
      const englishBase = 'Happy Ugadi';
      const englishSuffix = 'May the six tastes (Shadruchulu) bring balance and joy.';

      // ===== FUNCTION TO EXTRACT NAME FROM EMAIL =====
      function extractNameFromEmail(email) {
        // Get part before @ symbol
        const namePart = email.split('@')[0];
        
        // Remove numbers and special characters, keep only letters and dots
        const cleanName = namePart.replace(/[^a-zA-Z.]/g, '');
        
        // If empty after cleaning, use the original name part
        if (cleanName.length === 0) return namePart;
        
        // Capitalize first letter of each part
        return cleanName.split(/[._-]/).map(part => {
          if (part.length === 0) return '';
          return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
        }).join(' ');
      }

      // ===== EMAIL VALIDATION =====
      function validateEmail() {
        const email = emailInput.value.trim();
        const isValid = email.includes('@') && email.includes('.') && email.length > 5;
        
        if (isValid) {
          emailLoginBtn.disabled = false;
          emailHint.innerHTML = '<i class="fas fa-check-circle" style="color: green;"></i> valid email ✓';
          emailHint.style.color = '#1d6b2e';
        } else {
          emailLoginBtn.disabled = true;
          emailHint.innerHTML = '<i class="fas fa-info-circle"></i> enter a valid email address';
          emailHint.style.color = '#c1681c';
        }
      }

      emailInput.addEventListener('input', validateEmail);

      // ===== LOGIN ACTION =====
      function handleLogin() {
        const email = emailInput.value.trim();
        if (!email.includes('@') || !email.includes('.')) {
          alert('Please enter a valid email');
          return;
        }

        // Extract name from email and set as default
        const extractedName = extractNameFromEmail(email);
        userNameInput.value = extractedName;

        // Store email for display
        userEmailDisplay.innerText = email;

        // Hide login overlay
        loginOverlay.classList.add('hidden');
        
        // Show main portal
        ugadiPortal.classList.add('visible');
        
        // Focus on name input (optional)
        setTimeout(() => userNameInput.focus(), 400);
      }

      emailLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleLogin();
      });

      emailInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !emailLoginBtn.disabled) {
          e.preventDefault();
          handleLogin();
        }
      });

      // ===== SHOW WISHES FUNCTION =====
      function showWishes() {
        let userName = userNameInput.value.trim();
        
        if (userName === '') {
          userName = 'friend'; // fallback
          userNameInput.value = userName;
        }

        // Update name spans in both cards
        teluguNameSpan.innerText = userName;
        englishNameSpan.innerText = userName;

        // Show the wish cards container
        wishCardsContainer.style.display = 'block';

        // Smooth scroll to wishes
        wishCardsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      previewBtn.addEventListener('click', showWishes);

      // Allow Enter key in name input
      userNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') showWishes();
      });

      // ===== SEND BUTTON =====
      document.getElementById('sendWishBtn').addEventListener('click', () => {
        const userName = userNameInput.value.trim() || 'you';
        alert(`📨 Ugadi wish sent to ${userName}!\n\n🇮🇳 తెలుగు: ${teluguBase} ${userName}! ${teluguSuffix}\n\n🇬🇧 English: ${englishBase} ${userName}! ${englishSuffix}`);
      });

      // ===== SHARE BUTTONS =====
      document.getElementById('shareFb').addEventListener('click', () => {
        if (wishCardsContainer.style.display === 'none') {
          alert('Please show your wishes first');
          return;
        }
        const userName = userNameInput.value.trim() || 'you';
        const msg = encodeURIComponent(`🪔 Ugadi wishes for ${userName}!\n\n${englishBase} ${userName}! ${englishSuffix}\n\nతెలుగు: ${teluguBase} ${userName}! ${teluguSuffix}`);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}&quote=${msg}`, '_blank');
      });

      document.getElementById('shareWa').addEventListener('click', () => {
        if (wishCardsContainer.style.display === 'none') {
          alert('Please show your wishes first');
          return;
        }
        const userName = userNameInput.value.trim() || 'you';
        const fullMsg = encodeURIComponent(`🪔 *Ugadi Wishes* for ${userName}*\n\n🇮🇳 ${teluguBase} ${userName}! ${teluguSuffix}\n\n🇬🇧 ${englishBase} ${userName}! ${englishSuffix}`);
        window.open(`https://api.whatsapp.com/send?text=${fullMsg}`, '_blank');
      });

      document.getElementById('shareCopy').addEventListener('click', async () => {
        if (wishCardsContainer.style.display === 'none') {
          alert('Please show your wishes first');
          return;
        }
        const userName = userNameInput.value.trim() || 'you';
        const copyText = `🪔 Ugadi Wishes for ${userName}\n\n🇮🇳 ${teluguBase} ${userName}! ${teluguSuffix}\n\n🇬🇧 ${englishBase} ${userName}! ${englishSuffix}`;
        try {
          await navigator.clipboard.writeText(copyText);
          alert('✨ Wishes copied to clipboard!');
        } catch {
          prompt('Copy manually:', copyText);
        }
      });

      // ===== SIX ITEMS INTERACTIVE =====
      const itemDescriptions = [
        { tel: 'వేప (చేదు) — Neem (bitterness) represents life\'s challenges.', en: 'Neem: bitter taste.' },
        { tel: 'బెల్లం (తీపి) — Jaggery (sweetness) stands for joy.', en: 'Jaggery: sweetness.' },
        { tel: 'మామిడి (పులుపు-తీపి) — Raw mango (tangy) for surprise.', en: 'Mango: tangy.' },
        { tel: 'చింత (పులుపు) — Tamarind (sour) for sour times.', en: 'Tamarind: sour.' },
        { tel: 'మిరప (కారం) — Chilli (spice) for energy.', en: 'Chilli: spice.' },
        { tel: 'ఉప్పు (ఉప్పన) — Salt (salty) for essence.', en: 'Salt: essential.' }
      ];

      document.querySelectorAll('.item-card').forEach((card, idx) => {
        card.addEventListener('click', () => {
          alert(`🌿 ${itemDescriptions[idx].tel}\n\n🇬🇧 ${itemDescriptions[idx].en}`);
        });
      });

      document.getElementById('culturalNote').addEventListener('click', () => {
        alert('🌿 షడ్రుచులు: తీపి, పులుపు, ఉప్పన, కారం, చేదు, వగరు — six tastes of life.');
      });

      // Initial validation check
      validateEmail();
    })();
  