// Every image dropped into assets/foto shows up in "I miei file"; the file name is the caption.
const files = import.meta.glob('./assets/foto/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG}', {
	eager: true,
	query: '?url',
	import: 'default'
}) as Record<string, string>;

export const photos = Object.entries(files)
	.map(([path, url]) => ({ name: path.split('/').at(-1)!, url }))
	.sort((a, b) => a.name.localeCompare(b.name, 'it', { numeric: true }));
