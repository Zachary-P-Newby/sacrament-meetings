
import { signOut } from '@/auth';

export async function SignOutButton() {
  return (
    <form className="p-0 mx-auto my-0 inline text-xl"
      action={async () => {
        'use server';
        await signOut({ redirectTo: '/' });
      }}
    >
      <button type="submit" className='rounded-sm p-1 font-barlow font-bold shadow-md text-neutral text-primary bg-neutral dark:text-foreground dark:bg-primary'>Sign Out</button>
    </form>
  );
}