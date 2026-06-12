"use client"

import CommonCard from "../common-card";
import JobIcon from "../job-icon";



function RecruiterJobCard({ jobItem }) {
  return ( 
    <div>
      <CommonCard
      icon={<JobIcon/>}
      title={jobItem?.title}/>
      footerContent={
        <Button> 10 Applicants</Button>
      }

    </div>
   );
}

export default RecruiterJobCard;