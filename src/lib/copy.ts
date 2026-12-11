// Chat messages and replies are Nene's own, copied verbatim (spelling included).
// Statuses and `listening` are still our drafts.

/** Personal messages under the contact names. */
export const statuses: Record<string, string> = {
	nene: '~*~ 30 e non sentirli ~*~',
	DJ_in_consolle: '♪ sto ascoltando: Fred again.. – Delilah',
	the_guest_list: 'ci sei o no?? (A)',
	'ClubTour_16.01': '16.01 segnatevelo!!!'
};

export const listening = '♪ Zero Assoluto – Svegliarsi la mattina';

/** Typed one after the other as soon as the nudge opens the chat. */
export const opening = [
	'Ciao splendore!!',
	'Ti ricordi che il 14 gennaio è il mio comple??!!',
	"Ecco allora ovviamente non potevo perdere l'occasione di festeggiare il passaggio ai miei 30 anni in grande stile, con il solo intento di obbligare le persone che amo a riunirsi nella stessa stanza ed esibire tutte le forze sociali a disposizione (e l’infinito amore nei miei confronti)!!",
	'Quindi ti aspetto SABATO 16 GENNAIO a Milano City x festeggiare all night long ;)',
	'Ci vediamo in Via Stendhal 35 dalle 21.30 till very very late, cena liquida senza limiti offerta da moi <3',
	'Per confermare clicca qui sotto RSVP e inserisci tutti i tuoi dati sensibili ed emotivi hihihi'
];

/** Sent once if the guest has not written anything for a minute. */
export const ghostingMessage =
	'Mi stai ghostando??? Ahh ma scusa ho mandato l’invito anche a te? Ma ki 6? Va beh dovresti cambiare nickname in malessere_007_smuack';

/** One reply per emoticon; the first match wins. */
export const replyRules: { match: RegExp; reply: string }[] = [
	{ match: /:-?\)|🙂|😊/u, reply: 'Se non hai capito le info apri paint XD' },
	{
		match: /:-?D|😄|😃|😁|😂/u,
		reply:
			'sappi che x regalo voglio solo ke tu esprima tutta la tua magika kreatività al my0 comple stupiscimi!11!'
	},
	{ match: /;-?\)|😉/u, reply: '#presanenexseo' },
	{ match: /<3|\(L\)|❤|😍/iu, reply: 'tv1kdb (solo se confermi che ci sei però)' }
];

/** For anything else the guest types. */
export const fallbackReply =
	'Vado che mia sorella rompe x il computer uffiiiii glielo devo lasciare ;(';

export const nudgeReply = 'hai visto le mie f0t1ne in file? Hihihihiiii';
