"use client";

import { Button } from "../ui/button";
import { useState, useEffect } from "react";
import CommonForm from "../common-form";
import { postNewJobFormcontrols, postNewJobFormData } from "@/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { postNewJobAction } from "@/actions";

function PostnewJob({ profileInfo }) {
  const [showJobDialog, setShowJobDialog] = useState(false);
  const [jobFormData, setJobFormData] = useState(postNewJobFormcontrols);

  useEffect(() => {
    if (profileInfo?.recruiterInfo?.companyname) {
      setJobFormData((prev) => ({
        ...prev,
        companyName: profileInfo.recruiterInfo.companyname,
      }));
    }
  }, [profileInfo]);

  function handlePostNewBtnValid() {
    return Object.keys(jobFormData).every(
      (control) => jobFormData[control].trim() !== ""
    );
  }

  async function createNewJob(){
    await postNewJobAction({
      ...jobFormData,
      recruiterId: profileInfo?.userId,
      applicants: []
    },'/jobs')
    setShowJobDialog(false)
  }

  return (
    <div>
      <Button
        onClick={() => setShowJobDialog(true)}
        className="disabled:opacity-60 flex h-11 items-center justify-center px-5 "
      >
        Post a Job
      </Button>
      <Dialog open={showJobDialog} onOpenChange={() => setShowJobDialog(false)}>
        <DialogContent className="sm:max-w-3xl h-150 overflow-auto">
          <DialogHeader>
            <DialogTitle>Post New Job</DialogTitle>
            <div className="grid gap-4 py-4">
              <CommonForm
                buttonText={"Add"}
                formData={jobFormData}
                setFormData={setJobFormData}
                formControls={postNewJobFormData}
                isBtnDisabled={!handlePostNewBtnValid()}
                action={createNewJob}
              />
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default PostnewJob;
