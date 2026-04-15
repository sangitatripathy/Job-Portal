import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

async function Home() {
  const user = await currentUser();
  const profileInfo = null
  if(user && !profileInfo) redirect("/onboard");
  return (
    <section>
      main page
    </section>
  );
}

export default Home;
