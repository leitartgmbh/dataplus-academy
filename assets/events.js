/* ==========================================================================
   DATA+ ACADEMY · list of events (shared)
   One entry per event folder (1/, 2/, …). Feeds the dropdown behind the title
   in the header. Add an entry whenever a new folder is created, even if the
   event is not fully planned yet (status: "coming soon", or "planned" while
   the date is not announced).

   Before an event:
     start   date-time with offset (16:00 CET = +01:00, CEST = +02:00); gives the clock
             time in "Also coming up" on the wrap-up view of earlier events
     seat    registration link ("Save your seat"), once the HubSpot form for this session
             exists (one form per session, see leitart.de/en/data-plus-academy). The
             "Coming soon" pages 4/ … 8/ then show it with a QR code.

   After an event:
     recordingsUrl  public entry point to the videos: an OneDrive folder share link
                    ("Anyone with the link"), or the full video on YouTube. Plain OneDrive
                    paths of the single files do not work for the public (403 unless the
                    folder link was opened first).
     recordings     one entry per video (or chapter), shown on the event's own page (play
                    button per agenda block) and on the next event's page ("Missed it?")
       block   agenda block number on the event page (1 = first block, as the chip keys)
       title   what the video shows
       file    file name in the folder (shown, so people know which one to click)
       url     optional own link for this video (e.g. a file share link); default: recordingsUrl
       at      chapter start ("03:48") when url opens one long video at that point
               (YouTube chapter, url with &t=<seconds>s); recordingsUrl is then the full video
   ========================================================================== */
window.ACADEMY_EVENTS = [
  {
    folder: "1", label: "Office Hours 01", title: "What's cooking in Data+", date: "2026-11-24", status: "recordings",
    // OneDrive videos_dataplus_academy/Office Hours 01, shared with "Anyone with the link" (2026-11-26)
    recordingsUrl: "https://leitart-my.sharepoint.com/:f:/g/personal/christof_schwarz_leitart_de/IgDYhISVmOQZT7SwWM_jbOFsAWBNqpYsGhHC7fY6bzaQBs0?e=FVA8tH",
    recordings: [
      { block: 1, title: "Intro", file: "01-Intro.mp4" },
      { block: 2, title: "New in the kitchen: Hello Data+", file: "02-New In The Kitchen-Hello Data+.mp4" },
      { block: 2, title: "New in the kitchen: Cloud Admin Console", file: "03-New In The Kitchen-Cloud Admin.mp4" },
      { block: 3, title: "Financial Planning with MCP", file: "04-Planning with MCP.mov" },
      { block: 4, title: "Data+ Flow", file: "05-Data+ Flow.mp4" }
    ]
  },
  {
    folder: "2", label: "Office Hours 02", title: "Building planning apps", date: "2026-12-16", status: "recordings",
    // one YouTube video with chapters (2026-12-21); each entry opens it at its chapter.
    // Both question chapters sit in the Q&A block, "Next session and demo tenant" in New Demo Hub.
    recordingsUrl: "https://www.youtube.com/watch?v=9dMCYuqhtI8",
    recordings: [
      { block: 1, title: "Welcome and agenda", at: "00:00", url: "https://www.youtube.com/watch?v=9dMCYuqhtI8" },
      { block: 2, title: "Planning table with Data+ Table and Claude Code", at: "02:33", url: "https://www.youtube.com/watch?v=9dMCYuqhtI8&t=153s" },
      { block: 6, title: "Questions: new rows, on-prem, loading data", at: "16:27", url: "https://www.youtube.com/watch?v=9dMCYuqhtI8&t=987s" },
      { block: 3, title: "What's new: Cloud Admin extension", at: "22:00", url: "https://www.youtube.com/watch?v=9dMCYuqhtI8&t=1320s" },
      { block: 4, title: "Surprise: Visualise with live data", at: "31:07", url: "https://www.youtube.com/watch?v=9dMCYuqhtI8&t=1867s" },
      { block: 6, title: "Questions and API limits", at: "40:05", url: "https://www.youtube.com/watch?v=9dMCYuqhtI8&t=2405s" },
      { block: 3, title: "First look: Side Menu extension", at: "40:37", url: "https://www.youtube.com/watch?v=9dMCYuqhtI8&t=2437s" },
      { block: 5, title: "Next session and demo tenant", at: "43:30", url: "https://www.youtube.com/watch?v=9dMCYuqhtI8&t=2610s" }
    ]
  },
  { folder: "3", label: "Office Hours 03", title: "Mapping workflows in Qlik with Data+ Flow", date: "2027-01-20", start: "2027-01-20T16:00:00+01:00", status: "coming soon",
    seat: "https://2d9kdh.share-eu1.hsforms.com/2e5J1_VbORoOvg_Lxhv1nbg?session=Office%20Hours%2003%20%C2%B7%2020%20Jan%202027" },
  // planned 2026-12-18, confirmed as the preliminary schedule 2026-12-21: about every 3 weeks,
  // 16:00, no public holidays (4 weeks over Easter); topics open. Add seat once the form exists.
  { folder: "4", label: "Office Hours 04", title: "Topic to be announced", date: "2027-02-15", start: "2027-02-15T16:00:00+01:00", status: "planned" },
  { folder: "5", label: "Office Hours 05", title: "Topic to be announced", date: "2027-03-09", start: "2027-03-09T16:00:00+01:00", status: "planned" },
  { folder: "6", label: "Office Hours 06", title: "Topic to be announced", date: "2027-04-07", start: "2027-04-07T16:00:00+02:00", status: "planned" },
  { folder: "7", label: "Office Hours 07", title: "Topic to be announced", date: "2027-04-29", start: "2027-04-29T16:00:00+02:00", status: "planned" },
  { folder: "8", label: "Office Hours 08", title: "Topic to be announced", date: "2027-05-20", start: "2027-05-20T16:00:00+02:00", status: "planned" }
];
