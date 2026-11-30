import Link from "next/link";
export default function AdminPage(){

    return(
        <main className="flex flex-1 w-full max-w-screen flex-col items-center justify-center py-32 px-16 bg-foreground dark:bg-foreground mx-0 block gap-4">
        <h1 className="text-body-text text-4xl text-white dark:text-background">Sacrament Meeting Planner - Admin</h1>
    
          <section  className="flex flex-col items-center space-evenly mt-16px">
               <Link className="mx-1 hover:text-primary bg-neutral text-xl p-2 rounded-md hover:bg-background" href="/meetings/new">New Meeting</Link>
          </section>
      </main>
    )
}