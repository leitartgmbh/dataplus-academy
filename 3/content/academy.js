/* ==========================================================================
   DATA+ ACADEMY #3 · content
   This is the only file to edit for this edition. The renderer (academy.js)
   reads window.ACADEMY and hard-codes nothing about a session.
   Field reference: see the header of ../1/content/academy.js and ../2/content/academy.js. New here:
     block.poll: "<poll id>"   live poll (single question or a series, e.g. "location", "feedback";
                          question bank in ../assets/poll.js). With ?presenter=1
                          the block shows ../poll/live/ (QR code + live results; keys entered there
                          beforehand, stored in this browser). Visitors see a short note.
     session.pollDock: "<poll id>"   presenter mode: a small QR card for that poll on the overview and on
                          every block before the first contribution, so people answer while the session opens.

   DRAFT (branched from ../2/ on 2026-12-22): title, date and lead are as announced on
   leitart.de/en/data-plus-academy; the agenda blocks, their order and times are placeholders.
   ========================================================================== */
(function () {
  var DOCS = "https://wiki.leitart.de/";
  var ACADEMY_PAGE = "https://www.leitart.de/en/data-plus-academy";
  var MAIL = { kind: "mail", label: "For more questions", url: "mailto:christof.schwarz@leitart.de", hint: "christof.schwarz@leitart.de" };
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
        /* as announced on https://www.leitart.de/en/data-plus-academy (checked 2026-12-22) */
        id: "2027-01",
        eyebrow: "Office Hours 03",
        title: "Mapping workflows in Qlik with",
        titleAccent: "Data+ Flow",
        lead: "How do you bring workflows, tasks and approvals to where your data already lives: Qlik? We show how to map processes with Data+ Flow, and make it concrete with an example: scanning visitors and following them up as leads with the Lead App.",
        date: "2027-01-20",
        start: "2027-01-20T16:00:00+01:00",
        duration: 45,
        language: "English",
        recording: null,

        presenters: [
          { id: "christof-schwarz", role: "Moderator" },
          "ahmad-abou-ezzah"
        ],

        /* wrap-up view: no "Save the date" session yet (Office Hours 04 has no topic and no seat link);
           the next dates come from ../assets/events.js ("Next dates") */
        engage: {
          title: "How to engage",
          links: [
            { kind: "link", label: "Submit a question", url: ACADEMY_PAGE + "#community", hint: "or a topic for a future session", primary: true },
            { kind: "link", label: "More info", url: "https://www.dataplusextension.com", hint: "www.dataplusextension.com" },
            { kind: "link", label: "Data+ documentation", url: DOCS, hint: "wiki.leitart.de" },
            { kind: "link", label: "Leitart", url: "https://www.leitart.de", hint: "www.leitart.de" },
            { kind: "link", label: "Tutorials + Prod Videos", url: "https://www.youtube.com/@Leitart", hint: "youtube.com/@Leitart", icon: "play" },
            { kind: "link", label: "Play with Data+", url: DEMO_HUB, hint: "demo-leitart.de.qlikcloud.com", icon: "qlik" },
            MAIL
          ]
        },

        format: ["Every 3 weeks", "16:00 CET", "Rotating weekdays", "45 minutes", "Live on Microsoft Teams"],

        audience: {
          title: "For people who want to know why it works, not only that it works",
          groups: [
            { title: "Developers building with Data+", text: "You build Qlik apps and want processes, tasks and approvals to happen right next to the data." },
            { title: "Consultants at partners", text: "You implement Data+ for customers and need to map their workflows in Qlik." },
            { title: "Anyone who asks why", text: "Things running smoothly isn't enough for you. You want to understand how they work under the hood.", highlight: true }
          ]
        },

        /* DRAFT: 5 + 2 + 15 + 10 + 7 + 4 + 2 = 45 min; blocks and times are placeholders */
        pollDock: "intro",
        wrapUpPoll: "feedback",   // QR code + incoming answers on the wrap-up view (presenter mode)   // QR card on the overview and the opening blocks (presenter mode), see ../academy.js
        blocks: [
          {
            from: 0, minutes: 5, frame: true,
            title: "Welcome",
            text: "Introduction to today's topics, the people presenting them, and how to send in your questions.",
            presenters: true,
            missed: true,
            format: true,
            audience: true
          },
          {
            from: 5, minutes: 2, frame: true,
            tag: { label: "Live poll", color: "gold" },
            title: "Who's joining today?",
            chip: "Live poll",
            text: "Scan the QR code with your phone: are you a Data+ customer, a partner or just curious, and where are you joining from? The answers appear live, stored in a Data+ table.",
            poll: "intro"
          },
          {
            from: 7, minutes: 15,
            tag: { label: "Data+ Flow", color: "c1" },
            title: "Mapping workflows in Qlik with Data+ Flow",
            chip: "Data+ Flow",
            text: "How to bring workflows, tasks and approvals to where your data already lives: Qlik."
          },
          {
            from: 22, minutes: 10,
            tag: { label: "Example", color: "c3" },
            title: "From visitor scan to lead: the Lead App",
            chip: "Lead App",
            text: "Scanning visitors and following them up as leads, step by step in Qlik."
          },
          {
            from: 32, minutes: 7,
            tag: { label: "Product news", color: "c2" },
            title: "What's new",
            text: "News from the Data+ kitchen."
          },
          {
            from: 39, minutes: 4, frame: true,
            title: "Q&A",
            text: "Your questions, answered live.",
            links: [
              { kind: "link", label: "Data+ documentation", url: DOCS, hint: "wiki.leitart.de" },
              { kind: "link", label: "More info", url: "https://www.dataplusextension.com", hint: "www.dataplusextension.com" },
              MAIL,
              { kind: "link", label: "Submitted questions", url: "https://app-eu1.hubspot.com/submissions/143213669/form/0e265cc9-218e-4f62-b199-b027fff63298/submissions", hint: "HubSpot · presenter only", presenter: true }
            ]
          },
          {
            from: 43, minutes: 2, frame: true,
            tag: { label: "Live poll", color: "gold" },
            title: "Your feedback",
            chip: "Feedback",
            text: "Three quick questions on your phone, about 30 seconds: how useful was today, and what should we cover next?",
            poll: "feedback"
          }
        ]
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
