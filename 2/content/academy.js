/* ==========================================================================
   DATA+ ACADEMY #2 · content
   This is the only file to edit for this edition. The renderer (academy.js)
   reads window.ACADEMY and hard-codes nothing about a session.
   Field reference: see the header of ../1/content/academy.js. New here:
     block.missed: true   "Missed Office Hours 01?" link to the recordings of the
                          latest earlier event (from ../assets/events.js)
   ========================================================================== */
(function () {
  var DOCS = "https://wiki.leitart.de/";
  var ACADEMY_PAGE = "https://www.leitart.de/en/data-plus-academy";
  var MAIL = { kind: "mail", label: "For more questions", url: "mailto:christof.schwarz@leitart.de", hint: "christof.schwarz@leitart.de" };
  var SEAT_3 = "https://2d9kdh.share-eu1.hsforms.com/2e5J1_VbORoOvg_Lxhv1nbg?session=Office%20Hours%2003%20%C2%B7%2020%20Jan%202027";
  var DEMO_HUB = "https://demo-leitart.de.qlikcloud.com/sense/app/33f1e11d-9202-42b8-9b13-da3cd2c39f4d/sheet/eYjMVK/state/analysis";

  window.ACADEMY = {
    name: "Data+ Academy",
    timeZone: "Europe/Berlin",
    embed: {
      origins: ["https://localhost:3000", "https://leitartgmbh.github.io"],
      cropTop: 48
    },

    sessions: [
      {
        /* as in the announcement email (2026-12-14) and on leitart.de/en/data-plus-academy */
        id: "2026-12",
        eyebrow: "Office Hours 02",
        title: "Building planning",
        titleAccent: "apps",
        lead: "Budgets, forecasts and resource plans: planning apps in Qlik need data entry that does more than store single values. This time we look under the hood at the piece that makes this possible, the Data+ Table.",
        /* after the session (2026-12-21: recording on YouTube, chapters per block in ../assets/events.js) */
        leadAfter: "On 16 December we looked under the hood of the Data+ Table and built a planning table with Claude Code, then showed what's new: Cloud Admin, the Visualize object and a first look at the Side Menu. Missed it? Watch the recording, chapter by chapter.",
        date: "2026-12-16",
        start: "2026-12-16T16:00:00+01:00",
        duration: 45,
        language: "English",
        recording: null,

        presenters: [
          { id: "christof-schwarz", role: "Moderator" },
          "ahmad-abou-ezzah",
          "thanh-son-phan"
        ],

        /* wrap-up view (last chip): "Save the date" for Session 03 (session entry below) and
           its "Save your seat" link (as on leitart.de, checked 2026-12-15), QR code next to the headline */
        engage: {
          title: "How to engage",
          links: [
            { kind: "link", label: "Save your seat", url: SEAT_3, hint: "Session 03 · 20 Jan 2027", primary: true, qr: true },
            { kind: "link", label: "Submit a question", url: ACADEMY_PAGE + "#community", hint: "or a topic for a future session" },
            { kind: "link", label: "More info", url: "https://www.dataplusextension.com", hint: "www.dataplusextension.com" },
            { kind: "link", label: "Data+ documentation", url: DOCS, hint: "wiki.leitart.de" },
            { kind: "link", label: "Leitart", url: "https://www.leitart.de", hint: "www.leitart.de" },
            { kind: "link", label: "Tutorials + Prod Videos", url: "https://www.youtube.com/@Leitart", hint: "youtube.com/@Leitart", icon: "play" },
            { kind: "link", label: "Play with Data+", url: DEMO_HUB, hint: "demo-leitart.de.qlikcloud.com", icon: "qlik" },
            MAIL
          ],
          teaser: {
            img: "media/advent-calendar.png", width: 294, height: 198,
            alt: "Advent calendar with 24 doors under a golden star, the last door slightly open",
            text: "The Data+ Qlik Advent Calendar is running on LinkedIn: a new door every day until Christmas."
          }
        },

        format: ["Every 3 weeks", "16:00 CET", "Rotating weekdays", "45 minutes", "Live on Microsoft Teams"],

        audience: {
          title: "For people who want to know why it works, not only that it works",
          groups: [
            { title: "Developers building planning apps", text: "You build budgets, forecasts or resource plans in Qlik and want data entry that does more than store single values." },
            { title: "Consultants at partners", text: "You implement Data+ for customers and need the details behind the Data+ Table to design their planning logic." },
            { title: "Anyone who asks why", text: "Things running smoothly isn't enough for you. You want to understand how they work under the hood.", highlight: true }
          ]
        },

        /* 3 + 16 + 10 + 6 + 5 + 5 = 45 min; order as in the announcement email */
        blocks: [
          {
            from: 0, minutes: 3, frame: true,
            title: "Welcome",
            text: "Introduction to today's topics, the people presenting them, and how to send in your questions.",
            presenters: true,
            missed: true,
            format: true,
            audience: true
          },
          {
            from: 3, minutes: 17,
            tag: { label: "Building planning apps", color: "c1" },
            title: "Data+ Table in depth: the engine of your planning app",
            chip: "Data+ Table",
            text: "We won't cover every setting, but you'll see enough to build the logic of a real planning app.",
            /* Claude supports all three steps, so the logo sits under the description, not on one step */
            logo: { src: "../assets/logos/claude-symbol.svg", alt: "", label: "Claude helps you in all three steps" },
            /* the three steps of the email; add a Qlik link per step (kind: "qlik", shot: …) once the demo app is known */
            figures: [
              {
                kind: "list", items: [],
                tag: { label: "Step 1", color: "c1" },
                title: "Make several columns work together",
                text: "Columns of one row that depend on each other, so one entry updates the rest."
              },
              {
                kind: "list", items: [],
                tag: { label: "Step 2", color: "c1" },
                title: "Build a sum of detail columns",
                text: "Several detail columns add up into one total column, and Rules put the logic in place."
              },
              {
                kind: "list", items: [],
                tag: { label: "Step 3", color: "c1" },
                title: "Distribute a total into detail columns",
                text: "Enter a total and spread it across the detail columns."
              }
            ]
          },
          {
            from: 20, minutes: 10,
            tag: { label: "Product news", color: "c2" },
            title: "What's new",
            text: "The Cloud Admin extension is now generally available, and a first look at what's next: the Side Menu extension.",
            figures: [
              {
                src: "media/screenshots/cloud-admin-console.webp", width: 1600, height: 905,
                alt: "Data+ Cloud Admin Console, User Space Rights view: a matrix of users and Qlik Cloud spaces showing each user's roles, assigned directly or via groups",
                tag: { label: "Now GA", color: "c1" },
                title: "Data+ Cloud Admin",
                text: "Generally available: manage your Qlik Cloud tenant straight from a sheet.",
                links: [
                  { kind: "link", label: "Open Admin Console", url: "https://demo-leitart.de.qlikcloud.com/sense/app/33d79353-0dce-4611-a35c-5ae9029bcff2/sheet/08a9cc97-6921-45d5-b3c3-90baebc963a3/state/analysis?dataplus-admin-page=me-and-my-tenant,my-tenant", hint: "demo tenant · presenter only", presenter: true }
                ]
              },
              {
                src: "media/screenshots/side-menu.webp", width: 1916, height: 915,
                alt: "Qlik sheet in edit mode with the Side Menu extension: a Collapse panel button above the filter panel on the left, and the Side Menu properties on the right with display, button texts, Reset sheet shift, slide animation and background color",
                tag: { label: "Coming soon", color: "gold" },
                title: "Side Menu extension",
                text: "A first look at what's next: collapse a side panel and the sheet slides over to use the space.",
                links: [
                  { kind: "link", label: "Open Side Menu demo", url: "http://localhost:4848/sense/app/Test.qvf/sheet/UPukmj/state/edit/language/en/options/developer", hint: "Qlik Sense Desktop · presenter only", presenter: true },
                  { kind: "link", label: "Sliding the sheet viewport", url: "https://claude.ai/artifact/EAutcbmn4Lqdid4wPkhNg3", hint: "claude.ai · presenter only", presenter: true }
                ]
              }
            ]
          },
          {
            from: 30, minutes: 6,
            tag: { label: "Surprise", color: "c3" },
            title: "What that object can do!",
            chip: "Surprise: Visualize",
            text: "Meet Visualize, a very generic object that can show real-time data. We'll show you what it can do.",
            presenters: ["thanh-son-phan"],
            figures: [
              {
                src: "media/screenshots/visualize-custom-objects.png", width: 1246, height: 725,
                alt: "Qlik sheet editor: 1 the Custom objects panel, 2 Visualize in the Leitart extension list, 3 the Custom Html tile in the Choose Extension Type dialog, next to CSS, IFrame, Lines, News Ticker and Tour Guide",
                title: "Where to find it",
                text: "In the sheet editor: (1) Custom objects, (2) drag Visualize onto the sheet, (3) choose a type such as Custom Html."
              }
            ]
          },
          {
            from: 36, minutes: 4,
            tag: { label: "New", color: "gold" },
            title: "New Demo Hub",
            text: "Our new Demo Hub is live, and we'll give you a tour.",
            links: [
              { kind: "link", label: "Open the Demo Hub", url: DEMO_HUB, hint: "demo-leitart.de.qlikcloud.com", icon: "qlik", primary: true }
            ]
          },
          {
            from: 40, minutes: 5, frame: true,
            title: "Q&A",
            text: "Your questions, answered live.",
            links: [
              { kind: "link", label: "Data+ documentation", url: DOCS, hint: "wiki.leitart.de" },
              { kind: "link", label: "More info", url: "https://www.dataplusextension.com", hint: "www.dataplusextension.com" },
              MAIL,
              { kind: "link", label: "Submitted questions", url: "https://app-eu1.hubspot.com/submissions/143213669/form/0e265cc9-218e-4f62-b199-b027fff63298/submissions", hint: "HubSpot · presenter only", presenter: true }
            ]
          }
        ]
      },

      {
        /* as announced on https://www.leitart.de/en/data-plus-academy (checked 2026-12-15) */
        id: "2027-01",
        eyebrow: "Session 03",
        title: "Mapping workflows in Qlik with",
        titleAccent: "Data+ Flow",
        date: "2027-01-20",
        start: "2027-01-20T16:00:00+01:00",
        duration: 45,
        url: "../3/", urlLabel: "Office Hours 03",
        text: "How do you bring workflows, tasks and approvals to where your data already lives: Qlik? We show how to map processes with Data+ Flow, and make it concrete with an example: scanning visitors and following them up as leads with the Lead App."
      }
    ],

    footer: {
      left: "Data+ · a Leitart solution · Berlin",
      links: [
        { label: "dataplusextension.com", url: "https://dataplusextension.com" },
        { label: "Documentation", url: DOCS }
      ]
    }
  };
})();
