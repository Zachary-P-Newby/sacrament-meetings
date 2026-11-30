import LoginForm from "@/app/components/LoginForm"

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login',
};


export default function LoginPage(){
    return (
        <main className="flex flex-1 w-full max-w-7xl flex-col items-center justify-center py-32 px-16 gap-4">
            <h1 className="text-body-text text-4xl">Login</h1>
            <div className="p-6 rounded bg-neutral dark:bg-foreground shadow-md">
                <LoginForm/>
            </div>

        </main>
    )
}