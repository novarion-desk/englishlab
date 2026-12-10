/* Writing Coach: Schreibaufträge pro Unit (New Inspiration 2 = Stufe 2, New Inspiration 3 = Stufe 3).
   Kurze englische Zusammenfassungen der Aufträge (nicht der Buchtext). Wer eine Unit wählt, sieht diese Aufträge zur Auswahl.
   Felder: p = Buchseite (0 = eigener Zusatzauftrag), s = Textsorte (id aus writing.js), d = Kurztitel deutsch, t = Kurztitel englisch, e = Auftrag englisch, k = Umfang ('s' Sätze / 'p' Absätze), n = Anzahl. */
(function (root) {
'use strict';
const T = (p, s, d, t, e, k, n) => ({ p: p, s: s, d: d, t: t, e: e, k: k, n: n });
const WTASKS = {
  2: {
    1: [
      T(11, 'aboutme', 'Routinen: wahr und falsch', 'Routines: true and false', 'Write sentences about your own routines and the routines of other people. Make 3 sentences true and 2 false.', 's', 5),
      T(13, 'person', 'Personen auf einem Foto', 'People in a photo', 'Describe the people in a photo, but do not say their names.', 's', 5),
      T(15, 'person', 'Berufe und was sie gerade tun', 'Jobs and what people are doing', 'Write what different people do for a job and what they are doing now.', 's', 5),
      T(17, 'aboutme', 'Persönliches Profil', 'Personal profile', 'Write a personal profile in three paragraphs.', 'p', 3)
    ],
    2: [
      T(23, 'place', 'Städte vergleichen (Broschüre)', 'Compare towns (brochure)', 'Compare two towns or cities. Write a paragraph for a tourist brochure.', 'p', 1),
      T(25, 'advice', 'Ratschläge für Besucher', 'Advice for visitors', 'Give advice to visitors to your country. Use should and shouldn\'t.', 's', 5),
      T(27, 'aboutme', 'Was ich mag und hasse', 'Likes and hates', 'Write about things you like and hate and things other people like and hate.', 's', 5),
      T(29, 'place', 'Ein Fest beschreiben', 'Describe a celebration', 'Describe a celebration, for example New Year\'s Eve.', 'p', 1)
    ],
    3: [
      T(37, 'diary', 'Tagebuch: Great Fire of London', 'Diary: Great Fire of London', 'Write a diary entry about the Great Fire of London.', 'p', 1),
      T(39, 'diary', 'Tagebuch: letztes Wochenende', 'Diary: last weekend', 'Write a diary entry about your last weekend.', 'p', 1),
      T(41, 'story', 'Glücklich davongekommen', 'A lucky escape', 'Write a paragraph about a lucky escape.', 'p', 1),
      T(43, 'bio', 'Biografie einer berühmten Person', 'Biography of a famous person', 'Write a biography of a famous person in four paragraphs.', 'p', 4)
    ],
    4: [
      T(49, 'email_inf', 'Antwort auf eine E-Mail', 'Reply to an email', 'Write a reply to a friend\'s email.', 'p', 2),
      T(51, 'plans', 'Zukunftsvorhersagen', 'Predictions', 'Write predictions about the future.', 's', 5),
      T(53, 'person', 'Figur aus Film oder Serie', 'Film or TV character', 'Describe a character from a film or a TV series.', 'p', 1),
      T(55, 'review', 'TV-Serie beschreiben', 'Describe a TV series', 'Describe a TV series.', 'p', 1)
    ],
    5: [
      T(63, 'postcard', 'Postkarte: Was läuft am Wochenende', 'Postcard: what is on this weekend', 'Write what is on in your region this weekend. Complete a postcard.', 's', 5),
      T(65, 'story', 'Dialog im Restaurant', 'Restaurant dialogue', 'Write a dialogue in a restaurant. Make your own menu.', 's', 6),
      T(67, 'process', 'Wegbeschreibung Schule–Zuhause', 'Directions school to home', 'Describe the way from your school to your home.', 's', 6),
      T(69, 'advice', 'Ratschläge für Backpacker', 'Advice for a backpacker', 'Write a dialogue or an email with advice for a backpacker.', 'p', 2)
    ],
    6: [
      T(75, 'aboutme', 'Erfahrungen (present perfect)', 'Experiences (present perfect)', 'Write sentences and then a paragraph about your experiences.', 'p', 1),
      T(81, 'place', 'Lieblingsort', 'Favourite place', 'Write a paragraph about your favourite place.', 'p', 1),
      T(0, 'email_inf', 'E-Mail aus den Ferien', 'Email from your holiday', 'You are on holiday. Write an email to a friend. Say what you have already done and what you haven\'t done yet.', 'p', 2),
      T(0, 'postcard', 'Postkarte von einer Sehenswürdigkeit', 'Postcard from a famous sight', 'Write a postcard from a famous place. Describe what you can see and what you have visited.', 's', 5)
    ],
    7: [
      T(89, 'advice', 'Regeln in deiner Stadt', 'Rules in your town', 'What things must and mustn\'t you do in your town? Write lists of places and rules, for example on a bus, at the cinema, in a park, at a restaurant.', 's', 6),
      T(91, 'aboutme', 'Was ich unter der Woche tun muss', 'What I have to do in the week', 'Write a paragraph about things you have to do during the week, but don\'t have to do at weekends. Extension: things you had to and didn\'t have to do last weekend.', 'p', 1),
      T(93, 'email_inf', 'Einladung: absagen, Gegenvorschlag', 'Invitation: refuse, new suggestion', 'A friend invites you to the cinema. You have seen the film and you are busy. Write a reply suggesting another film and another time.', 'p', 2),
      T(95, 'story', 'Eine Reise beschreiben', 'Describe a trip', 'Imagine you were on a trip (for example to the Arctic) or write about a different trip, real or imaginary. Say where you went, how long it was, how you got there, what you did and what was the best or worst thing.', 'p', 1)
    ],
    8: [
      T(103, 'aboutme', 'Eine andere Person', 'Another person', 'Write sentences about another person.', 's', 5),
      T(105, 'person', 'Drei Stars beschreiben', 'Describe three stars', 'Describe three film or TV stars without saying their names.', 's', 6),
      T(107, 'process', 'Ablauf beschreiben', 'Describe a process', 'Describe a process, for example how a computer animation is made.', 'p', 1),
      T(0, 'opinion', 'Handy und Computer', 'Phones and computers', 'Write about how you use your phone or computer. What do you like and what don\'t you like about it?', 'p', 1)
    ]
  },
  3: {
    1: [
      T(11, 'aboutme', 'Profil einer interviewten Person', 'Profile of an interviewee', 'Write a profile of a person you interviewed.', 'p', 2),
      T(13, 'diary', 'Ferien-Blog', 'Holiday blog', 'Write a diary or blog entry about a holiday with a friend.', 'p', 1),
      T(15, 'news', 'Kurzer Zeitungsartikel', 'Short newspaper article', 'Write a short newspaper article about an accident, for example a surfing accident.', 'p', 1),
      T(17, 'story', 'Ein wichtiges Ereignis', 'An important event', 'Write about an important event in your life.', 'p', 2)
    ],
    2: [
      T(23, 'review', 'Kurze Filmkritik', 'Short film review', 'Write a short film review.', 'p', 1),
      T(25, 'report', 'Umfrage vergleichen', 'Compare survey answers', 'Compare the answers of a survey.', 's', 5),
      T(27, 'place', 'Lieblingsbild beschreiben', 'Favourite picture', 'Describe your favourite picture.', 'p', 1),
      T(0, 'aboutme', 'Hobbys und Ziele', 'Hobbies and aims', 'Write about a hobby. Say what you enjoy doing, what you have learnt to do and what you would like to try.', 'p', 1)
    ],
    3: [
      T(35, 'report', 'Definitionen', 'Definitions', 'Write definitions of five things.', 's', 5),
      T(37, 'advice', 'Zehn Gesetze', 'Ten laws', 'Write ten laws. Use must and have to.', 's', 10),
      T(39, 'advice', 'Notiz mit Problem, Antwort mit Rat', 'Problem note and advice reply', 'Write a note about a problem and a reply with advice.', 'p', 2),
      T(41, 'opinion', 'Energie sparen', 'Saving energy', 'Write a paragraph about how to save energy.', 'p', 1)
    ],
    4: [
      T(47, 'story', 'Ich konnte hören und sehen', 'I could hear / see', 'Write five sentences with I could hear / I could see.', 's', 5),
      T(49, 'plans', 'Nächste Woche', 'Plans for next week', 'Write a paragraph about your plans for next week.', 'p', 1),
      T(51, 'person', 'Zwei Personen vergleichen', 'Compare two people', 'Compare two people. Use if-sentences.', 's', 6),
      T(53, 'story', 'Schluss einer Geschichte', 'End of a story', 'Write the end of a story.', 'p', 1)
    ],
    5: [
      T(61, 'aboutme', 'Wunschliste und Erlebtes', 'Wish list and experiences', 'Write a wish list and a paragraph about what you have tried.', 'p', 1),
      T(65, 'aboutme', 'Absatz über dich', 'A paragraph about you', 'Write a paragraph about yourself. Use the present perfect.', 'p', 1),
      T(67, 'diary', 'Blog: Backpacking-Reise', 'Backpacking blog', 'Write a blog about a backpacking trip.', 'p', 2),
      T(0, 'email_inf', 'Erlebnisse erzählen', 'Tell a friend your news', 'Write an email to a friend. Tell your news with the present perfect and give details with the past simple.', 'p', 2)
    ],
    6: [
      T(73, 'story', 'after + past perfect', 'after + past perfect', 'Write sentences with after and the past perfect.', 's', 5),
      T(75, 'report', 'Damals und heute', 'Then and now', 'Write how life or students have changed.', 'p', 1),
      T(77, 'opinion', 'Beste und schlechteste Erfindung', 'Best and worst invention', 'Write a paragraph about the best invention and a paragraph about the worst invention.', 'p', 2),
      T(79, 'process', 'Wie wird Papier gemacht', 'How paper is made', 'Describe how paper is made.', 'p', 1)
    ],
    7: [
      T(89, 'news', 'Gute Nachrichten wiedergeben', 'Report good news', 'Report good news. Use reported speech.', 's', 5),
      T(93, 'news', 'Eigene News-Story: Rettung', 'News story: a rescue', 'Write your own news story about a rescue.', 'p', 2),
      T(0, 'report', 'Interview wiedergeben', 'Report an interview', 'Ask someone five questions about animals or the internet. Report the questions and answers in reported speech.', 's', 6),
      T(0, 'opinion', 'Haustiere: dafür oder dagegen', 'Pets: for or against', 'Should every family have a pet? Give your opinion with reasons.', 'p', 2)
    ],
    8: [
      T(99, 'opinion', 'Hypothetische Situationen', 'Imaginary situations', 'Write two paragraphs about imaginary situations.', 'p', 2),
      T(101, 'advice', 'Ratschläge für einen Freund (Camping)', 'Advice for a friend (camping)', 'Give advice to a British friend who goes camping.', 'p', 1),
      T(103, 'person', 'Dinge beschreiben ohne Namen', 'Describe things without names', 'Describe things without saying their names. Use relative clauses.', 's', 5),
      T(105, 'place', 'Ein Land beschreiben', 'Describe a country', 'Write a description of a country.', 'p', 2)
    ]
  }
};
/* Erwarteter Umfang als Text (de / en) und als Zusatz für den Coach. */
function umfang(t, de) {
  if (!t) return '';
  const n = t.n;
  if (t.k === 's') return de ? 'ca. ' + n + ' Sätze' : 'about ' + n + ' sentences';
  return de ? (n === 1 ? '1 Absatz, ca. 50–80 Wörter' : n + ' kurze Absätze') : (n === 1 ? '1 paragraph, about 50–80 words' : n + ' short paragraphs');
}
root.WTASKS = { data: WTASKS, list: (jahr, unit) => ((WTASKS[jahr] || {})[unit] || []), umfang: umfang };
})(typeof window !== 'undefined' ? window : globalThis);
