"use client"
import { useActionState } from 'react';
import { authenticate } from '@/app/lib/actions';

const labelClass = "font-bold text-xl mx-auto";
const formRowClass = "flex flex-row gap-4 w-full justify-between";
const inputClass="border border-solid border-primary border-2 py-1 px-2 rounded-md bg-white shadow-slate-300 shadow-sm";

export default function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );

  return (
    <form action={formAction} className='bg-background dark:bg-foreground rounded-md flex flex-col flex-1 gap-4 p-4 w-full text-center'>
      <div className={formRowClass}>
        <label htmlFor="email" className={labelClass}>Email:</label>
        <input id="email" type="email" name="email" required className={inputClass}/>
      </div>
      <div className={formRowClass}>
        <label htmlFor="password" className={labelClass}>Password:</label>
        <input id="password" type="password" name="password" minLength={6} required className={inputClass}/>
      </div>
      <div className="flex justify-center">
        <button aria-disabled={isPending} type="submit" className='bg-primary hover:bg-accent text-background p-2 rounded-md shadow-md shadow-slate-500'>
          {isPending ? 'Signing in...' : 'Sign In'}
        </button>
        
      </div>
      {errorMessage && <p role="alert">{errorMessage}</p>}
    </form>
  );
}