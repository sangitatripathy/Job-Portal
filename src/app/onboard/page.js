import OnBoard from "@/components/on-board";
import { fetchProfileAction } from "@/actions";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

async function Onboard(){
  const user = await currentUser()
  const profileInfo = await fetchProfileAction(user?.id);
  if(profileInfo?._id){
    if(profileInfo?.role === 'recruiter' && !profileInfo.isPremiumUser) redirect('/membership')
    else redirect('/')
  } else return <OnBoard/>

}

export default Onboard;
