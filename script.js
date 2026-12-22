/* ===== Content data: edit banks, steps, and FAQs here ===== */
const LOANS = {
  personal: {
    title: 'Personal Loan',
    howTitle: 'How to apply for a personal loan: ',

    steps: [
      'Choose your loan type.',
      'Select a bank or lending company.',
      'Check the requirements.',
      'Prepare your documents.',
      'Send an inquiry to Abagtha Marketing Services.',
      'Coordinate with the loan officer.',
      'Wait for the loan evaluation.'
    ],

    banks: [
      {
        name: '88 Asia Finance Corporation',
        logo: 'image/banks/88asia.png',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'CTBC Bank',
        logo: 'image/banks/ctbc.jpeg',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'Eastwest Bank',
        logo: 'image/banks/eastwest.webp',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'Equicom Savings Bank',
        logo: 'image/banks/equicom.webp',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'Maybank',
        logo: 'image/banks/maybank.png',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'PG Finance',
        logo: 'image/banks/pg_finance.jpeg',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'Security Bank',
        logo: 'image/banks/security.jpeg',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'South Asialink Finance Corporation',
        logo: 'image/banks/south_asialink.png',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'Tanay Rural Bank',
        logo: 'image/banks/trb.jpeg',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'Trans-Phil Credit Corporation',
        logo: 'image/banks/transphil.png',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'Unistar Credit and Finance Corporation',
        logo: 'image/banks/unistar.png',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'Uno Digital Bank',
        logo: 'image/banks/uno.jpeg',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      },
      {
        name: 'Welcome Bank, Inc.',
        logo: 'image/banks/welcome.png',
        req: [
          {
            category: 'For Credit Card Holders (Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures'
            ]
          },
          {
            category: 'For Credit Card Holders (Self-Employed)',
            items: [
              '1 Valid ID with 3 Specimen Signatures',
              'Latest DTI'
            ]
          },
          {
            category: 'For Noncarded (Employed)',
            items: [
              'Company ID (Front and Back)',
              '1 Valid ID (Front and Back) with 3 Specimen Signatures',
              'Certificate of Employment',
              'Latest 3 Months Payslip',
              'ITR 2316 (if available)',
              'Latest Proof of Billing'
            ]
          }
        ]
      }
    ]
  },

  business: {
    title: 'Business Loan',
    howTitle: 'How to apply for a business loan:',

    steps: [
      'Determine your financing needs.',
      'Choose a loan type.',
      'Select a bank or lending company.',
      'Check the requirements.',
      'Prepare your documents.',
      'Send an inquiry to Abagtha Marketing Services.',
      'Coordinate with the loan officer.',
      'Wait for the loan evaluation.'
    ],

    collateral: {
      with: {
        title: 'With Collateral',
        banks: [
          {
            name: '88 Asia Finance Corporation',
            logo: 'image/banks/88asia.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'PG Finance',
            logo: 'image/banks/pg_finance.jpeg',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'South Asialink Finance Corporation',
            logo: 'image/banks/south_asialink.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'Tanay Rural Bank',
            logo: 'image/banks/trb.jpeg',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'Trans-Phil Credit Corporation',
            logo: 'image/banks/transphil.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'Unistar Credit and Finance Corporation',
            logo: 'image/banks/unistar.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          }
        ]
      },
      without: {
        title: 'Without Collateral',
        banks: [
          {
            name: 'Ascend Phils Finance',
            logo: 'image/banks/ascend.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'Discovery Capital Finance Corp.',
            logo: 'image/banks/discovery.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'EIFL Lending Corporation',
            logo: 'image/banks/eifl.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'Esquire Financing Inc.',
            logo: 'image/banks/esquire.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'First Circle',
            logo: 'image/banks/first_circle.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'Jia Financing, Inc.',
            logo: 'image/banks/jia.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'JK Capital Finance, Inc.',
            logo: 'image/banks/jk.png',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          },
          {
            name: 'Makati Finance Corporation',
            logo: 'image/banks/makati.jpeg',
            req: [
              {
                category: 'For Credit Card Holders (Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures'
                ]
              },
              {
                category: 'For Credit Card Holders (Self-Employed)',
                items: [
                  '1 Valid ID with 3 Specimen Signatures',
                  'Latest DTI'
                ]
              },
              {
                category: 'For Noncarded (Employed)',
                items: [
                  'Company ID (Front and Back)',
                  '1 Valid ID (Front and Back) with 3 Specimen Signatures',
                  'Certificate of Employment',
                  'Latest 3 Months Payslip',
                  'ITR 2316 (if available)',
                  'Latest Proof of Billing'
                ]
              }
            ]
          }
        ]
      }
    }
  }
};
const FAQS = [
  ['What does Abagtha Marketing Services do?','We structure, package, and process loan applications for personal and business borrowers, then submit them to partner banks and lending companies.'],
  ['How do I start an application?','Choose Personal Loan or Business Loan under Our Services, pick a bank or lending company to see its requirements, then contact us with your documents.'],
  ['How long does approval take?','Processing time depends on the bank or lending company and how complete your documents are. We will give you an estimate once you choose a bank or lending company.']
];

/* ===== Helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== Mobile menu ===== */
const burger = $('.burger'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });

/* ===== Active nav link while scrolling ===== */
const links = $$('.menu a[href^="#"]:not(.btn)');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
['home','about','services','visit','contact','faqs'].forEach(id => io.observe($('#' + id)));

