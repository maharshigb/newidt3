/* ==========================================
   SMART SPROUTS APPLICATION SCRIPT (app.js)
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Translations Object ---
  const translations = {
    en: {
      splash_tagline: "Smart Farming Made Simple",
      splash_footer: "Version 1.0 • Designed for Indian Farmers",
      login_title: "Login / ಲಾಗಿನ್",
      login_subtitle: "Enter your 10-digit mobile number to verify",
      login_phone_label: "Mobile Number / ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      login_btn: "Get OTP / ಒಟಿಪಿ ಪಡೆಯಿರಿ",
      login_footer: "By continuing, you agree to our Terms & Privacy Policy",
      profile_create_title: "Create Profile / ಪ್ರೊಫೈಲ್ ರಚಿಸಿ",
      profile_name_label: "Farmer's Full Name / ರೈತರ ಪೂರ್ಣ ಹೆಸರು",
      profile_name_placeholder: "e.g. Basavaraj Patil",
      profile_farm_label: "Farm Name / ಫಾರ್ಮ್ ಹೆಸರು",
      profile_farm_placeholder: "e.g. Patil Organic Farms",
      profile_loc_label: "Location / ಸ್ಥಳ",
      profile_loc_placeholder: "e.g. Dharwad, Karnataka",
      profile_crop_label: "Primary Crop / ಪ್ರಮುಖ ಬೆಳೆ",
      profile_save_btn: "Save & Continue / ಉಳಿಸಿ ಮತ್ತು ಮುಂದುವರೆಯಿರಿ",
      home_title: "Smart Sprouts",
      home_sync: "Online • Live Syncing",
      home_weather_title: "Weather Forecast / ಹವಾಮಾನ",
      home_weather_location: "Dharwad, India",
      home_weather_desc: "29°C • Partly Cloudy",
      home_weather_rain: "Rain expected around 6 PM (80%)",
      home_moisture_title: "Soil Moisture / ಮಣ್ಣಿನ ತೇವಾಂಶ",
      home_moisture_status: "Moisture Low - Sugarcane needs water soon",
      home_pump_title: "Pump 1 Status / ಪಂಪ್ 1 ಸ್ಥಿತಿ",
      home_pump_btn_on: "Turn ON / ಚಾಲನೆ ಮಾಡಿ",
      home_pump_btn_off: "Turn OFF / ಬಂದ್ ಮಾಡಿ",
      home_auto_title: "Smart Auto Mode / ಸ್ವಯಂಚಾಲಿತ ಮೋಡ್",
      home_auto_desc: "AI Auto Irrigation ON",
      home_tank_title: "Water Tank / ನೀರಿನ ಟ್ಯಾಂಕ್",
      home_tank_level: "72% Capacity",
      home_recommend_title: "AI Recommendation / ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಸಲಹೆ",
      home_recommend_text: "AI Recommendation: Sugar cane is entering growth stage. Soil moisture is 48%. Suggested irrigation time: 20 mins tonight.",
      home_stat_water: "Water Saved / ಉಳಿಸಿದ ನೀರು",
      home_stat_water_val: "14,200 Liters",
      home_stat_power: "Power Status / ವಿದ್ಯುತ್ ಸ್ಥಿತಿ",
      home_stat_power_val: "3-Phase Active",
      analytics_title: "Analytics / ವಿಶ್ಲೇಷಣೆ",
      analytics_daily: "Daily",
      analytics_weekly: "Weekly",
      analytics_monthly: "Monthly",
      analytics_moisture_chart: "Soil Moisture Weekly Trend / ತೇವಾಂಶದ ಪ್ರವೃತ್ತಿ",
      analytics_water_chart: "Daily Water Usage (Liters) / ನೀರಿನ ಬಳಕೆ",
      analytics_opt_title: "AI Optimization / ಆಪ್ಟಿಮೈಸೇಶನ್",
      analytics_opt_text: "AI Optimization: Irrigating during early morning (5 AM - 7 AM) or late evening reduces evaporation loss by 18% and saves energy.",
      notif_title: "Notifications / ಅಧಿಸೂಚನೆಗಳು",
      notif_clear: "Clear All / ಅಳಿಸಿಹಾಕು",
      profile_screen_title: "Farmer Profile / ರೈತರ ವಿವರ",
      profile_edit_btn: "Edit Farm Details / ವಿವರಗಳನ್ನು ಬದಲಿಸಿ",
      profile_farm_info: "Farm Information / ಫಾರ್ಮ್ ಮಾಹಿತಿ",
      profile_saved_stats: "Resource Savings / ಸಂಪನ್ಮೂಲ ಉಳಿತಾಯ",
      settings_screen_title: "Settings / ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
      settings_lang_title: "Language / ಭಾಷೆ",
      settings_auto_title: "Auto Irrigation Settings / ಸ್ವಯಂಚಾಲಿತ ನೀರಾವರಿ",
      settings_auto_desc: "Automatically turns ON pump when soil moisture falls below",
      settings_notif_title: "Notifications / ಅಧಿಸೂಚನೆಗಳು",
      settings_notif_moisture: "Low Moisture Alerts",
      settings_notif_pump: "Pump Activity Logs",
      settings_notif_tank: "Water Tank Warnings",
      settings_device_title: "Device Settings / ಸಾಧನದ ವಿವರಗಳು",
      settings_device_model: "Device Model: SmartSprout-V2",
      settings_device_signal: "Signal Strength: Excellent (92%)",
      settings_device_sync: "Sync Interval: Every 10 mins",
      settings_theme_title: "Appearance / ನೋಟ",
      settings_theme_dark: "Dark Mode / ಡಾರ್ಕ್ ಮೋಡ್"
    },
    kn: {
      splash_tagline: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸರಳವಾಗಿದೆ",
      splash_footer: "ಆವೃತ್ತಿ 1.0 • ಭಾರತೀಯ ರೈತರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ",
      login_title: "ಲಾಗಿನ್",
      login_subtitle: "ಪರಿಶೀಲಿಸಲು ನಿಮ್ಮ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
      login_phone_label: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      login_btn: "ಒಟಿಪಿ ಪಡೆಯಿರಿ",
      login_footer: "ಮುಂದುವರೆಯುವ ಮೂಲಕ, ನೀವು ನಮ್ಮ ನಿಯಮಗಳು ಮತ್ತು ಗೌಪ್ಯತೆ ನೀತಿಯನ್ನು ಒಪ್ಪುತ್ತೀರಿ",
      profile_create_title: "ಪ್ರೊಫೈಲ್ ರಚಿಸಿ",
      profile_name_label: "ರೈತರ ಪೂರ್ಣ ಹೆಸರು",
      profile_name_placeholder: "ಉದಾ: ಬಸವರಾಜ ಪಾಟೀಲ",
      profile_farm_label: "ಫಾರ್ಮ್ ಹೆಸರು",
      profile_farm_placeholder: "ಉದಾ: ಪಾಟೀಲ ಆರ್ಗಾನಿಕ್ ಫಾರ್ಮ್",
      profile_loc_label: "ಸ್ಥಳ",
      profile_loc_placeholder: "ಉದಾ: ಧಾರವಾಡ, ಕರ್ನಾಟಕ",
      profile_crop_label: "ಪ್ರಮುಖ ಬೆಳೆ",
      profile_save_btn: "ಉಳಿಸಿ ಮತ್ತು ಮುಂದುವರೆಯಿರಿ",
      home_title: "ಸ್ಮಾರ್ಟ್ ಸ್ಪ್ರೌಟ್ಸ್",
      home_sync: "ಆನ್‌ಲೈನ್ • ಲೈವ್ ಸಿಂಕ್ ಆಗುತ್ತಿದೆ",
      home_weather_title: "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
      home_weather_location: "ಧಾರವಾಡ, ಭಾರತ",
      home_weather_desc: "29°C • ಭಾಗಶಃ ಮೋಡ ಕವಿದ ವಾತಾವರಣ",
      home_weather_rain: "ಸಂಜೆ 6 ಗಂಟೆಗೆ ಮಳೆಯ ನಿರೀಕ್ಷೆಯಿದೆ (80%)",
      home_moisture_title: "ಮಣ್ಣಿನ ತೇವಾಂಶ",
      home_moisture_status: "ಕಡಿಮೆ ತೇವಾಂಶ - ಕಬ್ಬಿಗೆ ಶೀಘ್ರದಲ್ಲೇ ನೀರು ಬೇಕು",
      home_pump_title: "ಪಂಪ್ 1 ಸ್ಥಿತಿ",
      home_pump_btn_on: "ಚಾಲನೆ ಮಾಡಿ",
      home_pump_btn_off: "ಬಂದ್ ಮಾಡಿ",
      home_auto_title: "ಸ್ವಯಂಚಾಲಿತ ಮೋಡ್",
      home_auto_desc: "AI ಸ್ವಯಂಚಾಲಿತ ನೀರಾವರಿ ಆನ್ ಆಗಿದೆ",
      home_tank_title: "ನೀರಿನ ಟ್ಯಾಂಕ್",
      home_tank_level: "72% ಸಾಮರ್ಥ್ಯ",
      home_recommend_title: "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಸಲಹೆ",
      home_recommend_text: "AI ಸಲಹೆ: ಕಬ್ಬಿನ ಬೆಳೆಗೆ ನೀರಿನ ಅವಶ್ಯಕತೆಯಿದೆ. ಇಂದು ರಾತ್ರಿ 20 ನಿಮಿಷಗಳ ಕಾಲ ನೀರಾವರಿ ಮಾಡಲು ಸೂಚಿಸಲಾಗಿದೆ.",
      home_stat_water: "ಉಳಿಸಿದ ನೀರು",
      home_stat_water_val: "14,200 ಲೀಟರ್",
      home_stat_power: "ವಿದ್ಯುತ್ ಸ್ಥಿತಿ",
      home_stat_power_val: "3-ಫೇಸ್ ಸಕ್ರಿಯವಾಗಿದೆ",
      analytics_title: "ವಿಶ್ಲೇಷಣೆ",
      analytics_daily: "ದಿನನಿತ್ಯ",
      analytics_weekly: "ವಾರದ",
      analytics_monthly: "ತಿಂಗಳ",
      analytics_moisture_chart: "ಮಣ್ಣಿನ ತೇವಾಂಶ ಸಾಪ್ತಾಹಿಕ ಪ್ರವೃತ್ತಿ",
      analytics_water_chart: "ದೈನಂದಿನ ನೀರಿನ ಬಳಕೆ (ಲೀಟರ್)",
      analytics_opt_title: "AI ಆಪ್ಟಿಮೈಸೇಶನ್",
      analytics_opt_text: "AI ಆಪ್ಟಿಮೈಸೇಶನ್: ಮುಂಜಾನೆ (5 AM - 7 AM) ಅಥವಾ ತಡಸಂಜೆ ನೀರುಣಿಸುವುದರಿಂದ ಆವಿಯಾಗುವ ನಷ್ಟ 18% ರಷ್ಟು ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
      notif_title: "ಅಧಿಸೂಚನೆಗಳು",
      notif_clear: "ಅಳಿಸಿಹಾಕು",
      profile_screen_title: "ರೈತರ ವಿವರ",
      profile_edit_btn: "ವಿವರಗಳನ್ನು ಬದಲಿಸಿ",
      profile_farm_info: "ಫಾರ್ಮ್ ಮಾಹಿತಿ",
      profile_saved_stats: "ಸಂಪನ್ಮೂಲ ಉಳಿತಾಯ",
      settings_screen_title: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
      settings_lang_title: "ಭಾಷೆ",
      settings_auto_title: "ಸ್ವಯಂಚಾಲಿತ ನೀರಾವರಿ ಸೆಟ್ಟಿಂಗ್ಸ್",
      settings_auto_desc: "ಮಣ್ಣಿನ ತೇವಾಂಶವು ಇದಕ್ಕಿಂತ ಕಡಿಮೆಯಾದಾಗ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪಂಪ್ ಆನ್ ಆಗುತ್ತದೆ",
      settings_notif_title: "ಅಧಿಸೂಚನೆಗಳು",
      settings_notif_moisture: "ಕಡಿಮೆ ತೇವಾಂಶದ ಎಚ್ಚರಿಕೆಗಳು",
      settings_notif_pump: "ಪಂಪ್ ಚಟುವಟಿಕೆ ದಾಖಲೆಗಳು",
      settings_notif_tank: "ಟ್ಯಾಂಕ್ ನೀರಿನ ಮಟ್ಟದ ಮುನ್ಸೂಚನೆಗಳು",
      settings_device_title: "ಸಾಧನದ ವಿವರಗಳು",
      settings_device_model: "ಸಾಧನ ಮಾದರಿ: SmartSprout-V2",
      settings_device_signal: "ಸಿಗ್ನಲ್ ಸಾಮರ್ಥ್ಯ: ಅತ್ಯುತ್ತಮ (92%)",
      settings_device_sync: "ಸಿಂಕ್ ಸಮಯ: ಪ್ರತಿ 10 ನಿಮಿಷಕ್ಕೆ",
      settings_theme_title: "ನೋಟ",
      settings_theme_dark: "ಡಾರ್ಕ್ ಮೋಡ್"
    }
  };

  let currentLang = 'en';

  // Function to translate the UI elements
  function setLanguage(lang) {
    currentLang = lang;
    
    // Update translation toggles in settings & login screen
    document.querySelectorAll('.lang-btn-mini, .language-segmented-btn').forEach(btn => {
      if (btn.dataset.lang === lang) {
        btn.classList.add('active');
        if(btn.tagName === 'BUTTON') {
          btn.style.backgroundColor = 'var(--primary)';
          btn.style.color = '#ffffff';
          btn.style.borderColor = 'var(--primary)';
        }
      } else {
        btn.classList.remove('active');
        if(btn.tagName === 'BUTTON') {
          btn.style.backgroundColor = 'transparent';
          btn.style.color = 'var(--text-secondary)';
          btn.style.borderColor = 'var(--border)';
        }
      }
    });

    // Translate all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(el => {
      const key = el.dataset.translate;
      if (translations[lang] && translations[lang][key]) {
        if (el.tagName === 'INPUT' && el.placeholder) {
          el.placeholder = translations[lang][key];
        } else {
          el.textContent = translations[lang][key];
        }
      }
    });
  }

  // --- Theme Toggler (Dark Mode) ---
  const darkToggle = document.getElementById('dark-mode-switch');
  
  function toggleTheme(isDark) {
    if (isDark) {
      document.body.classList.add('dark-mode');
      if (darkToggle) darkToggle.checked = true;
    } else {
      document.body.classList.remove('dark-mode');
      if (darkToggle) darkToggle.checked = false;
    }
  }

  if (darkToggle) {
    darkToggle.addEventListener('change', (e) => {
      toggleTheme(e.target.checked);
    });
  }

  // --- Auto Irrigation Threshold Slider ---
  const moistureSlider = document.getElementById('moisture-slider');
  const moistureValueDisplay = document.getElementById('moisture-slider-value');
  const moistureSliderText = document.getElementById('moisture-slider-text');

  if (moistureSlider) {
    moistureSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      if (moistureValueDisplay) moistureValueDisplay.textContent = `${val}%`;
      if (moistureSliderText) {
        if (currentLang === 'en') {
          moistureSliderText.textContent = `Automatically turns ON pump when soil moisture falls below ${val}%`;
        } else {
          moistureSliderText.textContent = `ಮಣ್ಣಿನ ತೇವಾಂಶವು ${val}% ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದಾಗ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪಂಪ್ ಆನ್ ಆಗುತ್ತದೆ`;
        }
      }
    });
  }

  // --- Screen Navigation Control ---
  const screens = document.querySelectorAll('.app-screen');
  const topNav = document.getElementById('top-nav');
  const bottomNav = document.getElementById('bottom-nav');
  const topBarTitle = document.getElementById('top-bar-title');

  function navigateTo(screenId) {
    screens.forEach(screen => {
      if (screen.id === screenId) {
        screen.classList.add('active');
      } else {
        screen.classList.remove('active');
      }
    });

    // Reset scroll position
    const contentArea = document.querySelector('.screen-content');
    if (contentArea) contentArea.scrollTop = 0;

    // Show/Hide top and bottom nav chrome based on screen
    if (screenId === 'screen-splash' || screenId === 'screen-login' || screenId === 'screen-create-profile') {
      topNav.classList.add('hidden');
      bottomNav.classList.add('hidden');
    } else {
      topNav.classList.remove('hidden');
      bottomNav.classList.remove('hidden');
      
      // Update top header title based on screen
      if (screenId === 'screen-dashboard') {
        topBarTitle.dataset.translate = 'home_title';
      } else if (screenId === 'screen-analytics') {
        topBarTitle.dataset.translate = 'analytics_title';
      } else if (screenId === 'screen-notifications') {
        topBarTitle.dataset.translate = 'notif_title';
      } else if (screenId === 'screen-profile') {
        topBarTitle.dataset.translate = 'profile_screen_title';
      } else if (screenId === 'screen-settings') {
        topBarTitle.dataset.translate = 'settings_screen_title';
      }
      setLanguage(currentLang); // Refresh text
    }

    // Update active state in bottom navigation
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      if (item.dataset.screen === screenId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  // Bind bottom nav click events
  document.querySelectorAll('.bottom-nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const screenId = item.dataset.screen;
      navigateTo(screenId);
    });
  });

  // --- Splash Screen Auto Transition ---
  const splashScreen = document.getElementById('screen-splash');
  if (splashScreen) {
    // Automatically transition after 3 seconds
    const splashTimer = setTimeout(() => {
      splashScreen.classList.add('fade-out');
      setTimeout(() => {
        splashScreen.classList.remove('active');
        navigateTo('screen-login');
      }, 500);
    }, 3200);

    // Skip splash on click
    splashScreen.addEventListener('click', () => {
      clearTimeout(splashTimer);
      splashScreen.classList.add('fade-out');
      setTimeout(() => {
        splashScreen.classList.remove('active');
        navigateTo('screen-login');
      }, 500);
    });
  }

  // --- Login Screen Actions ---
  const getOtpBtn = document.getElementById('btn-get-otp');
  const phoneInput = document.getElementById('phone-number-input');
  if (getOtpBtn) {
    getOtpBtn.addEventListener('click', () => {
      const num = phoneInput ? phoneInput.value.trim() : '';
      if (num.length < 10) {
        alert(currentLang === 'en' ? "Please enter a valid 10-digit mobile number!" : "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ!");
        return;
      }
      navigateTo('screen-create-profile');
    });
  }

  // --- Language Selection Toggles ---
  document.querySelectorAll('.lang-btn-mini, .language-segmented-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });

  // --- Crop Chip Selection (Multi-select / Toggle) ---
  document.querySelectorAll('.crop-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
    });
  });

  // --- Save Profile Action ---
  const saveProfileBtn = document.getElementById('btn-save-profile');
  const farmerNameInput = document.getElementById('farmer-name');
  const farmNameInput = document.getElementById('farm-name');
  const farmLocationInput = document.getElementById('farm-location');

  if (saveProfileBtn) {
    saveProfileBtn.addEventListener('click', () => {
      const name = farmerNameInput ? farmerNameInput.value.trim() : '';
      const farm = farmNameInput ? farmNameInput.value.trim() : '';
      const loc = farmLocationInput ? farmLocationInput.value.trim() : '';

      if (!name || !farm || !loc) {
        alert(currentLang === 'en' ? "Please fill all the profile fields!" : "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ!");
        return;
      }

      // Update text in dashboard and profile dynamically based on inputs
      document.querySelectorAll('.profile-farmer-name-display').forEach(el => el.textContent = name);
      document.querySelectorAll('.profile-farm-name-display').forEach(el => el.textContent = farm);
      document.querySelectorAll('.profile-location-display').forEach(el => el.textContent = loc);

      navigateTo('screen-dashboard');
    });
  }

  // --- Pump ON/OFF Toggle Control ---
  const pumpToggleBtn = document.getElementById('btn-pump-toggle');
  const pumpStatusText = document.getElementById('pump-status-value');
  const notificationsList = document.getElementById('notif-list-container');

  if (pumpToggleBtn) {
    pumpToggleBtn.addEventListener('click', () => {
      const isCurrentlyOff = !pumpToggleBtn.classList.contains('pump-on');
      
      if (isCurrentlyOff) {
        // Turn Pump ON
        pumpToggleBtn.classList.add('pump-on');
        pumpToggleBtn.style.backgroundColor = '#e8f5e9';
        pumpToggleBtn.style.color = '#2e7d32';
        pumpToggleBtn.textContent = currentLang === 'en' ? translations.en.home_pump_btn_off : translations.kn.home_pump_btn_off;
        pumpStatusText.textContent = currentLang === 'en' ? "Active / ರನ್ನಿಂಗ್" : "ಸಕ್ರಿಯ";
        pumpStatusText.style.color = '#2e7d32';

        // Add Notification Log
        addNotificationCard('log', 'PUMP ACTIVITY LOG', 'Pump 1 was turned ON manually by Farmer.', 'Just now');
      } else {
        // Turn Pump OFF
        pumpToggleBtn.classList.remove('pump-on');
        pumpToggleBtn.style.backgroundColor = '#ffebee';
        pumpToggleBtn.style.color = '#c62828';
        pumpToggleBtn.textContent = currentLang === 'en' ? translations.en.home_pump_btn_on : translations.kn.home_pump_btn_on;
        pumpStatusText.textContent = currentLang === 'en' ? "OFF / ಬಂದ್" : "ಬಂದ್";
        pumpStatusText.style.color = '#c62828';

        // Add Notification Log
        addNotificationCard('log', 'PUMP ACTIVITY LOG', 'Pump 1 was turned OFF manually by Farmer.', 'Just now');
      }
    });
  }

  // Helper function to append notification dynamically
  function addNotificationCard(type, title, message, time) {
    if (!notificationsList) return;

    const notifCard = document.createElement('div');
    notifCard.className = `notif-card unread ${type}`;
    
    let borderSvg = '';
    if (type === 'critical') {
      borderSvg = `<svg viewBox="0 0 24 24" stroke="#d32f2f" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    } else if (type === 'warning') {
      borderSvg = `<svg viewBox="0 0 24 24" stroke="#f57c00" stroke-width="2" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
    } else {
      borderSvg = `<svg viewBox="0 0 24 24" stroke="#2e7d32" stroke-width="2" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    }

    notifCard.innerHTML = `
      <div class="notif-icon-wrapper">${borderSvg}</div>
      <div class="notif-content">
        <div class="notif-title">${title}</div>
        <div class="notif-body">${message}</div>
        <div class="notif-time">${time}</div>
      </div>
    `;

    // Insert at the top of the list
    notificationsList.insertBefore(notifCard, notificationsList.firstChild);
    
    // Increment notification counter badge if exists (can simulate sound/vibrate)
    console.log("Notification Added: ", title);
  }

  // --- Clear Notifications Action ---
  const clearNotifBtn = document.getElementById('btn-clear-notifications');
  if (clearNotifBtn) {
    clearNotifBtn.addEventListener('click', () => {
      if (notificationsList) {
        notificationsList.innerHTML = `<div class="card" style="text-align: center; color: var(--text-secondary); margin-top: 20px;" data-translate="no_notif">No new alerts / ಯಾವುದೇ ಹೊಸ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ</div>`;
      }
    });
  }

  // --- Analytics Weekly Tabs ---
  document.querySelectorAll('#screen-analytics .segment-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#screen-analytics .segment-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Simulate data changes
      const range = btn.textContent.toLowerCase();
      console.log(`Switched analytics to ${range}`);
    });
  });

  // --- Init Defaults ---
  setLanguage('en');
});
