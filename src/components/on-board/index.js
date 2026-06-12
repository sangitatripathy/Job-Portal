"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import CommonForm from "../common-form";
import {
  recruiterOnboardFormcontrols,
  initialRecruiterFormData,
  candidateFormControls,
  initialCandidateFormData,
} from "@/utils";
import { useUser } from "@clerk/nextjs";
import { createProfile } from "@/actions";

function OnBoard() {
  const [currentTab, setCurrentTab] = useState("candidate");
  const [recruiterFormData, setRecruiterFormData] = useState(
    initialRecruiterFormData,
  );
  const [candidateFormData, setCandidateFormData] = useState(
    initialCandidateFormData,
  );

  const currentAuthUser = useUser();
  const {user} = currentAuthUser;

  const handleChange = (value) => {
    setCurrentTab(value);
  };

  const handleRecruiterFormValid = () => {
    return (
      recruiterFormData.companyname.trim() !== "" &&
      recruiterFormData.companyrole.trim() !== "" &&
      recruiterFormData.companyname.trim() !== ""
    );
  };

  async function createProfileAction () {
    const data = {
      recruiterInfo: recruiterFormData,
      role: 'recruiter',
      isPremiumUser: false,
      userId: user?.id,
      email: user?.primaryEmailAddress?.emailAddress
    }

    await createProfile(data,'/onboard')
  }

  return (
    <Tabs value={currentTab} onValueChange={handleChange} className="bg-white">
      <div className="w-full">
        <div className="flex items-baseline justify-between border-b pb-6 pt-24">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Welcome to onboarding
          </h1>
          <TabsList>
            <TabsTrigger value="candidate">Candidate</TabsTrigger>
            <TabsTrigger value="recruiter">Recruiter</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="recruiter">
          <CommonForm
            action={createProfileAction}
            formControls={recruiterOnboardFormcontrols}
            formData={recruiterFormData}
            setFormData={setRecruiterFormData}
            buttonText={"Onboard as Recruiter"}
            isBtnDisabled={!handleRecruiterFormValid()}
          />
        </TabsContent>
        <TabsContent value="candidate">
          <CommonForm
            action={createProfileAction}
            formControls={candidateFormControls}
            formData={candidateFormData}
            setFormData={setCandidateFormData}
            buttonText={"Onboard as candidate"}
          />
        </TabsContent>
      </div>
    </Tabs>
  );
}

export default OnBoard;
