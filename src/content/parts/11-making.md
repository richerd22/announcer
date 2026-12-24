## Two thousand scraps of a sentence

**The short version:** Most recorded announcements were never spoken as whole sentences. Somebody read out thousands of fragments and a computer lines them up, which is why the voice sometimes lurches in the middle. Newer systems generate the speech instead. Neither helps much if the station echoes, and engineers have a number for how badly it does.

### How are automated train announcements made?

They are assembled from short recordings, played one after another. The best public look inside came in 2022, when ScotRail released a file more than two hours long holding its station announcements, after a freedom of information request.[^syn-express] A programmer named Matt Eason split it into 2,440 clips and asked the internet to transcribe them. It took less than two hours.[^syn-lr]

A sentence such as an apology for a diversion is made of about four clips: the apology, the train, the verb and the place.[^syn-lr] Among the other pieces:[^syn-lr]

| What was recorded | How many |
|---|---|
| Length of delay | One to five minutes singly, then every five up to 55, plus strays for 7 and 12 |
| Platforms | 1 to 8, A to D, and zero |
| Carriages | One to 12 |
| Reasons | Fog, staff shortages, vandalism, cattle on the railway, a coach becoming uncoupled |

There is also a clip asking passengers to ignore the following announcements.[^syn-lr] The station recordings are credited to Alison McKay.[^syn-datasette] In November 2023 ScotRail put out its on-train set too,[^syn-railscot] 3,373 files in all,[^syn-scotrail] voiced by Fletcher Mathers.[^syn-national] What replaced her is [a longer argument](/rights/).

### Why do automated announcements sound unnatural?

Because the tune of a sentence depends on what comes next, and the person recording a fragment can't know. The usual repair is to record things more than once. ScotRail's set has phrases such as "engineering work" in two versions, one rising and one falling, so that the same words can sit in the middle of a sentence or finish it. Numbers that start with "oh" get a third, flat version.[^syn-lr]

Even the smallest word needs care. "Platform 5 for the" was recorded with *the* as "thuh," and "platform 1 for the" exists with "thee."[^syn-gist]

The same trouble follows the software that works with smaller pieces. Apple's engineers explain that each speech sound is colored by its neighbors and by the rhythm of the phrase, so fragments taken from different sentences often don't fit together.[^syn-apple] The program looks for the pieces that come closest to what the sentence needs and also join well. A Stanford lecture calls these tests the target cost and the join cost.[^syn-stanford] When nothing in the library scores well on both, you hear the seam.

### How long does it take to record a computer voice?

About a month of short days, in the best-documented case. Voices tire, so the work is rationed. These figures come from different kinds of job, and they aren't strictly comparable:

| Voice | Recording |
|---|---|
| Susan Bennett, later used for Siri, 2005 | Four hours a day, five days a week, for a month[^syn-techradar] |
| Karen Jacobsen, later used for Siri | Almost 50 hours[^syn-techradar] |
| A typical Siri voice, per Apple in 2017 | 10 to 20 hours of speech[^syn-apple] |
| Bev Standing, 2018 | About 10,000 sentences[^syn-inverse] |
| Vannessa Sloan, ScotRail, 2025 | 18 studio sessions[^syn-sloan] |

Apple's scripts ran from audiobooks and driving directions to jokes.[^syn-apple] The people [behind the assistants](/assistant/) mostly remember the nonsense.

### What was the first machine to talk?

The first to do it electronically was the Voder, built at Bell Labs by Homer Dudley and shown at the New York World's Fair in 1939.[^syn-smithsonian] It had no recordings in it. An operator played it from a keyboard, something like an organ, shaping raw sound into words.[^syn-atlas]

It was hard to play. A Stanford text puts the training at about a year before the machine could be relied on to make sense.[^syn-voder] Helen Harper, the best-known operator, taught the others and could make it speak French or imitate a cow.[^syn-atlas][^syn-smithsonian] After a second fair in San Francisco later in 1939 it disappeared from view.[^syn-atlas]

A computer at Bell Labs sang "Daisy Bell" in 1961. The details depend on who you read. One account credits John Kelly and Louis Gerstman with an IBM 704,[^syn-wikitts] and another credits Max Mathews and Gerstman with an IBM 7094.[^syn-scaruffi]

### How does text-to-speech work?

Older systems cut up a real person's recordings and rearranged them. Newer ones learn from the recordings and then generate sound of their own. There have been roughly three stages:

- **Small pieces.** The library is made of diphones, each running from the middle of one sound to the middle of the next, and sentences are stitched from those.[^syn-soniox]
- **Many pieces.** From about 1996, unit selection kept many hours of one actor, in tens of thousands of fragments, and picked the best fit for each sentence.[^syn-soniox]
- **No pieces.** In 2016 a system called WaveNet began generating the sound wave directly. By 2023 software could copy a voice from a few seconds of audio.[^syn-soniox]

The older method has a hard limit. Joining clips never creates any new audio, as a University of California, San Diego lecture points out.[^syn-styler] An operator with a new station has to bring the actor back, or do without. ScotRail gave that sort of flexibility as a reason for going synthetic: it can change an announcement at short notice.[^syn-sloan]

### Why can't I understand station announcements?

Mostly because of echo and noise, which no announcer can fix. A London Underground engineer, John Edwards, noted in a conference paper that a cheap radio at home delivers clear speech from miles away, while the passenger on the platform often can't make out the announcement overhead.[^syn-edwards]

Engineers score a room with the speech transmission index, which runs from 0 to 1. A 2017 American study of airport loudspeakers gives this scale:[^syn-nap]

| Score | Verdict |
|---|---|
| 0.66 to 0.75 | High intelligibility |
| 0.58 to 0.61 | High-quality public address |
| 0.46 to 0.53 | Acceptable for voice announcements |
| 0.42 to 0.45 | Difficult |
| Below 0.42 | Not suitable |

Rules that came into British use in 2011 set a minimum of 0.45 for larger rail station installations. A loudspeaker manufacturer's manager was unimpressed by anything from 0.45 to 0.5.[^syn-install]

The airport study found trouble once echoes last longer than a second. Daytime noise costs about 0.2 on the scale. The scores also assume a fluent listener with good hearing. Where such a person manages at 0.50, the group of non-native listeners needing most help would require 0.86, and somebody with a 30-decibel hearing loss about 0.71. Only about a quarter of the [airport](/airport/) spaces tested reached even 0.60.[^syn-nap]

### Do buses and trains have to announce stops?

In the United States, yes. Under federal disability rules, fixed-route services must announce at least the transfer points, major intersections and main destinations, with enough in between to keep blind passengers oriented. A person or a recording will do, and any stop must be called on request by a passenger with a disability.[^syn-fta]

Vehicles longer than 22 feet on such routes need a public address system, for the driver or for recorded or digitized human speech.[^syn-cornell] The official commentary foresaw the flaw. A loudspeaker does little good if the driver never uses it.[^syn-corada]

Drivers do forget, and one guide to the rules found it common for them to call out a stop only when they could spot a passenger who seemed to need it.[^syn-wyo] Automation doesn't settle everything. Inspectors in 2007 found that the automated system at the Capital District Transportation Authority in New York State was missing some transfer points.[^syn-cdta]
