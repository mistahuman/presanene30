const emoticons: Record<string, string> = {
	':)': '🙂',
	':D': '😄',
	';)': '😉',
	':P': '😛',
	':(': '🙁',
	'<3': '❤️',
	'(L)': '❤️',
	'(A)': '😇',
	'(Y)': '👍'
};

const pattern = /:\)|:D|;\)|:P|:\(|<3|\(L\)|\(A\)|\(Y\)/gi;

export const emoticonButtons = [':)', ':D', ';)', ':P', '(L)'];

export function emoticon(code: string) {
	return emoticons[code.toUpperCase()] ?? code;
}

export function withEmoticons(text: string) {
	return text.replace(pattern, emoticon);
}
