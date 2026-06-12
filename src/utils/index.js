export const recruiterOnboardFormcontrols = [
  {
    label: "Name",
    name: "name",
    placeholder: "Enter your name",
    componentType: "input",
  },
  {
    label: "Company Name",
    name: "companyname",
    placeholder: "Enter your Company Name",
    componentType: "input",
  },
  {
    label: "Company Role",
    name: "companyrole",
    placeholder: "Enter your Role",
    componentType: "input",
  },
];

export const initialRecruiterFormData = {
  name: "",
  companyname: "",
  companyrole: "",
};

export const candidateFormControls = [
  {
    label: "Resume",
    name: "resume",
    componentType: "file",
  },
  {
    label: "Name",
    name: "name",
    placeholder: "Enter your name",
    componentType: "input",
  },
  {
    label: "Current Company",
    name: "currentcompany",
    placeholder: "Enter your Current Company",
    componentType: "input",
  },
  {
    label: "Current Job Location",
    name: "currentjoblocation",
    placeholder: "Enter your current job location",
    componentType: "input",
  },
  {
    label: "Prefered Job Location",
    name: "preferedjoblocation",
    placeholder: "Enter your Prefered Job Location",
    componentType: "input",
  },
  {
    label: "Current Salary",
    name: "currentsalary",
    placeholder: "Enter your Current Salary",
    componentType: "input",
  },
  {
    label: "Notice Period",
    name: "noticeperiod",
    placeholder: "Enter your Notice Period",
    componentType: "input",
  },
  {
    label: "Skills",
    name: "skills",
    placeholder: "Enter your Skills",
    componentType: "input",
  },
  {
    label: "Previous Companies",
    name: "previouscompanies",
    placeholder: "Enter your previous companies",
    componentType: "input",
  },
  {
    label: "Total Experience",
    name: "experience",
    placeholder: "Enter your total experience",
    componentType: "input",
  },
  {
    label: "College",
    name: "college",
    placeholder: "Enter your College",
    componentType: "input",
  },
  {
    label: "College Location",
    name: "collegelocation",
    placeholder: "Enter your College Location",
    componentType: "input",
  },
  {
    label: "Graduation Year",
    name: "graduationyear",
    placeholder: "Enter your graduation year",
    componentType: "input",
  },
  {
    label: "Linkedin Profile",
    name: "linkedinprofile",
    placeholder: "Enter your Linkedin Profile",
    componentType: "input",
  },
  {
    label: "GitHub Profile",
    name: "githubprofile",
    placeholder: "Enter your Github Profile",
    componentType: "input",
  },
];

export const initialCandidateFormData = {
  resume: "",
  name: "",
  currentcompany: "",
  currentjoblocation: "",
  preferedjoblocation: "",
  currentsalary: "",
  noticeperiod: "",
  skills: "",
  previouscompanies: "",
  experience: "",
  college: "",
  collegelocation: "",
  graduationyear: "",
  linkedinprofile: "",
  githubprofile: "",
};

export const postNewJobFormcontrols = {
  companyName: "",
  title: "",
  type: "",
  location: "",
  experience: "",
  description: "",
  skills: "",
};

export const postNewJobFormData = [
  {
    label: "Company Name",
    name: "companyName",
    placeholder: "Company Name",
    componentType: "input",
    disabled: true
  },
  {
    label: "Title",
    name: "title",
    placeholder: "Job Title",
    componentType: "input",
  },
  {
    label: "Type",
    name: "type",
    placeholder: "Job Type",
    componentType: "input",
  },
  {
    label: "Location",
    name: "location",
    placeholder: "Job Location",
    componentType: "input",
  },
  {
    label: "Experience",
    name: "experience",
    placeholder: "Experience",
    componentType: "input",
  },
  {
    label: "Description",
    name: "description",
    placeholder: "Job Description",
    componentType: "input",
  },
  {
    label: "Skills",
    name: "skills",
    placeholder: "Job Skills",
    componentType: "input",
  }
];