/* ===== Services: overview -> loan detail -> banks ===== */
let current = null, chosen = '';
const views = { overview: $('#view-overview'), detail: $('#view-detail'), banks: $('#view-banks') };
function show(name, scroll = true) {
  Object.entries(views).forEach(([k, el]) => el.hidden = k !== name);
  if (scroll) $('#services').scrollIntoView();
  const focusEl = $('h3', views[name]) || views[name].querySelector('button');
  if (name !== 'overview' && focusEl) { focusEl.setAttribute('tabindex', '-1'); focusEl.focus({ preventScroll: true }); }
}
function openLoan(type) {
  current = type; const d = LOANS[type];
  $('#detail-title').textContent = d.title;
  $('#howto-title').textContent = d.howTitle;
  $('#howto-steps').innerHTML = d.steps.map(s => '<li>' + esc(s) + '</li>').join('');
  show('detail');
}
let group = 'with';
const bankList = () => LOANS[current].collateral ? LOANS[current].collateral[group].banks : LOANS[current].banks;
function renderBanks() {
  const c = LOANS[current].collateral;
  $('#collateral').hidden = !c;
  $('#collateral').innerHTML = c ? Object.entries(c).map(([k, v]) => '<button class="btn ghost" data-group="' + k + '" aria-pressed="' + (k === group) + '">' + esc(v.title) + '</button>').join('') : '';
  $('#banks-lead').textContent = 'Select from the available banks and lending companies to view the requirements for a ' + LOANS[current].title.toLowerCase() + ' application.';
  $('#bank-grid').innerHTML = bankList().map((b, i) =>
    '<button class="bank" aria-pressed="false" data-i="' + i + '">' + (b.logo ? '<img src="' + esc(b.logo) + '" alt="">' : '') + '<span>' + esc(b.name) + '</span></button>').join('');
  $$('#bank-grid img').forEach(i => i.onerror = () => i.remove());
  $('#req').hidden = true;
}
function openBanks() { group = 'with'; renderBanks(); show('banks'); }
$('#collateral').addEventListener('click', e => {
  const t = e.target.closest('[data-group]'); if (!t) return;
  group = t.dataset.group; renderBanks();
  $('#collateral [data-group="' + group + '"]').focus();
});
$$('[data-loan]').forEach(b => b.addEventListener('click', () => openLoan(b.dataset.loan)));
$('#open-banks').addEventListener('click', openBanks);
$$('[data-back]').forEach(b => b.addEventListener('click', () => show(b.dataset.back)));
$('#bank-grid').addEventListener('click', e => {
  const btn = e.target.closest('.bank'); if (!btn) return;
  const b = bankList()[btn.dataset.i];
  $('#req-title').textContent = b.name + ' requirements';
  $('#req-list').innerHTML = b.req.map(g => '<h4>' + esc(g.category) + '</h4><ul>' + g.items.map(r => '<li>' + esc(r) + '</li>').join('') + '</ul>').join('');
  $$('.bank').forEach(x => x.setAttribute('aria-pressed', x === btn));
  chosen = b.name + ' ' + LOANS[current].title.toLowerCase() + (LOANS[current].collateral ? ' (' + LOANS[current].collateral[group].title.toLowerCase() + ')' : '');
  $('#req').hidden = false;
  $('#req').scrollIntoView({ block: 'center' });
});

$('#req .btn').addEventListener('click', () => { $('#subject').value = 'Inquiry: ' + chosen; });

/* ===== FAQ accordion ===== */
$('#faq').innerHTML = FAQS.map((f, i) =>
  '<div class="faq-item"><h3><button class="faq-q" id="q' + i + '" aria-expanded="false" aria-controls="a' + i + '">' + esc(f[0]) + '</button></h3>' +
  '<div class="faq-a" id="a' + i + '" role="region" aria-labelledby="q' + i + '"><div><p>' + esc(f[1]) + '</p></div></div></div>').join('');
$('#faq').addEventListener('click', e => {
  const q = e.target.closest('.faq-q'); if (!q) return;
  const open = q.getAttribute('aria-expanded') === 'true';
  q.setAttribute('aria-expanded', !open);
  $('#' + q.getAttribute('aria-controls')).classList.toggle('open', !open);
});

/* ===== Contact form: POST to Google Apps Script ===== */
const form = $('#contact-form'), statusEl = $('#form-status'), sendBtn = $('#send');
let sending = false;
function say(msg, ok) { statusEl.hidden = false; statusEl.textContent = msg; statusEl.className = 'status ' + (ok ? 'ok' : 'err'); }
function setSending(on) {
  sending = on;
  sendBtn.disabled = on;
  sendBtn.textContent = on ? 'Sending...' : 'Send Message';
  form.setAttribute('aria-busy', on);
}
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (sending) return;
  const body = new URLSearchParams(new FormData(form));
  setSending(true);
  statusEl.hidden = true;
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(form.action, { method: 'POST', body, signal: ctrl.signal });
    const data = await res.json().catch(() => ({}));
    if (res.ok && (data.success === true || data.status === 'success')) {
      say('Thank you! Your message was received. We will get back to you soon.', true);
      form.reset();
    } else if (res.status === 429) {
      say('Too many attempts. Please wait a minute, then try again.', false);
    } else {
      say(data.message || 'Your message could not be sent. Please try again or email abagtha.inquiry@outlook.com.', false);
    }
  } catch (err) {
    say(err.name === 'AbortError'
      ? 'The server took too long to reply, so we cannot confirm your message was sent. Please try again or email abagtha.inquiry@outlook.com.'
      : 'Network error. Check your connection and try again.', false);
  } finally {
    clearTimeout(timer);
    setSending(false);
  }
});

$('#year').textContent = new Date().getFullYear();
