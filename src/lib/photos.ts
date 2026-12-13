// Every image dropped into assets/foto shows up in "I miei file"; the file name is the caption.
const files = import.meta.glob('./assets/foto/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG}', {
	eager: true,
	query: '?url',
	import: 'default'
}) as Record<string, string>;

// Captions a file name cannot hold.
const captions: Record<string, string> = {
	'lughe.jpg': 'lughè<3.jpg',
	'vegaexseo.jpg': 'vegaexseo<3.jpg'
};

export const photos = Object.entries(files)
	.map(([path, url]) => {
		const file = path.split('/').at(-1)!;
		return { name: captions[file] ?? file, url };
	})
	.sort((a, b) => a.name.localeCompare(b.name, 'it', { numeric: true }));
