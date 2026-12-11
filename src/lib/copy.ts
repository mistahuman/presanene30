// Everything in this file is a DRAFT written for Nene to correct in her own voice.
// Texts that came from her original page live in the components.

/** Personal messages under the contact names. */
export const statuses: Record<string, string> = {
	nene: '~*~ 30 e non sentirli ~*~',
	DJ_in_consolle: '♪ sto ascoltando: Fred again.. – Delilah',
	the_guest_list: 'ci sei o no?? (A)',
	'ClubTour_16.01': '16.01 segnatevelo!!!'
};

export const listening = '♪ Zero Assoluto – Svegliarsi la mattina';

/** The first rule whose pattern matches the guest's message wins. */
export const replyRules: { match: RegExp; reply: string }[] = [
	{ match: /auguri|buon compleanno/i, reply: 'graaazieee <3 ma me li fai di persona il 16!!' },
	{ match: /\+1|plus|porto|ragazz|fidanzat/i, reply: 'il +1 lo valuto io ;) scrivilo nel modulo' },
	{ match: /dove|indirizzo|via/i, reply: 'via Stendhal 35, Milano!! non perderti' },
	{ match: /quando|che ora|orario/i, reply: 'sabato 16 gennaio, dalle 21:30 till late :D' },
	{ match: /regalo/i, reply: 'il regalo sei tu (ma anche un regalo va bene) :P' },
	{
		match: /non (posso|vengo|riesco|ci sono)|^no\b/i,
		reply: 'COME NO. ti faccio un trillo finché non cambi idea'
	},
	{
		match: /vengo|ci sono|^s[iì]\b|certo|ovvio/i,
		reply: 'SIIII!!! allora compila l’RSVP che sennò non vale :D'
	},
	{ match: /ciao|ehi|hey|we+\b/i, reply: 'ciaooo!! allora vieni??' }
];

/** Used in turn when no rule matches. */
export const fallbackReplies = [
	'ahahah ok ma vieni vero??',
	'scs ero afk. quindi confermi?',
	'asd. il bottone RSVP è lì che ti guarda',
	'tvb ma voglio una risposta (L)'
];

export const nudgeReply = 'ehiii ho capito!! :P';
