"use client";
import { signIn, signOut, useSession } from 'next-auth/react';

export default function Appbar() {
	const { data: session, status } = useSession();
	const user = session?.user;

	return (
		<header className="p-4 border-b">
			<div className="flex justify-between items-center max-w-6xl mx-auto">
				<div className="text-lg font-semibold">Muzi</div>

				<div>
					{status === 'loading' ? (
						<span className="text-sm">Loading...</span>
					) : user ? (
						<div className="flex items-center gap-3">
							{user.image && (
								<img src={user.image} alt={user.name ?? 'avatar'} className="w-8 h-8 rounded-full" />
							)}
							<span className="text-sm">{user.name ?? user.email}</span>
							<button
								onClick={() => signOut()}
								className="ml-2 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-sm"
							>
								Sign out
							</button>
						</div>
					) : (
						<button
							onClick={() => signIn()}
							className="px-3 py-1 rounded bg-blue-600 text-white text-sm hover:bg-blue-700"
						>
							Sign in
						</button>
					)}
				</div>
			</div>
		</header>
	);
}
