/**
 * Casa Yangoe — Lógica de interfaz y reservaciones
 * Arquitectura modular sin dependencias externas.
 */

(() => {
  'use strict';

  const RESTAURANT_WHATSAPP = '593962733269';

  /**
   * Catálogo gastronómico de Casa Yangoe (Cuenca, Ecuador)
   */
  const MENU_ITEMS = [
    // Desayunos & Café
    {
      category: 'desayunos',
      name: 'Desayuno Cuencano de Origen',
      price: '$11.50',
      description: 'Mote pillo cremoso con huevos de campo, quesillo fresco del Azuay, aguacate, pan artesanal de masa madre y café filtrado o infusión de horchata.',
      diet: ['veggie']
    },
    {
      category: 'desayunos',
      name: 'Tostada Agroecológica de Masa Madre',
      price: '$9.00',
      description: 'Pan de fermentación lenta, puré de aguacate con limón sutil, huevos pochados, brotes orgánicos y sal en escamas.',
      diet: ['veggie']
    },
    {
      category: 'desayunos',
      name: 'Bolón de Verde & Queso Maduro',
      price: '$8.50',
      description: 'Plátano verde majado a mano con queso maduro de finca, acompañado de ají de tomate de árbol y huevo frito.',
      diet: ['veggie', 'gf']
    },
    {
      category: 'desayunos',
      name: 'Granola Andina & Fruta de Temporada',
      price: '$7.50',
      description: 'Quinua crocante, amaranto, miel pura de abeja del Azuay, yogurt natural artesanal y frutas frescas del mercado.',
      diet: ['veggie', 'gf']
    },

    // Cocina de Autor
    {
      category: 'principales',
      name: 'Trucha Andina a la Plancha',
      price: '$16.50',
      description: 'Trucha fresca de altura con piel crocante, papas nativas rostizadas al romero, chimichurri de hierbas andinas y vegetales orgánicos.',
      diet: ['gf']
    },
    {
      category: 'principales',
      name: 'Locro de Papa de Altura',
      price: '$10.50',
      description: 'Clásico ecuatoriano de papa chola, queso fresco, aguacate, maíz tostado y ají casero.',
      diet: ['veggie', 'gf']
    },
    {
      category: 'principales',
      name: 'Seco de Pollo de Campo en Cerveza Artesanal',
      price: '$15.00',
      description: 'Cocción lenta con naranjilla, cilantro fresco y especias, servido con arroz amarillo, maduro asado y encurtido.',
      diet: ['gf']
    },
    {
      category: 'principales',
      name: 'Risotto de Quinua & Hongos del Bosque',
      price: '$14.00',
      description: 'Quinua orgánica cremosa, mezcla de hongos salteados, queso maduro andino y aceite de hierbaluisa.',
      diet: ['veggie', 'gf']
    },

    // Piqueos & Compartir
    {
      category: 'piqueos',
      name: 'Tabla Agroecológica Casa Yangoe',
      price: '$18.00',
      description: 'Selección de quesos artesanales locales, hummus de chocho, pan de masa madre, aceitunas, miel de abeja y encurtidos de la casa.',
      diet: ['veggie']
    },
    {
      category: 'piqueos',
      name: 'Empanadas de Viento & Morocho',
      price: '$8.00',
      description: 'Cuatro empanadas crocantes rellenas de quesillo y cebolla blanca, acompañadas de ají de piedra y miel de caña.',
      diet: ['veggie']
    },
    {
      category: 'piqueos',
      name: 'Ceviche de Chocho & Palmito',
      price: '$9.50',
      description: 'Chocho andino marinado en cítricos, palmito fresco, tomate riñón, cilantro, canguil y chifles artesanales.',
      diet: ['veggie', 'gf']
    },
    {
      category: 'piqueos',
      name: 'Papas Nativas con Salsa de Maní',
      price: '$7.50',
      description: 'Papas chauchas doradas al horno servidas con salsa tradicional de maní tostado y cebolla encurtida.',
      diet: ['veggie', 'gf']
    },

    // Bebidas & Mistelas
    {
      category: 'bebidas',
      name: 'Mistela Artesanal de la Casa',
      price: '$6.50',
      description: 'Macerado tradicional de caña con mora silvestre, maracuyá o pétalos de rosa andina.',
      diet: ['veggie', 'gf']
    },
    {
      category: 'bebidas',
      name: 'Yangoe Botánico (Cóctel de Autor)',
      price: '$9.50',
      description: 'Destilado ecuatoriano, infusión de cedrón y hierbaluisa, limón sutil y tónica artesanal.',
      diet: ['veggie', 'gf']
    },
    {
      category: 'bebidas',
      name: 'Café Filtrado V60 · Loja / Zamora',
      price: '$4.20',
      description: 'Extracción limpia en mesa con granos de especialidad tostados localmente. Notas a cacao y panela.',
      diet: ['veggie', 'gf']
    },
    {
      category: 'bebidas',
      name: 'Horchata Cuencana Orgánica',
      price: '$3.50',
      description: 'Infusión tradicional de 16 hierbas y flores medicinales del sur del Ecuador con un toque de limón.',
      diet: ['veggie', 'gf']
    }
  ];

  const DIET_LABELS = {
    veggie: 'Vegetariano',
    gf: 'Sin Gluten'
  };

  let activeCategory = 'desayunos';
  let activeDiet = 'all';

  /* ========================================================================
     1. Estado en vivo del restaurante (Hora de Ecuador: America/Guayaquil)
     ======================================================================== */
  function updateLiveStatus() {
    const statusPill = document.getElementById('live-status');
    if (!statusPill) return;

    const statusText = statusPill.querySelector('.status-text');
    const now = new Date();
    const ecTimeString = now.toLocaleString('en-US', { timeZone: 'America/Guayaquil' });
    const ecDate = new Date(ecTimeString);

    const day = ecDate.getDay(); // 0 = Domingo, 5 = Viernes
    const hour = ecDate.getHours();
    const minutes = ecDate.getMinutes();
    const currentMinutes = hour * 60 + minutes;

    const openMinutes = 9 * 60;
    const closeMinutes = day === 5 ? 23 * 60 : 22 * 60;

    statusPill.classList.remove('is-open', 'is-closed');

    if (day === 0) {
      statusPill.classList.add('is-closed');
      statusText.textContent = 'Cerrado los domingos';
      return;
    }

    if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
      statusPill.classList.add('is-open');
      const closeHourLabel = day === 5 ? '23:00' : '22:00';
      statusText.textContent = `Abierto hoy · Hasta ${closeHourLabel}`;
    } else {
      statusPill.classList.add('is-closed');
      statusText.textContent = 'Cerrado ahora · Abre 09:00';
    }
  }

  /* ========================================================================
     2. Renderizado e interacción de La Carta
     ======================================================================== */
  function renderMenu() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;

    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCategory = item.category === activeCategory;
      const matchesDiet = activeDiet === 'all' || item.diet.includes(activeDiet);
      return matchesCategory && matchesDiet;
    });

    grid.textContent = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'menu-empty';
      empty.textContent = 'No hay platos disponibles con este filtro en la categoría seleccionada.';
      grid.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'menu-item';

      const top = document.createElement('div');
      top.className = 'menu-item-top';

      const title = document.createElement('h3');
      title.className = 'menu-item-name';
      title.textContent = item.name;

      const price = document.createElement('span');
      price.className = 'menu-item-price';
      price.textContent = item.price;

      top.append(title, price);

      const desc = document.createElement('p');
      desc.className = 'menu-item-desc';
      desc.textContent = item.description;

      card.append(top, desc);

      if (item.diet.length > 0) {
        const tags = document.createElement('div');
        tags.className = 'menu-item-tags';

        item.diet.forEach((tagKey) => {
          const tag = document.createElement('span');
          tag.className = 'diet-tag';
          tag.textContent = DIET_LABELS[tagKey] || tagKey;
          tags.appendChild(tag);
        });

        card.appendChild(tags);
      }

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  }

  function initMenuControls() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const dietChips = document.querySelectorAll('.filter-chip');

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabButtons.forEach((other) => {
          other.classList.remove('is-active');
          other.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        activeCategory = btn.dataset.category;
        renderMenu();
      });
    });

    dietChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        dietChips.forEach((other) => other.classList.remove('is-active'));
        chip.classList.add('is-active');
        activeDiet = chip.dataset.diet;
        renderMenu();
      });
    });

    renderMenu();
  }

  /* ========================================================================
     3. Navegación móvil y accesos directos de eventos
     ======================================================================== */
  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    const closeDrawer = () => {
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      drawer.hidden = isExpanded;
      toggle.setAttribute('aria-expanded', String(!isExpanded));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  function initEventQuickBooking() {
    const buttons = document.querySelectorAll('.js-book-event');
    const notesField = document.getElementById('res-notes');
    const nameField = document.getElementById('res-name');
    const resSection = document.getElementById('reservaciones');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const eventTitle = btn.dataset.event || '';
        if (notesField) {
          notesField.value = `Reserva para: ${eventTitle}`;
        }
        if (resSection) {
          resSection.scrollIntoView({ behavior: 'smooth' });
        }
        setTimeout(() => {
          if (nameField) nameField.focus();
        }, 450);
      });
    });
  }

  /* ========================================================================
     4. Sistema de Reservaciones con validación y enlace a WhatsApp
     ======================================================================== */
  function formatLocalDateISO(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function populateTimeSlots(dateStr) {
    const timeSelect = document.getElementById('res-time');
    const dateError = document.getElementById('err-date');
    if (!timeSelect) return;

    timeSelect.textContent = '';

    if (!dateStr) return;

    const [y, m, d] = dateStr.split('-').map(Number);
    const selectedDate = new Date(y, m - 1, d);
    const dayOfWeek = selectedDate.getDay();

    if (dayOfWeek === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Cerrado los domingos';
      timeSelect.appendChild(opt);
      timeSelect.disabled = true;
      if (dateError) {
        dateError.textContent = 'Los domingos Casa Yangoe permanece cerrado. Seleccione de lunes a sábado.';
      }
      return;
    }

    timeSelect.disabled = false;
    if (dateError) dateError.textContent = '';

    const lastHour = dayOfWeek === 5 ? 22 : 21;
    const slots = [];

    for (let h = 9; h <= lastHour; h++) {
      slots.push(`${String(h).padStart(2, '0')}:00`);
      if (h < lastHour) {
        slots.push(`${String(h).padStart(2, '0')}:30`);
      }
    }

    slots.forEach((slot) => {
      const option = document.createElement('option');
      option.value = slot;
      option.textContent = slot;
      if (slot === '13:00') option.selected = true;
      timeSelect.appendChild(option);
    });
  }

  function initReservationForm() {
    const form = document.getElementById('reservation-form');
    const confirmationPanel = document.getElementById('reservation-confirmation');
    const dateInput = document.getElementById('res-date');
    const resetBtn = document.getElementById('conf-reset-btn');
    if (!form || !confirmationPanel || !dateInput) return;

    const today = new Date();
    const minDate = formatLocalDateISO(today);
    dateInput.min = minDate;

    // Si hoy es domingo, preseleccionar lunes
    const defaultDate = new Date(today);
    if (defaultDate.getDay() === 0) {
      defaultDate.setDate(defaultDate.getDate() + 1);
    }
    dateInput.value = formatLocalDateISO(defaultDate);
    populateTimeSlots(dateInput.value);

    dateInput.addEventListener('change', (e) => {
      populateTimeSlots(e.target.value);
    });

    const clearErrors = () => {
      form.querySelectorAll('.field-error').forEach((el) => {
        el.textContent = '';
      });
      form.querySelectorAll('.is-invalid').forEach((el) => {
        el.classList.remove('is-invalid');
      });
    };

    const setFieldError = (inputId, errId, message) => {
      const input = document.getElementById(inputId);
      const err = document.getElementById(errId);
      if (input) input.classList.add('is-invalid');
      if (err) err.textContent = message;
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors();

      const name = document.getElementById('res-name').value.trim();
      const phone = document.getElementById('res-phone').value.trim();
      const email = document.getElementById('res-email').value.trim();
      const guests = document.getElementById('res-guests').value;
      const dateVal = dateInput.value;
      const timeVal = document.getElementById('res-time').value;
      const zone = document.getElementById('res-zone').value;
      const notes = document.getElementById('res-notes').value.trim();

      let isValid = true;

      if (name.length < 2) {
        setFieldError('res-name', 'err-name', 'Ingrese su nombre completo.');
        isValid = false;
      }

      if (phone.length < 7) {
        setFieldError('res-phone', 'err-phone', 'Ingrese un número de contacto válido.');
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        setFieldError('res-email', 'err-email', 'Ingrese un correo electrónico válido.');
        isValid = false;
      }

      if (!dateVal) {
        setFieldError('res-date', 'err-date', 'Seleccione una fecha.');
        isValid = false;
      } else {
        const [y, m, d] = dateVal.split('-').map(Number);
        if (new Date(y, m - 1, d).getDay() === 0) {
          setFieldError('res-date', 'err-date', 'Los domingos permanecemos cerrados.');
          isValid = false;
        }
      }

      if (!timeVal) {
        setFieldError('res-time', 'err-time', 'Seleccione un horario disponible.');
        isValid = false;
      }

      if (!isValid) return;

      const bookingCode = `CY-${Math.floor(1000 + Math.random() * 9000)}`;
      const guestsLabel = guests === '1' ? '1 persona' : `${guests} personas`;

      const summaryContainer = document.getElementById('conf-summary');
      const codeEl = document.getElementById('conf-code');
      const waLink = document.getElementById('conf-whatsapp-link');

      if (codeEl) codeEl.textContent = bookingCode;

      if (summaryContainer) {
        summaryContainer.textContent = '';
        const rows = [
          ['Titular', name],
          ['Fecha', dateVal],
          ['Hora', timeVal],
          ['Personas', guestsLabel],
          ['Ambiente', zone]
        ];
        if (notes) rows.push(['Notas', notes]);

        rows.forEach(([label, val]) => {
          const row = document.createElement('div');
          const dt = document.createElement('dt');
          dt.textContent = label;
          const dd = document.createElement('dd');
          dd.textContent = val;
          row.append(dt, dd);
          summaryContainer.appendChild(row);
        });
      }

      if (waLink) {
        const messageLines = [
          `Hola Casa Yangoe, solicito confirmar mi reserva (${bookingCode}):`,
          `- Nombre: ${name}`,
          `- Fecha: ${dateVal}`,
          `- Hora: ${timeVal}`,
          `- Personas: ${guestsLabel}`,
          `- Ambiente: ${zone}`,
          `- Correo: ${email}`
        ];
        if (notes) messageLines.push(`- Notas: ${notes}`);

        const encoded = encodeURIComponent(messageLines.join('\n'));
        waLink.href = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encoded}`;
      }

      form.hidden = true;
      confirmationPanel.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        dateInput.value = formatLocalDateISO(defaultDate);
        populateTimeSlots(dateInput.value);
        confirmationPanel.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* ========================================================================
     Inicialización
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    updateLiveStatus();
    setInterval(updateLiveStatus, 60000);

    initMenuControls();
    initMobileNav();
    initEventQuickBooking();
    initReservationForm();
  });
})();
