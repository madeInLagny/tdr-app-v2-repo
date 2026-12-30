/* Create config file online at https://playground.cookieconsent.orestbida.com/ */
// Enable dark mode
document.documentElement.classList.add("cc--darkmode");

CookieConsent.run({
  onConsent: function () {
    window.dispatchEvent(new Event("tdr:analytics-consent-change"));
  },
  onChange: function () {
    window.dispatchEvent(new Event("tdr:analytics-consent-change"));
  },
  guiOptions: {
    autoShow: false,
    consentModal: {
      layout: "box inline",
      position: "middle center",
      equalWeightButtons: false,
      flipButtons: false,
    },
    preferencesModal: {
      layout: "box",
      position: "right",
      equalWeightButtons: false,
      flipButtons: false,
    },
  },
  categories: {
    necessary: {
      readOnly: true,
    },
    analytics: {},
  },
  language: {
    default: "en",
    autoDetect: "document",
    translations: {
      en: {
        consentModal: {
          title: "Cookies on TradeDutyRefund.com",
          description:
            "We use some essential cookies to make this website work. We’d like to set additional cookies to understand how you use TradeDutyRefund.com, remember your settings and improve our services.",
          acceptAllBtn: "Continue and accept",
          acceptNecessaryBtn: "",
          showPreferencesBtn: "Manage preferences",
          footer: "",
        },
        preferencesModal: {
          title: "Consent Preferences Center",
          acceptAllBtn: "Accept all",
          acceptNecessaryBtn: "Reject all",
          savePreferencesBtn: "Save preferences",
          closeIconLabel: "Close modal",
          serviceCounterLabel: "Service|Services",
          sections: [
            {
              title: "Cookie Usage",
              description:
                "Cookies are files saved on your phone, tablet or computer when you visit a website. We use cookies to collect and store information about how you use this website, such as the pages you visit.",
            },
            {
              title:
                'Strictly Necessary Cookies <span class="pm__badge">Always Enabled</span>',
              description:
                "These essential cookies do things like remember your progress through a form (for example a licence application). They will always be on.",
              linkedCategory: "necessary",
            },
            {
              title: "Analytics Cookies",
              description:
                "We use Google Analytics cookies to measure how you use this website. These cookies collect information about: how you got to these sites, the pages you visit and how long you spend on each page, what you click on while you're visiting these sites.",
              linkedCategory: "analytics",
            },
            {
              title: "More information",
              description:
                'For any query in relation to our policy on cookies and your choices, please <a class="cc__link" href="mailto:contact@tradedutyrefund.com">contact us</a>.',
            },
          ],
        },
      },
      fr: {
        consentModal: {
          title:
            "Ce site utilise des cookies et vous donne le contrôle sur ce que vous souhaitez activer.",
          description:
            "Avant de continuer à naviguer sur notre site, nous devons vous demander votre avis sur l'utilisation des cookies sur notre site ... <br>C'est d'accord pour vous ?",
          acceptAllBtn: "D'accord. Je continue",
          acceptNecessaryBtn: "",
          showPreferencesBtn: "Gérer les préférences",
          footer: "",
        },
        preferencesModal: {
          title: "Préférences de cookies",
          acceptAllBtn: "Accepter tout",
          acceptNecessaryBtn: "Tout rejeter",
          savePreferencesBtn: "Sauver les préférences",
          closeIconLabel: "Fermer",
          serviceCounterLabel: "Services",
          sections: [
            {
              title: "Utilisation de Cookies",
              description:
                "Lorsque vous naviguez sur le site tradedutyrefund.com des cookies sont déposés sur votre appareil. Certains sont indispensables au fonctionnement de notre site, d'autres nécessitent votre consentement.",
            },
            {
              title:
                'Cookies Strictement Nécessaires <span class="pm__badge">Toujours Activé</span>',
              description: "Indispensable au bon fonctionnement de notre site.",
              linkedCategory: "necessary",
            },
            {
              title: "Cookies de mesure d'audience",
              description:
                "Ils permettent d'analyser la fréquentation et la performance de notre site afin d'optimiser son ergonomie, ses contenus et nos services.",
              linkedCategory: "analytics",
            },
            {
              title: "Plus d'informations",
              description:
                "Pour plus d'info <a class='cc__link' href='mailto:contact@tradedutyrefund.com'>contactez-nous</a>.",
            },
          ],
        },
      },
      it: {
        consentModal: {
          title: "Cookies su TradeDutyRefund.com",
          description:
            "Utilizziamo alcuni cookie essenziali per far funzionare questo sito web. Vorremmo impostare cookie aggiuntivi per capire come utilizzi TradeDutyRefund.com, ricordare le tue impostazioni e migliorare i nostri servizi.",
          acceptAllBtn: "Accetta tutto",
          acceptNecessaryBtn: "",
          showPreferencesBtn: "Gestisci preferenze",
          footer: "",
        },
        preferencesModal: {
          title: "Centro preferenze per il consenso",
          acceptAllBtn: "Accetta tutto",
          acceptNecessaryBtn: "Rifiuta tutto",
          savePreferencesBtn: "Salva le preferenze",
          closeIconLabel: "Chiudi la finestra",
          serviceCounterLabel: "Servizi",
          sections: [
            {
              title: "Utilizzo dei Cookie",
              description:
                "I cookie sono file salvati sul tuo telefono, tablet o computer quando visiti un sito web. Utilizziamo i cookie per raccogliere e memorizzare informazioni su come utilizzi questo sito web, come le pagine visitate.",
            },
            {
              title:
                'Cookie Strettamente Necessari <span class="pm__badge">Sempre Attivati</span>',
              description:
                "Questi cookie essenziali fanno cose come ricordare i tuoi progressi attraverso un modulo (ad esempio una domanda di licenza). Saranno sempre attivi.",
              linkedCategory: "necessary",
            },
            {
              title: "Cookie Analitici",
              description:
                "Utilizziamo i cookie di Google Analytics per misurare il modo in cui utilizzi questo sito web. Questi cookie raccolgono informazioni su: come sei arrivato a questi siti, le pagine che visiti e quanto tempo trascorri su ogni pagina, su cosa fai clic mentre visiti questi siti.",
              linkedCategory: "analytics",
            },
            {
              title: "Ulteriori informazioni",
              description:
                'Per qualsiasi domanda in relazione alla nostra politica sui cookie e le vostre scelte, si prega di <a class="cc_link" href="mailto:contact@tradedutyrefund.com">contact us</a>.',
            },
          ],
        },
      },
      de: {
        consentModal: {
          title: "Cookies auf TradeDutyRefund.com",
          description:
            "Wir verwenden notwendige Cookies, damit diese Website funktioniert. Mit Ihrer Zustimmung verwenden wir weitere Cookies, um die Nutzung zu verstehen und unsere Dienste zu verbessern.",
          acceptAllBtn: "Alle akzeptieren",
          acceptNecessaryBtn: "",
          showPreferencesBtn: "Einstellungen verwalten",
          footer: "",
        },
        preferencesModal: {
          title: "Cookie-Einstellungen",
          acceptAllBtn: "Alle akzeptieren",
          acceptNecessaryBtn: "Alle ablehnen",
          savePreferencesBtn: "Einstellungen speichern",
          closeIconLabel: "Fenster schließen",
          serviceCounterLabel: "Dienste",
          sections: [
            {
              title: "Verwendung von Cookies",
              description:
                "Cookies sind Dateien, die beim Besuch einer Website auf Ihrem Gerät gespeichert werden. Wir verwenden sie, um die Nutzung dieser Website zu verstehen.",
            },
            {
              title:
                'Unbedingt erforderliche Cookies <span class="pm__badge">Immer aktiv</span>',
              description:
                "Diese Cookies sind für die grundlegenden Funktionen der Website erforderlich und immer aktiv.",
              linkedCategory: "necessary",
            },
            {
              title: "Analyse-Cookies",
              description:
                "Google-Analytics-Cookies helfen uns zu verstehen, wie Sie diese Website nutzen. Dazu gehören besuchte Seiten und Interaktionen.",
              linkedCategory: "analytics",
            },
            {
              title: "Weitere Informationen",
              description:
                'Bei Fragen zu unserer Cookie-Richtlinie oder Ihren Einstellungen <a class="cc__link" href="mailto:contact@tradedutyrefund.com">kontaktieren Sie uns</a>.',
            },
          ],
        },
      },
      es: {
        consentModal: {
          title: "Cookies en TradeDutyRefund.com",
          description:
            "Utilizamos cookies necesarias para que este sitio web funcione. Con su consentimiento, utilizaremos otras cookies para comprender su uso y mejorar nuestros servicios.",
          acceptAllBtn: "Aceptar todas",
          acceptNecessaryBtn: "",
          showPreferencesBtn: "Gestionar preferencias",
          footer: "",
        },
        preferencesModal: {
          title: "Preferencias de cookies",
          acceptAllBtn: "Aceptar todas",
          acceptNecessaryBtn: "Rechazar todas",
          savePreferencesBtn: "Guardar preferencias",
          closeIconLabel: "Cerrar ventana",
          serviceCounterLabel: "Servicios",
          sections: [
            {
              title: "Uso de cookies",
              description:
                "Las cookies son archivos que se guardan en su dispositivo cuando visita un sitio web. Las utilizamos para comprender cómo se usa este sitio.",
            },
            {
              title:
                'Cookies estrictamente necesarias <span class="pm__badge">Siempre activas</span>',
              description:
                "Estas cookies son necesarias para las funciones básicas del sitio web y siempre están activas.",
              linkedCategory: "necessary",
            },
            {
              title: "Cookies de análisis",
              description:
                "Las cookies de Google Analytics nos ayudan a comprender cómo utiliza este sitio web, incluidas las páginas visitadas y las interacciones.",
              linkedCategory: "analytics",
            },
            {
              title: "Más información",
              description:
                'Si tiene preguntas sobre nuestra política de cookies o sus preferencias, <a class="cc__link" href="mailto:contact@tradedutyrefund.com">póngase en contacto con nosotros</a>.',
            },
          ],
        },
      },
      pl: {
        consentModal: {
          title: "Pliki cookie w TradeDutyRefund.com",
          description:
            "Używamy niezbędnych plików cookie, aby ta witryna działała. Za Twoją zgodą możemy używać dodatkowych plików cookie, aby analizować korzystanie z witryny i ulepszać nasze usługi.",
          acceptAllBtn: "Akceptuj wszystkie",
          acceptNecessaryBtn: "",
          showPreferencesBtn: "Zarządzaj ustawieniami",
          footer: "",
        },
        preferencesModal: {
          title: "Ustawienia plików cookie",
          acceptAllBtn: "Akceptuj wszystkie",
          acceptNecessaryBtn: "Odrzuć wszystkie",
          savePreferencesBtn: "Zapisz ustawienia",
          closeIconLabel: "Zamknij okno",
          serviceCounterLabel: "Usługi",
          sections: [
            {
              title: "Korzystanie z plików cookie",
              description:
                "Pliki cookie są zapisywane na urządzeniu podczas odwiedzania witryny. Używamy ich, aby analizować sposób korzystania z tej witryny.",
            },
            {
              title:
                'Niezbędne pliki cookie <span class="pm__badge">Zawsze aktywne</span>',
              description:
                "Te pliki cookie są wymagane do podstawowego działania witryny i są zawsze aktywne.",
              linkedCategory: "necessary",
            },
            {
              title: "Analityczne pliki cookie",
              description:
                "Pliki cookie Google Analytics pomagają nam zrozumieć, jak korzystasz z witryny, w tym które strony odwiedzasz i z czym wchodzisz w interakcję.",
              linkedCategory: "analytics",
            },
            {
              title: "Więcej informacji",
              description:
                'W razie pytań dotyczących zasad stosowania plików cookie lub ustawień <a class="cc__link" href="mailto:contact@tradedutyrefund.com">skontaktuj się z nami</a>.',
            },
          ],
        },
      },
    },
  },
  disablePageInteraction: true,
});

// setTimeout removed because panel appeared twice
//setTimeout(CookieConsent.show, 3000);
