// Text for the "Our Mission & Free Bible" page and the banners that link to it.
// Kept in a plain file (no "use client") so server and client components can both use it.

export type BibleLocale = "en" | "es" | "el" | "sq";

export const bibleHref = (locale: BibleLocale) =>
  locale === "en" ? "/free-bible" : `/${locale}/free-bible`;

export const bibleCopy = {
  en: {
    band: {
      title: "A free Bible for anyone who asks",
      text: "Our mission as believers of Jesus Christ",
      button: "Request a Free Bible",
    },
    meta: {
      title: "Our Mission & Free Bible",
      description:
        "FAHOPROSO is led by believers of Jesus Christ. Read our mission and request a free Bible. No cost and no obligation.",
    },
    eyebrow: "Our Mission",
    h1a: "Serving People With",
    h1b: "Faith, Honesty and Love",
    lead:
      "FAHOPROSO is led by believers of Jesus Christ. Our faith is why we run our business the way we do: honestly, respectfully, patiently, and with real care for every family we meet.",
    p1:
      "We believe every person is loved by God and deeply valuable. Whether we are helping someone through a hard season or a happy one, we want them to feel heard, treated fairly and treated with dignity.",
    p2:
      "We also believe the Bible is the greatest gift we can share. That is why we offer a free Bible to anyone who would like one. You do not have to sell or buy anything. It is simply our gift to you.",
    verse:
      "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
    verseRef: "John 3:16 (KJV)",
    stepsTitle: "How it works",
    steps: [
      ["Request it", "Fill out the short form below. It takes about a minute."],
      ["We prepare it", "We get your Bible ready for you."],
      ["Receive it", "We send your free Bible to the address you give us."],
    ],
    formTitle: "Request Your Free Bible",
    formIntro:
      "It is our free gift to you. No cost, no obligation and no pressure. Just tell us where to send it.",
    f: {
      firstName: "First name",
      lastName: "Last name",
      email: "Email (optional)",
      phone: "Phone (optional)",
      street: "Street address",
      apt: "Apartment or unit (optional)",
      city: "City",
      state: "State",
      zip: "ZIP code",
      language: "Preferred language",
      message: "Anything you would like to tell us? (optional)",
      consent:
        "I understand this is a free gift with no obligation. FAHOPROSO may use my details to send my Bible and to contact me about it.",
      submit: "Request My Free Bible",
      sending: "Sending...",
      required: "Please fill in the required fields and tick the box.",
      privacy: "We use your details only for this request.",
      privacyLink: "Privacy Policy",
    },
    languages: ["English", "Español", "Ελληνικά", "Shqip"],
    thanksTitle: "Thank you!",
    thanksText:
      "Your request was received. We will send your free Bible to you. God bless you.",
    error: "Sorry, your request did not send. Please try again or call us:",
  },
  es: {
    band: {
      title: "Una Biblia gratis para quien la pida",
      text: "Nuestra misión como creyentes en Jesucristo",
      button: "Solicite una Biblia gratis",
    },
    meta: {
      title: "Nuestra Misión y Biblia Gratis",
      description:
        "FAHOPROSO está dirigida por creyentes en Jesucristo. Conozca nuestra misión y solicite una Biblia gratis. Sin costo y sin compromiso.",
    },
    eyebrow: "Nuestra Misión",
    h1a: "Servir a las Personas con",
    h1b: "Fe, Honestidad y Amor",
    lead:
      "FAHOPROSO está dirigida por creyentes en Jesucristo. Nuestra fe es la razón por la que trabajamos como lo hacemos: con honestidad, respeto, paciencia y verdadero cuidado por cada familia que conocemos.",
    p1:
      "Creemos que Dios ama a cada persona y que cada una tiene un gran valor. Ya sea que ayudemos a alguien en una época difícil o feliz, queremos que se sienta escuchado y tratado con justicia y dignidad.",
    p2:
      "También creemos que la Biblia es el mejor regalo que podemos compartir. Por eso ofrecemos una Biblia gratis a quien la desee. No tiene que vender ni comprar nada. Es simplemente nuestro regalo para usted.",
    verse:
      "Porque de tal manera amó Dios al mundo, que ha dado á su Hijo unigénito, para que todo aquel que en él creyere, no se pierda, mas tenga vida eterna.",
    verseRef: "Juan 3:16 (Reina-Valera 1909)",
    stepsTitle: "Cómo funciona",
    steps: [
      ["Solicítela", "Llene el breve formulario de abajo. Toma un minuto."],
      ["La preparamos", "Dejamos su Biblia lista para usted."],
      ["Recíbala", "Le enviamos su Biblia gratis a la dirección que nos dé."],
    ],
    formTitle: "Solicite su Biblia Gratis",
    formIntro:
      "Es nuestro regalo para usted. Sin costo, sin compromiso y sin presión. Solo díganos adónde enviarla.",
    f: {
      firstName: "Nombre",
      lastName: "Apellido",
      email: "Correo electrónico (opcional)",
      phone: "Teléfono (opcional)",
      street: "Dirección",
      apt: "Apartamento o unidad (opcional)",
      city: "Ciudad",
      state: "Estado",
      zip: "Código postal",
      language: "Idioma preferido",
      message: "¿Algo que quiera decirnos? (opcional)",
      consent:
        "Entiendo que es un regalo gratuito y sin compromiso. FAHOPROSO puede usar mis datos para enviarme la Biblia y contactarme al respecto.",
      submit: "Solicitar mi Biblia gratis",
      sending: "Enviando...",
      required: "Complete los campos obligatorios y marque la casilla.",
      privacy: "Usamos sus datos solo para esta solicitud.",
      privacyLink: "Política de Privacidad",
    },
    languages: ["English", "Español", "Ελληνικά", "Shqip"],
    thanksTitle: "¡Gracias!",
    thanksText:
      "Recibimos su solicitud. Le enviaremos su Biblia gratis. Dios le bendiga.",
    error: "Lo sentimos, no se envió su solicitud. Inténtelo de nuevo o llámenos:",
  },
  el: {
    band: {
      title: "Μια δωρεάν Αγία Γραφή για όποιον τη ζητήσει",
      text: "Η αποστολή μας ως πιστοί του Ιησού Χριστού",
      button: "Ζητήστε δωρεάν Αγία Γραφή",
    },
    meta: {
      title: "Η Αποστολή μας και Δωρεάν Αγία Γραφή",
      description:
        "Η FAHOPROSO διοικείται από πιστούς του Ιησού Χριστού. Διαβάστε την αποστολή μας και ζητήστε μια δωρεάν Αγία Γραφή. Χωρίς κόστος και χωρίς δέσμευση.",
    },
    eyebrow: "Η Αποστολή μας",
    h1a: "Υπηρετούμε τους Ανθρώπους με",
    h1b: "Πίστη, Ειλικρίνεια και Αγάπη",
    lead:
      "Η FAHOPROSO διοικείται από πιστούς του Ιησού Χριστού. Η πίστη μας είναι ο λόγος που δουλεύουμε όπως δουλεύουμε: με ειλικρίνεια, σεβασμό, υπομονή και πραγματική φροντίδα για κάθε οικογένεια που γνωρίζουμε.",
    p1:
      "Πιστεύουμε ότι κάθε άνθρωπος αγαπιέται από τον Θεό και έχει μεγάλη αξία. Είτε βοηθάμε κάποιον σε μια δύσκολη περίοδο είτε σε μια χαρούμενη, θέλουμε να νιώθει ότι τον ακούμε, ότι τον αντιμετωπίζουμε δίκαια και με αξιοπρέπεια.",
    p2:
      "Πιστεύουμε επίσης ότι η Αγία Γραφή είναι το μεγαλύτερο δώρο που μπορούμε να μοιραστούμε. Γι' αυτό προσφέρουμε μια δωρεάν Αγία Γραφή σε όποιον τη θέλει. Δεν χρειάζεται να πουλήσετε ή να αγοράσετε τίποτα. Είναι απλώς το δώρο μας σε εσάς.",
    verse:
      "Οὕτω γὰρ ἠγάπησεν ὁ Θεὸς τὸν κόσμον, ὥστε τὸν Υἱὸν αὐτοῦ τὸν μονογενῆ ἔδωκεν, ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται, ἀλλ᾽ ἔχῃ ζωὴν αἰώνιον.",
    verseRef: "Κατά Ιωάννην 3:16",
    stepsTitle: "Πώς λειτουργεί",
    steps: [
      ["Ζητήστε την", "Συμπληρώστε την σύντομη φόρμα παρακάτω. Παίρνει ένα λεπτό."],
      ["Την ετοιμάζουμε", "Ετοιμάζουμε την Αγία Γραφή σας."],
      ["Λάβετε την", "Σας στέλνουμε τη δωρεάν Αγία Γραφή στη διεύθυνση που θα μας δώσετε."],
    ],
    formTitle: "Ζητήστε τη Δωρεάν Αγία Γραφή σας",
    formIntro:
      "Είναι το δώρο μας σε εσάς. Χωρίς κόστος, χωρίς δέσμευση και χωρίς πίεση. Απλώς πείτε μας πού να την στείλουμε.",
    f: {
      firstName: "Όνομα",
      lastName: "Επώνυμο",
      email: "Email (προαιρετικό)",
      phone: "Τηλέφωνο (προαιρετικό)",
      street: "Διεύθυνση",
      apt: "Διαμέρισμα ή μονάδα (προαιρετικό)",
      city: "Πόλη",
      state: "Πολιτεία",
      zip: "Ταχυδρομικός κώδικας",
      language: "Προτιμώμενη γλώσσα",
      message: "Κάτι που θέλετε να μας πείτε; (προαιρετικό)",
      consent:
        "Καταλαβαίνω ότι είναι δωρεάν δώρο χωρίς δέσμευση. Η FAHOPROSO μπορεί να χρησιμοποιήσει τα στοιχεία μου για να μου στείλει την Αγία Γραφή και να επικοινωνήσει μαζί μου σχετικά.",
      submit: "Ζητήστε τη δωρεάν Αγία Γραφή",
      sending: "Αποστολή...",
      required: "Συμπληρώστε τα υποχρεωτικά πεδία και επιλέξτε το πλαίσιο.",
      privacy: "Χρησιμοποιούμε τα στοιχεία σας μόνο για αυτό το αίτημα.",
      privacyLink: "Πολιτική Απορρήτου",
    },
    languages: ["English", "Español", "Ελληνικά", "Shqip"],
    thanksTitle: "Ευχαριστούμε!",
    thanksText:
      "Λάβαμε το αίτημά σας. Θα σας στείλουμε τη δωρεάν Αγία Γραφή. Ο Θεός να σας ευλογεί.",
    error: "Λυπούμαστε, το αίτημα δεν στάλθηκε. Δοκιμάστε ξανά ή καλέστε μας:",
  },
  sq: {
    band: {
      title: "Një Bibël falas për këdo që e kërkon",
      text: "Misioni ynë si besimtarë të Jezu Krishtit",
      button: "Kërkoni një Bibël falas",
    },
    meta: {
      title: "Misioni Ynë dhe Bibël Falas",
      description:
        "FAHOPROSO drejtohet nga besimtarë të Jezu Krishtit. Lexoni misionin tonë dhe kërkoni një Bibël falas. Pa kosto dhe pa detyrim.",
    },
    eyebrow: "Misioni Ynë",
    h1a: "I Shërbejmë Njerëzve me",
    h1b: "Besim, Ndershmëri dhe Dashuri",
    lead:
      "FAHOPROSO drejtohet nga besimtarë të Jezu Krishtit. Besimi ynë është arsyeja pse punojmë ashtu siç punojmë: me ndershmëri, respekt, durim dhe kujdes të vërtetë për çdo familje që takojmë.",
    p1:
      "Besojmë se çdo person dashurohet nga Perëndia dhe ka vlerë të madhe. Qoftë kur ndihmojmë dikë në një periudhë të vështirë apo të gëzueshme, duam që ai të ndihet i dëgjuar, i trajtuar drejt dhe me dinjitet.",
    p2:
      "Besojmë gjithashtu se Bibla është dhurata më e madhe që mund të ndajmë. Prandaj ofrojmë një Bibël falas për këdo që e dëshiron. Nuk keni nevojë të shisni ose të blini asgjë. Është thjesht dhurata jonë për ju.",
    verse:
      "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
    verseRef: "John 3:16 (KJV)",
    stepsTitle: "Si funksionon",
    steps: [
      ["Kërkojeni", "Plotësoni formularin e shkurtër më poshtë. Merr një minutë."],
      ["E përgatisim", "E përgatisim Biblën tuaj."],
      ["Merrni", "Ju dërgojmë Biblën falas në adresën që na jepni."],
    ],
    formTitle: "Kërkoni Biblën tuaj Falas",
    formIntro:
      "Është dhurata jonë për ju. Pa kosto, pa detyrim dhe pa presion. Na tregoni thjesht ku t'jua dërgojmë.",
    f: {
      firstName: "Emri",
      lastName: "Mbiemri",
      email: "Email (opsional)",
      phone: "Telefoni (opsional)",
      street: "Adresa",
      apt: "Apartamenti ose njësia (opsional)",
      city: "Qyteti",
      state: "Shteti",
      zip: "Kodi postar",
      language: "Gjuha e preferuar",
      message: "Diçka që dëshironi të na thoni? (opsionale)",
      consent:
        "E kuptoj se është një dhuratë falas pa detyrim. FAHOPROSO mund t'i përdorë të dhënat e mia për të më dërguar Biblën dhe për të më kontaktuar lidhur me të.",
      submit: "Kërkoni Biblën time falas",
      sending: "Duke dërguar...",
      required: "Plotësoni fushat e detyrueshme dhe shënoni kutinë.",
      privacy: "I përdorim të dhënat tuaja vetëm për këtë kërkesë.",
      privacyLink: "Politika e Privatësisë",
    },
    languages: ["English", "Español", "Ελληνικά", "Shqip"],
    thanksTitle: "Faleminderit!",
    thanksText:
      "E morëm kërkesën tuaj. Do t'ju dërgojmë Biblën falas. Perëndia ju bekoftë.",
    error: "Na vjen keq, kërkesa nuk u dërgua. Provoni përsëri ose na telefononi:",
  },
} as const;
