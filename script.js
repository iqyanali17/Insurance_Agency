// C:/Insurance Agency/script.js

document.addEventListener('DOMContentLoaded', () => {

  // --- Hero Stats Count-Up ---
  const statNumbers = document.querySelectorAll('.stats-bar .stat-number[data-count]');

  if (statNumbers.length) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let statsAnimated = false;

    function formatStat(element, value) {
      const decimals = Number(element.dataset.decimals || 0);
      const suffix = element.dataset.suffix || '';
      return `${value.toFixed(decimals)}${suffix}`;
    }

    function animateStats() {
      if (statsAnimated) return;
      statsAnimated = true;

      if (reducedMotion) {
        statNumbers.forEach(stat => {
          stat.textContent = formatStat(stat, Number(stat.dataset.count));
        });
        return;
      }

      statNumbers.forEach((stat, index) => {
        const target = Number(stat.dataset.count);
        const duration = 1600;
        const delay = index * 100;
        let startTime;

        function updateCount(timestamp) {
          if (!startTime) startTime = timestamp;
          const elapsed = timestamp - startTime;

          if (elapsed < delay) {
            window.requestAnimationFrame(updateCount);
            return;
          }

          const progress = Math.min((elapsed - delay) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          stat.textContent = formatStat(stat, target * easedProgress);

          if (progress < 1) {
            window.requestAnimationFrame(updateCount);
          } else {
            stat.textContent = formatStat(stat, target);
          }
        }

        window.requestAnimationFrame(updateCount);
      });
    }

    const statsBar = document.querySelector('.stats-bar');

    if ('IntersectionObserver' in window && statsBar) {
      const statsObserver = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          animateStats();
          statsObserver.disconnect();
        }
      }, { threshold: 0.35 });

      statsObserver.observe(statsBar);
    } else {
      animateStats();
    }
  }

  // ─── Insurance Plan Modal ────────────────────────────────────────────────

  const planData = {
    life: {
      label: 'Insurance Plans',
      title: 'Life Insurance',
      color: '#0284c7',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
      desc: 'Life Insurance is a contract between you and an insurance company where you pay regular premiums, and in return, the insurer pays a lump sum amount (Sum Assured) to your nominated family members upon your death. It is the financial backbone that ensures your family\'s lifestyle, loans, and future goals are protected even in your absence.',
      benefits: [
        'Financial security for your family', 'Covers outstanding loans & liabilities',
        'Children\'s education funding', 'Spouse\'s retirement income',
        'Tax deduction under Section 80C', 'Maturity/survival benefit options',
        'Rider add-ons (accident, disability)', 'Loan against policy available'
      ],
      who: 'Ideal for married individuals, parents with dependents, home loan borrowers, and primary earning members of a family who want to ensure their loved ones are never financially vulnerable.',
      stats: [
        { value: '₹50L+', label: 'Min. Cover' },
        { value: '30 yrs', label: 'Max Policy Term' },
        { value: '98%+', label: 'Claim Ratio' }
      ],
      insurers: ['LIC', 'HDFC Life', 'SBI Life', 'ICICI Prudential', 'Max Life', 'Bajaj Allianz Life']
    },
    health: {
      label: 'Insurance Plans',
      title: 'Health Insurance',
      color: '#0d9488',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>',
      desc: 'Health Insurance covers your medical expenses including hospitalisation, surgeries, day-care procedures, pre & post hospitalisation costs, and critical illness treatment. With rising medical inflation in India (14% annually), a health plan ensures you receive world-class treatment without depleting your savings.',
      benefits: [
        'Cashless hospitalisation (10,000+ hospitals)', 'Pre & post hospitalisation cover',
        'Day-care procedures covered', 'Critical illness cover option',
        'No-claim bonus up to 100%', 'Annual health check-ups free',
        'Tax benefit under Section 80D', 'Family floater option available'
      ],
      who: 'Essential for every individual and family — especially self-employed professionals, senior citizens, people with lifestyle diseases, and anyone not covered by employer group insurance.',
      stats: [
        { value: '₹5L–₹1Cr', label: 'Sum Insured' },
        { value: '14,000+', label: 'Network Hospitals' },
        { value: '24 hrs', label: 'Claim Support' }
      ],
      insurers: ['Star Health', 'Care Health', 'ICICI Lombard', 'Niva Bupa', 'Bajaj Allianz', 'HDFC Ergo']
    },
    vehicle: {
      label: 'Insurance Plans',
      title: 'Vehicle Insurance',
      color: '#ca8a04',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="22" height="13" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="16" x2="12" y2="21"></line></svg>',
      desc: 'Vehicle Insurance protects your car or two-wheeler against financial losses arising from accidents, theft, natural calamities, fire, and third-party liabilities. Third-party insurance is legally mandatory in India under the Motor Vehicles Act, 1988. A comprehensive policy adds own-damage cover for complete peace of mind.',
      benefits: [
        'Mandatory third-party liability cover', 'Own damage cover for accidents',
        'Theft & total loss protection', 'Natural calamity coverage',
        'Zero depreciation add-on available', '6,800+ cashless garages',
        'Personal accident cover ₹15L', '24/7 roadside assistance'
      ],
      who: 'Mandatory for all vehicle owners in India. Comprehensive cover is strongly recommended for new vehicles, high-value cars, and vehicles used for daily commuting.',
      stats: [
        { value: '100%', label: 'Legally Mandatory' },
        { value: '6,800+', label: 'Cashless Garages' },
        { value: '48 hrs', label: 'Claim Settlement' }
      ],
      insurers: ['TATA AIG', 'Bajaj Allianz', 'HDFC Ergo', 'ICICI Lombard', 'New India', 'Reliance General']
    },
    term: {
      label: 'Insurance Plans',
      title: 'Term Insurance',
      color: '#dc2626',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
      desc: 'Term Insurance is the purest and most affordable form of life insurance. You pay a small annual premium for a very high Sum Assured (₹1 Crore+) for a defined term. If you pass away during the policy period, your family receives the full cover amount. No investment component — just maximum protection at the lowest cost.',
      benefits: [
        '₹1 Crore cover from ~₹500/month', 'Longest terms up to age 85',
        'Income payout option for family', 'Critical illness rider available',
        'Accidental death benefit add-on', 'Premium waiver on disability',
        'Return of premium option', 'Tax benefit u/s 80C & 10(10D)'
      ],
      who: 'The #1 recommended plan for young professionals, newly married couples, parents, and anyone with financial dependents or outstanding loans (home loan, car loan, business loan).',
      stats: [
        { value: '₹1Cr+', label: 'Cover Amount' },
        { value: '~₹500', label: 'Per Month' },
        { value: '99.4%', label: 'Claim Ratio' }
      ],
      insurers: ['LIC', 'HDFC Click2Protect', 'ICICI iProtect', 'Max Smart Secure', 'Tata AIA', 'Canara HSBC']
    },
    investment: {
      label: 'Insurance Plans',
      title: 'Investment Plans',
      color: '#9333ea',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
      desc: 'Investment-linked Insurance Plans (ULIPs & Endowment Plans) combine life insurance protection with wealth creation. A portion of your premium goes into market-linked or guaranteed funds, growing your money over time while keeping your family protected. These plans come with tax-free maturity benefits under Section 10(10D).',
      benefits: [
        'Life cover + wealth growth combined', 'Market-linked (ULIP) or guaranteed returns',
        'Tax-free maturity amount 10(10D)', 'Partial withdrawal after lock-in',
        'Multiple fund options to choose', 'Switch between funds anytime',
        'Loyalty additions & bonuses', 'Premium waiver on death/disability'
      ],
      who: 'Best suited for investors with a 10–15 year horizon who want insurance + returns in a single product, and those looking for tax-efficient, long-term wealth accumulation.',
      stats: [
        { value: '8–12%', label: 'Expected Returns*' },
        { value: '10 yrs', label: 'Min. Horizon' },
        { value: '0% Tax', label: 'Maturity Amount' }
      ],
      insurers: ['HDFC Life', 'SBI Life', 'ICICI Prudential', 'Bajaj Allianz Life', 'Tata AIA', 'Max Life']
    },
    other: {
      label: 'Insurance Plans',
      title: 'Other Plans',
      color: '#0f2d4a',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path><path d="M2 12h20"></path></svg>',
      desc: 'Beyond standard personal plans, we offer a wide range of specialised insurance solutions for businesses, groups, and unique needs. Whether you run a shop, a factory, or manage a large employee workforce, we have a tailored policy to cover your specific liabilities and risks.',
      benefits: [
        'Group Health Insurance for employees', 'Shop & business property cover',
        'Fire & burglary insurance', 'Marine cargo insurance',
        'Professional indemnity cover', 'Directors & Officers liability',
        'Travel insurance (domestic & international)', 'Personal accident group cover'
      ],
      who: 'Business owners, employers offering employee benefits, exporters/importers, professionals needing indemnity cover, and individuals requiring travel or personal accident protection.',
      stats: [
        { value: '50+', label: 'Plan Types' },
        { value: '25+', label: 'Partner Insurers' },
        { value: 'Custom', label: 'Tailored Cover' }
      ],
      insurers: ['New India', 'National Insurance', 'United India', 'TATA AIG', 'ICICI Lombard', 'Bajaj Allianz']
    }
  };

  const planModal     = document.getElementById('planModal');
  const modalBackdrop = planModal.querySelector('.plan-modal-backdrop');
  const modalClose    = document.getElementById('planModalClose');

  function openPlanModal(type) {
    const d = planData[type];
    if (!d) return;

    // Header colour
    const header = document.getElementById('planModalHeader');
    header.style.background = `linear-gradient(135deg, ${d.color}, var(--primary))`;

    // Fill content
    document.getElementById('planModalIcon').innerHTML  = d.icon;
    document.getElementById('planModalLabel').textContent = d.label;
    document.getElementById('planModalTitle').textContent = d.title;
    document.getElementById('planModalDesc').textContent  = d.desc;

    // Benefits
    document.getElementById('planModalBenefits').innerHTML =
      d.benefits.map(b => `<li>${b}</li>`).join('');

    // Who
    document.getElementById('planModalWho').textContent = d.who;

    // Stats
    document.getElementById('planModalStats').innerHTML =
      d.stats.map(s => `<div class="plan-modal-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('');

    // Insurers
    document.getElementById('planModalInsurers').innerHTML =
      d.insurers.map(i => `<span class="plan-modal-insurer-tag">${i}</span>`).join('');

    // CTA pre-fills insurance type & closes modal
    const cta = document.getElementById('planModalCta');
    cta.onclick = () => {
      closePlanModal();
      // Pre-select the insurance type in the contact form
      const sel = document.getElementById('insuranceType');
      const typeMap = { life:'Life', health:'Health', vehicle:'Vehicle', term:'Term', investment:'Investment', other:'Other' };
      if (sel && typeMap[type]) sel.value = typeMap[type];
    };

    planModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closePlanModal() {
    planModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Open on card click / keyboard
  document.querySelectorAll('.service-card[data-plan]').forEach(card => {
    card.addEventListener('click', () => openPlanModal(card.dataset.plan));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPlanModal(card.dataset.plan); }});
  });

  // "View All Plans" — scroll to #services and close dropdown/mobile menu
  document.querySelector('.nav-dd-view-all')?.addEventListener('click', () => {
    navLinks.classList.remove('active');
    document.querySelector('.nav-dropdown-item')?.classList.remove('open');
  });

  // Open modal from navbar dropdown links
  document.querySelectorAll('.nav-dropdown-link[data-plan], .footer-links a[data-plan]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      // Close mobile menu if open
      navLinks.classList.remove('active');
      document.querySelector('.nav-dropdown-item')?.classList.remove('open');
      // Small delay so scroll to #services completes first, then open modal
      window.location.hash = 'services';
      setTimeout(() => openPlanModal(link.dataset.plan), 80);
    });
  });

  // Close handlers
  modalClose.addEventListener('click', closePlanModal);
  modalBackdrop.addEventListener('click', closePlanModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePlanModal(); });

  // ─── Partners Carousel — duplicate cards for seamless infinite scroll ───
  const track = document.getElementById('partnersTrack');
  if (track) {
    const clone = track.innerHTML;
    track.innerHTML += clone; // double the items so scroll loops seamlessly
  }

  const comparePlans = {
    life: {
      label: 'Life Insurance',
      features: ['Sum Assured', 'Premium (Annual)', 'Policy Term', 'Death Benefit', 'Maturity Benefit', 'Tax Benefit', 'Loan Facility', 'Surrender Value', 'Grace Period', 'Best For'],
      plans: [
        {
          name: 'LIC Jeevan Anand', badge: '', badgeType: '',
          values: ['₹5L – ₹50L', '~₹8,000/yr', '15 – 35 yrs', '✔ Full SA + Bonus', '✔ SA + Bonus', 'Up to ₹1.5L u/s 80C', '✔ After 3 yrs', '✔ After 3 yrs', '30 days', 'Lifelong cover seekers']
        },
        {
          name: 'HDFC Life Sanchay', badge: 'Popular', badgeType: 'popular',
          values: ['₹2L – ₹1Cr', '~₹12,000/yr', '10 – 40 yrs', '✔ SA + Guaranteed Returns', '✔ Guaranteed Payout', 'Up to ₹1.5L u/s 80C', '✔ After 5 yrs', '✔ After 5 yrs', '30 days', 'Guaranteed return seekers']
        },
        {
          name: 'SBI Life Smart Wealth', badge: 'Best Value', badgeType: 'best',
          values: ['₹1L – ₹2Cr', '~₹10,000/yr', '10 – 30 yrs', '✔ Higher of SA or Fund', '✔ Fund Value', 'Up to ₹1.5L u/s 80C', '✔ After 3 yrs', '✔ After 3 yrs', '30 days', 'Market-linked growth']
        }
      ]
    },
    health: {
      label: 'Health Insurance',
      features: ['Sum Insured', 'Premium (Annual)', 'Network Hospitals', 'Pre-existing Diseases', 'Cashless Claims', 'Room Rent Limit', 'Day Care Procedures', 'No Claim Bonus', 'Pre & Post Hospitalisation', 'Best For'],
      plans: [
        {
          name: 'Star Health Assure', badge: '', badgeType: '',
          values: ['₹5L – ₹1Cr', '~₹7,500/yr', '14,000+', 'Covered after 3 yrs', '✔ Cashless', 'No room cap', '586 procedures', '✔ Up to 50%', '60 / 180 days', 'Comprehensive cover']
        },
        {
          name: 'ICICI Lombard Complete', badge: 'Popular', badgeType: 'popular',
          values: ['₹3L – ₹50L', '~₹6,800/yr', '6,500+', 'Covered after 4 yrs', '✔ Cashless', 'Single AC room', '150 procedures', '✔ Up to 50%', '30 / 60 days', 'Affordable families']
        },
        {
          name: 'Care Supreme', badge: 'Best Value', badgeType: 'best',
          values: ['₹5L – ₹6Cr', '~₹9,200/yr', '19,000+', 'Covered after 2 yrs', '✔ Cashless', 'No room cap', '541 procedures', '✔ Up to 100%', '60 / 180 days', 'High sum insured needs']
        }
      ]
    },
    vehicle: {
      label: 'Vehicle Insurance',
      features: ['Coverage Type', 'Premium (Annual)', 'IDV (Insured Value)', 'Third Party Cover', 'Own Damage', 'Cashless Garages', 'Zero Depreciation', 'Engine Protection', 'Personal Accident', 'Best For'],
      plans: [
        {
          name: 'TATA AIG Comprehensive', badge: '', badgeType: '',
          values: ['Comprehensive', '~₹4,200/yr', 'Market value', '✔ Unlimited', '✔ Included', '5,800+', 'Add-on available', 'Add-on available', '✔ ₹15L cover', 'Full protection']
        },
        {
          name: 'Bajaj Allianz Own Damage', badge: 'Popular', badgeType: 'popular',
          values: ['Comprehensive', '~₹3,800/yr', 'Agreed value', '✔ Unlimited', '✔ Included', '4,000+', '✔ Included', 'Add-on available', '✔ ₹15L cover', 'Budget-conscious drivers']
        },
        {
          name: 'HDFC Ergo Zero Dep', badge: 'Best Value', badgeType: 'best',
          values: ['Comprehensive + Add-ons', '~₹5,100/yr', 'Invoice value', '✔ Unlimited', '✔ Included', '6,800+', '✔ Zero dep included', '✔ Included', '✔ ₹15L cover', 'New car owners']
        }
      ]
    },
    term: {
      label: 'Term Plans',
      features: ['Life Cover', 'Premium (Annual)', 'Policy Term', 'Death Benefit Payout', 'Critical Illness Rider', 'Accidental Death Rider', 'Premium Waiver', 'Return of Premium', 'Claim Settlement Ratio', 'Best For'],
      plans: [
        {
          name: 'LIC Tech Term', badge: '', badgeType: '',
          values: ['₹50L – ₹10Cr', '~₹7,000/yr', '10 – 40 yrs', 'Lump sum / Monthly', 'Add-on available', 'Add-on available', '✔ On disability', '✖ Not available', '98.6%', 'Trust & reliability']
        },
        {
          name: 'HDFC Click2Protect', badge: 'Popular', badgeType: 'popular',
          values: ['₹50L – ₹20Cr', '~₹6,200/yr', '5 – 85 yrs age', 'Lump sum / Income', '✔ Built-in option', '✔ Built-in option', '✔ On disability', 'Add-on available', '99.4%', 'Flexible payouts']
        },
        {
          name: 'ICICI iProtect Smart', badge: 'Best Value', badgeType: 'best',
          values: ['₹50L – ₹20Cr', '~₹5,800/yr', '5 – 40 yrs', 'Lump sum / Income / Both', '✔ 34 illnesses covered', '✔ Included', '✔ On disability', 'Add-on available', '99.2%', 'Maximum riders & cover']
        }
      ]
    },
    investment: {
      label: 'Investment Plans',
      features: ['Min Investment', 'Expected Returns', 'Policy Term', 'Life Cover', 'Fund Options', 'Partial Withdrawal', 'Liquidity', 'Tax Benefit (80C)', 'Maturity Tax', 'Best For'],
      plans: [
        {
          name: 'LIC Jeevan Umang', badge: '', badgeType: '',
          values: ['₹1,000/mo', '5% – 6% p.a.', '15 – 40 yrs', '✔ Included', 'Traditional / Bonus', '✖ Not allowed', 'Low (surrender only)', '✔ Up to ₹1.5L', 'Tax-free maturity', 'Safe guaranteed returns']
        },
        {
          name: 'HDFC Life ProGrowth', badge: 'Popular', badgeType: 'popular',
          values: ['₹2,000/mo', '8% – 12% p.a.*', '10 – 40 yrs', '✔ Included', '7 fund options', '✔ After 5 yrs', 'Moderate', '✔ Up to ₹1.5L', 'Tax-free u/s 10(10D)', 'Market-linked wealth growth']
        },
        {
          name: 'SBI Life Smart Platina', badge: 'Best Value', badgeType: 'best',
          values: ['₹1,500/mo', '6% – 7% p.a.', '12 – 30 yrs', '✔ Included', 'Guaranteed + Bonus', '✔ After 3 yrs', 'Moderate', '✔ Up to ₹1.5L', 'Tax-free maturity', 'Balanced safety + growth']
        }
      ]
    }
  };

  function renderCompareTable(type) {
    const data = comparePlans[type];
    const wrap = document.getElementById('compareTableWrap');
    if (!wrap || !data) return;

    const recommendedIndex = data.plans.findIndex(p => p.badgeType === 'best');

    let html = `<div class="compare-table-scroll"><table class="compare-table">`;

    // Header row
    html += `<thead><tr><th class="compare-feature-col">Feature</th>`;
    data.plans.forEach((plan, i) => {
      const highlighted = i === recommendedIndex ? 'compare-col-highlight' : '';
      html += `<th class="compare-plan-col ${highlighted}">
        ${plan.badge ? `<span class="compare-badge compare-badge--${plan.badgeType}">${plan.badge}</span>` : ''}
        <span class="compare-plan-name">${plan.name}</span>
      </th>`;
    });
    html += `</tr></thead>`;

    // Feature rows
    html += `<tbody>`;
    data.features.forEach((feature, fi) => {
      html += `<tr>`;
      html += `<td class="compare-feature-label">${feature}</td>`;
      data.plans.forEach((plan, pi) => {
        const highlighted = pi === recommendedIndex ? 'compare-col-highlight' : '';
        const val = plan.values[fi];
        const isCheck = val === '✔' || val.startsWith('✔');
        const isCross = val === '✖' || val.startsWith('✖');
        let cellClass = highlighted;
        if (isCheck) cellClass += ' compare-check';
        if (isCross) cellClass += ' compare-cross';
        html += `<td class="${cellClass}">${val}</td>`;
      });
      html += `</tr>`;
    });

    // CTA row
    html += `<tr class="compare-cta-row"><td></td>`;
    data.plans.forEach((plan, i) => {
      const highlighted = i === recommendedIndex ? 'compare-col-highlight' : '';
      html += `<td class="${highlighted}"><a href="#contact" class="btn ${i === recommendedIndex ? 'btn-primary' : 'btn-secondary'} compare-get-btn">Get This Plan</a></td>`;
    });
    html += `</tr></tbody></table></div>`;

    wrap.innerHTML = html;

    // Animate in
    wrap.style.opacity = '0';
    wrap.style.transform = 'translateY(16px)';
    requestAnimationFrame(() => {
      wrap.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      wrap.style.opacity = '1';
      wrap.style.transform = 'translateY(0)';
    });
  }

  // Tab switching
  const compareTabs = document.querySelectorAll('.compare-tab');
  compareTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      compareTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderCompareTable(tab.getAttribute('data-type'));
    });
  });

  // Render default (life) on load
  renderCompareTable('life');

  // --- Mobile Navigation ---
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links a');

  // Dropdown toggle — click to open/close on ALL screen sizes
  const ddItem = document.querySelector('.nav-dropdown-item');
  const ddToggle = ddItem ? ddItem.querySelector('.nav-dropdown-toggle') : null;

  if (ddToggle) {
    ddToggle.addEventListener('click', (e) => {
      e.preventDefault();
      ddItem.classList.toggle('open');
    });
  }

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (ddItem && !ddItem.contains(e.target)) {
      ddItem.classList.remove('open');
    }
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Hamburger animation
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
    spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(6px, -6px)' : 'none';
  });

  // Close mobile menu when a link is clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });

  // --- Sticky Header scroll effect ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Scroll Active Navigation Link Highlight ---
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 100; // Offset for sticky header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // ─── Gallery — filter tabs + lightbox with prev/next ────────────────────

  const lightbox       = document.getElementById('lightbox');
  const lightboxImg    = lightbox.querySelector('.lightbox-img');
  const lightboxCat    = lightbox.querySelector('.lightbox-cat');
  const lightboxCap    = lightbox.querySelector('.lightbox-caption');
  const lightboxCtr    = lightbox.querySelector('.lightbox-counter');
  const lightboxClose  = lightbox.querySelector('.lightbox-close');
  const lightboxPrev   = lightbox.querySelector('.lightbox-prev');
  const lightboxNext   = lightbox.querySelector('.lightbox-next');
  const lightboxBd     = lightbox.querySelector('.lightbox-backdrop');

  let visibleItems = []; // currently visible (filtered) items
  let currentIdx   = 0;

  function openLightbox(items, idx) {
    visibleItems = items;
    currentIdx   = idx;
    showSlide(currentIdx);
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showSlide(idx) {
    const item = visibleItems[idx];
    const img  = item.querySelector('img');
    lightboxImg.src = img ? img.src : '';
    lightboxImg.alt = img ? img.alt : '';
    lightboxCat.textContent  = item.dataset.category || '';
    lightboxCap.textContent  = item.dataset.caption  || '';
    lightboxCtr.textContent  = `${idx + 1} / ${visibleItems.length}`;
  }

  function attachGalleryClicks() {
    const all = Array.from(document.querySelectorAll('.gallery-item:not(.gallery-hidden)'));
    all.forEach((item, i) => {
      // remove old listener by cloning (avoids duplicates on re-filter)
      const fresh = item.cloneNode(true);
      item.parentNode.replaceChild(fresh, item);
      fresh.addEventListener('click', () => openLightbox(
        Array.from(document.querySelectorAll('.gallery-item:not(.gallery-hidden)')),
        Array.from(document.querySelectorAll('.gallery-item:not(.gallery-hidden)')).indexOf(fresh)
      ));
    });
  }

  // Prev / Next
  lightboxPrev.addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + visibleItems.length) % visibleItems.length;
    showSlide(currentIdx);
  });
  lightboxNext.addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % visibleItems.length;
    showSlide(currentIdx);
  });

  // Close
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBd.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  { currentIdx = (currentIdx - 1 + visibleItems.length) % visibleItems.length; showSlide(currentIdx); }
    if (e.key === 'ArrowRight') { currentIdx = (currentIdx + 1) % visibleItems.length; showSlide(currentIdx); }
  });

  // Filter tabs
  const filterBtns = document.querySelectorAll('.gallery-filter');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.gallery-item').forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('gallery-hidden', !match);
      });
      attachGalleryClicks();
    });
  });

  // Initial attach
  attachGalleryClicks();

  // --- Customer Reviews Carousel ---
  const reviewsTrack = document.getElementById('reviewsTrack');
  const reviewsPrevBtn = document.getElementById('reviewsPrevBtn');
  const reviewsNextBtn = document.getElementById('reviewsNextBtn');

  if (reviewsTrack && reviewsPrevBtn && reviewsNextBtn) {
    const reviewsWrap = reviewsTrack.parentElement;
    const reviewCards = Array.from(reviewsTrack.querySelectorAll('.review-card'));
    const reviewsContainer = reviewsTrack.closest('.reviews-carousel-container');
    const dots = document.createElement('div');
    let reviewIndex = 0;
    let maxReviewIndex = 0;

    dots.className = 'reviews-carousel-dots';
    dots.setAttribute('aria-label', 'Choose a review');
    reviewsContainer.appendChild(dots);

    reviewCards.forEach((card, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'reviews-carousel-dot';
      dot.setAttribute('aria-label', `Show review ${index + 1}`);
      dot.addEventListener('click', () => {
        reviewIndex = Math.min(index, maxReviewIndex);
        updateReviewsCarousel();
      });
      dots.appendChild(dot);
    });

    function getReviewStep() {
      if (reviewCards.length < 2) return reviewCards[0]?.offsetWidth || 0;
      return reviewCards[1].offsetLeft - reviewCards[0].offsetLeft;
    }

    function updateReviewsCarousel() {
      const step = getReviewStep();
      const wrapStyles = window.getComputedStyle(reviewsWrap);
      const horizontalPadding =
        parseFloat(wrapStyles.paddingLeft) + parseFloat(wrapStyles.paddingRight);
      const availableWidth = reviewsWrap.clientWidth - horizontalPadding;
      const visibleCards = Math.max(1, Math.floor((availableWidth + 1) / step));

      maxReviewIndex = Math.max(0, reviewCards.length - visibleCards);
      reviewIndex = Math.min(reviewIndex, maxReviewIndex);
      reviewsTrack.style.transform = `translateX(-${reviewIndex * step}px)`;

      reviewsPrevBtn.disabled = reviewIndex === 0;
      reviewsNextBtn.disabled = reviewIndex === maxReviewIndex;

      dots.querySelectorAll('.reviews-carousel-dot').forEach((dot, index) => {
        const isActive = index === reviewIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
        dot.hidden = index > maxReviewIndex;
      });
    }

    reviewsPrevBtn.addEventListener('click', () => {
      reviewIndex = Math.max(0, reviewIndex - 1);
      updateReviewsCarousel();
    });

    reviewsNextBtn.addEventListener('click', () => {
      reviewIndex = Math.min(maxReviewIndex, reviewIndex + 1);
      updateReviewsCarousel();
    });

    reviewsContainer.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') reviewsPrevBtn.click();
      if (event.key === 'ArrowRight') reviewsNextBtn.click();
    });

    let reviewsResizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(reviewsResizeTimer);
      reviewsResizeTimer = window.setTimeout(updateReviewsCarousel, 120);
    });

    updateReviewsCarousel();
  }

  // --- Video Lightbox Modal ---
  const videoTriggers = document.querySelectorAll('.video-trigger');
  const videoLightbox = document.getElementById('videoLightbox');
  const lightboxVideoFrame = document.getElementById('lightboxVideoFrame');
  const closeVideoLightbox = document.getElementById('closeVideoLightbox');

  // Helper: extract YouTube video ID from any YouTube URL format
  function getYouTubeEmbedUrl(url) {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (match && match[1]) {
      return `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0`;
    }
    return null;
  }

  videoTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const videoUrl = trigger.getAttribute('data-video-url');
      const embedUrl = getYouTubeEmbedUrl(videoUrl);
      if (embedUrl) {
        lightboxVideoFrame.src = embedUrl;
        videoLightbox.classList.add('active');
      }
    });
  });

  const stopVideo = () => {
    lightboxVideoFrame.src = '';
    videoLightbox.classList.remove('active');
  };

  closeVideoLightbox.addEventListener('click', stopVideo);
  videoLightbox.addEventListener('click', (e) => {
    if (e.target === videoLightbox) {
      stopVideo();
    }
  });

  // --- Expert Callback Form Validation & Submission ---
  const form = document.getElementById('callbackForm');
  const successOverlay = document.getElementById('successOverlay');
  const closeSuccess = document.getElementById('closeSuccess');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const inputs = ['name', 'mobile', 'city', 'insuranceType'];
    
    inputs.forEach(id => {
      const input = document.getElementById(id);
      const group = input.parentElement;
      const val = input.value.trim();
      
      // Remove previous error states
      group.classList.remove('has-error');
      
      if (!val) {
        group.classList.add('has-error');
        isValid = false;
      } else if (id === 'mobile') {
        // Simple mobile check: digits only, between 8 and 15 digits
        const phoneRegex = /^[0-9]{8,15}$/;
        if (!phoneRegex.test(val)) {
          group.classList.add('has-error');
          // Update error msg specifically
          const errorMsg = group.querySelector('.error-msg');
          errorMsg.textContent = 'Please enter a valid mobile number (8-15 digits).';
          isValid = false;
        }
      }
    });

    if (isValid) {
      // Simulate backend lead submission
      console.log('Lead submitted successfully:', {
        name: document.getElementById('name').value,
        mobile: document.getElementById('mobile').value,
        city: document.getElementById('city').value,
        insuranceType: document.getElementById('insuranceType').value,
        note: document.getElementById('note').value
      });

      // Show success overlay screen inside form container
      successOverlay.classList.add('active');
    }
  });

  // Reset form and close success message
  closeSuccess.addEventListener('click', () => {
    form.reset();
    successOverlay.classList.remove('active');
  });
});
