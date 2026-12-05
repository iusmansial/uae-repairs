(() => {
  const WHATSAPP_NUMBER = '971569191459';

  const SYMPTOMS_BY_APPLIANCE = {
    'Washing Machine': [
      'Not draining water',
      'Won’t spin / drum stuck',
      'Water leaking from door or hose',
      'Heavy vibration or loud noise',
      'Power issue or error code on display'
    ],
    'Refrigerator': [
      'Not cooling properly',
      'Freezer frost or icing buildup',
      'Compressor or relay fault',
      'Water leaking inside or underneath',
      'Door seal or temperature sensor issue'
    ],
    'AC Unit': [
      'Not cooling / blowing warm air',
      'Water leaking indoors',
      'Gas refill & routine servicing',
      'Loud noise or vibration',
      'Won’t turn on / thermostat fault'
    ]
  };

  let selectedAppliance = 'Washing Machine';

  const applianceTabs = document.querySelectorAll('[data-appliance]');
  const symptomSelect = document.getElementById('symptom-select');
  const emirateSelect = document.getElementById('emirate-select');
  const locationNote = document.getElementById('location-note');
  const previewText = document.getElementById('preview-text');
  const sendWhatsAppBtn = document.getElementById('send-whatsapp-btn');

  function updatePreviewAndLink() {
    const symptom = symptomSelect ? symptomSelect.value : '';
    const emirate = emirateSelect ? emirateSelect.value : 'Dubai';
    const note = locationNote ? locationNote.value.trim() : '';

    const fullMessage = [
      `Hello UAE Repairs, I need a technician for my ${selectedAppliance}.`,
      `Issue: ${symptom}.`,
      `Location: ${emirate}${note ? ` (${note})` : ''}.`
    ].join(' ');

    if (previewText) {
      previewText.textContent = fullMessage;
    }

    if (sendWhatsAppBtn) {
      sendWhatsAppBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
    }
  }

  function populateSymptoms() {
    if (!symptomSelect) return;
    const symptoms = SYMPTOMS_BY_APPLIANCE[selectedAppliance] || [];
    symptomSelect.innerHTML = '';

    symptoms.forEach((symptom) => {
      const option = document.createElement('option');
      option.value = symptom;
      option.textContent = symptom;
      symptomSelect.appendChild(option);
    });

    updatePreviewAndLink();
  }

  applianceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      selectedAppliance = tab.dataset.appliance;
      applianceTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-checked', String(active));
      });
      populateSymptoms();
    });
  });

  if (symptomSelect) {
    symptomSelect.addEventListener('change', updatePreviewAndLink);
  }
  if (emirateSelect) {
    emirateSelect.addEventListener('change', updatePreviewAndLink);
  }
  if (locationNote) {
    locationNote.addEventListener('input', updatePreviewAndLink);
  }

  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  populateSymptoms();
})();
