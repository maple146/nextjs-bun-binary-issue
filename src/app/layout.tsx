export const metadata = {
	title: 'Bun Next.js Compile Test',
	description: 'Testing bun build --compile with Next.js',
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
