// Lines marked HERS are Nene's, copied verbatim (spelling included).
// Everything else here is our draft for her to correct.

/** Personal messages under the contact names. */
export const statuses: Record<string, string> = {
	nene: '~*~ 30 e non sentirli ~*~',
	DJ_in_consolle: '♪ sto ascoltando: Fred again.. – Delilah',
	the_guest_list: 'ci sei o no?? (A)',
	'ClubTour_16.01': '16.01 segnatevelo!!!'
};

export const listening = '♪ Zero Assoluto – Svegliarsi la mattina';

/** HERS. Typed one after the other as soon as the nudge opens the chat. */
export const opening = [
	'Ciao splendore!!',
	'Ti ricordi che il 14 gennaio è il mio comple??!!',
	"Ecco allora ovviamente non potevo perdere l'occasione di festeggiare il passaggio ai miei 30 anni in grande stile, con il solo intento di obbligare le persone che amo a riunirsi nella stessa stanza ed esibire tutte le forze sociali a disposizione (e l’infinito amore nei miei confronti)!!",
	'Quindi ti aspetto SABATO 16 GENNAIO a Milano City x festeggiare all night long ;)',
	'Ci vediamo in Via Stendhal 35 dalle 21.30 till very very late, cena liquida senza limiti offerta da moi <3',
	'Per confermare clicca qui sotto RSVP e inserisci tutti i tuoi dati sensibili ed emotivi hihihi'
];

/** HERS. Sent once if after a minute the guest has neither written nor sent the RSVP. */
export const ghostingMessage =
	'Mi stai ghostando??? Ahh ma scusa ho mandato l’invito anche a te? Ma ki 6? Va beh dovresti cambiare nickname in malessere_007_smuack';

// HERS: the six automatic replies.
const readThePaint = 'Se non hai capito le info apri paint XD';
const present =
	'sappi che x regalo voglio solo ke tu esprima tutta la tua magika kreatività al my0 comple stupiscimi!11!';
const hashtag = '#presanenexseo';
const love = 'tv1kdb (solo se confermi che ci sei però)';
const photos = 'hai visto le mie f0t1ne in file? Hihihihiiii';
const sister = 'Vado che mia sorella rompe x il computer uffiiiii glielo devo lasciare ;(';

/**
 * The first rule whose pattern matches the guest's message wins: questions first,
 * then emoticons, then a plain hello.
 */
export const replyRules: { match: RegExp; reply: string }[] = [
	{ match: /auguri|buon compleanno/i, reply: 'graaazieee <3 ma me li fai di persona il 16!!' },
	{
		match: /\+1|plus ?one|\bporto\b|ragazz|fidanzat/i,
		reply: 'il +1 lo valuto io ;) scrivilo nel modulo'
	},
	{ match: /\bdove\b|indirizzo|\bvia\b/i, reply: 'via Stendhal 35, Milano!! non perderti' },
	{ match: /quando|che ora|orario/i, reply: 'sabato 16 gennaio, dalle 21:30 till late :D' },
	{ match: /regalo/i, reply: present },
	{ match: /\bfoto/i, reply: photos },
	{ match: /\binfo|invito|paint/i, reply: readThePaint },
	{
		match: /non (posso|vengo|riesco|ci sono)|^no\b/i,
		reply: 'COME NO. ti faccio un trillo finché non cambi idea'
	},
	{
		match: /vengo|ci sono|ci sar[oò]|^s[iì]\b|certo|ovvio/i,
		reply: 'SIIII!!! allora compila l’RSVP che sennò non vale :D'
	},
	{ match: /tvb|tvtb|<3|\(L\)|❤|😍/iu, reply: love },
	{ match: /;-?\)|😉/u, reply: hashtag },
	{ match: /:-?D|😄|😃|😁|😂/u, reply: present },
	{ match: /:-?\)|🙂|😊/u, reply: readThePaint },
	{ match: /\b(ciao+|ehi+|hey|we+)\b/i, reply: 'ciaooo!! allora vieni??' }
];

/** Used in turn when no rule matches. The first one is HERS. */
export const fallbackReplies = [
	sister,
	'ahahah ok ma vieni vero??',
	'scs ero afk. quindi confermi?',
	'asd. il bottone RSVP è lì che ti guarda',
	'tvb ma voglio una risposta (L)'
];

/** HERS. */
export const nudgeReply = photos;

/** Nene's message in the chat right after the RSVP. */
export const rsvpReaction = {
	yes: 'SIIIIII!!! sei in lista <3 conserva tutte le energie sociali, ci vediamo il 16!!',
	no: 'ah. ok. no no figurati, non ci sono rimasta malissimo :( ti ho solo tolto dai top friends di myspace'
};
