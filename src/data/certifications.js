const CERTMETRICS = "https://cp.certmetrics.com/amazon/en/public/verify/credential"

// Credentials from the resume without a Credly badge
const resumeOnly = [
    { id:"fde-adv", description:"AWS Partner: Forward Deployed Engineer (FDE) – Advanced", issued:"Nov 2026" },
    { id:"fde-val", description:"AWS Partner: Forward Deployed Engineer (FDE) – Validated", issued:"Nov 2026" },
    { id:"cca-pro", description:"Claude Certified Architect: Professional", issued:"Aug 2026" },
    { id:"cca-found", description:"Claude Certified Architect: Foundations", issued:"Jun 2026" },
    { id:"ccd-found", description:"Claude Certified Developer: Foundations", issued:"Aug 2026" },
    { id:"cca-assoc", description:"Claude Certified Associate: Foundations", issued:"Aug 2026" },
]

// Active badges from https://www.credly.com/users/andre-vinicius-dos-santos
const credly = [
    { id:"42661a9a-850a-49f5-8c8c-678781068ef5", description:"AWS Certified DevOps Engineer – Professional", imgPath:"https://images.credly.com/images/bd31ef42-d460-493e-8503-39592aaf0458/image.png", validationURL:"https://www.credly.com/badges/42661a9a-850a-49f5-8c8c-678781068ef5" },
    { id:"907e93a5-1002-4e17-91ef-72219c911f92", description:"AWS Certified Generative AI Developer - Professional", imgPath:"https://images.credly.com/images/52c6e5ac-9516-4944-a4df-e31b23c9bbf2/blob", validationURL:"https://www.credly.com/badges/907e93a5-1002-4e17-91ef-72219c911f92" },
    { id:"c0504008-5d80-46df-830f-c25a544dac17", description:"AWS Certified Solutions Architect – Professional", imgPath:"https://images.credly.com/images/2d84e428-9078-49b6-a804-13c15383d0de/image.png", validationURL:"https://www.credly.com/badges/c0504008-5d80-46df-830f-c25a544dac17" },
    { id:"656b797f-c540-4047-93e5-0d917d3d3703", description:"AWS Certified Advanced Networking – Specialty", imgPath:"https://images.credly.com/images/4d08274f-64c1-495e-986b-3143f51b1371/image.png", validationURL:"https://www.credly.com/badges/656b797f-c540-4047-93e5-0d917d3d3703" },
    { id:"2b696ba3-1c5e-45bd-8910-71fe6a6ca85f", description:"AWS Certified Machine Learning – Specialty", imgPath:"https://images.credly.com/images/778bde6c-ad1c-4312-ac33-2fa40d50a147/image.png", validationURL:"https://www.credly.com/badges/2b696ba3-1c5e-45bd-8910-71fe6a6ca85f" },
    { id:"10588dbd-f07e-42ad-91cf-87fe786b4714", description:"AWS Certified Security – Specialty", imgPath:"https://images.credly.com/images/53acdae5-d69f-4dda-b650-d02ed7a50dd7/image.png", validationURL:"https://www.credly.com/badges/10588dbd-f07e-42ad-91cf-87fe786b4714" },
    { id:"18374c07-adb9-43df-9957-2d8acc3af3f9", description:"AWS Certified CloudOps Engineer – Associate", imgPath:"https://images.credly.com/images/88a6405e-0f26-442a-95ed-f9b9db4c857e/blob", validationURL:"https://www.credly.com/badges/18374c07-adb9-43df-9957-2d8acc3af3f9" },
    { id:"bf55747f-98ff-4d1b-8f40-d594e01e6dc6", description:"AWS Certified Data Engineer – Associate", imgPath:"https://images.credly.com/images/e5c85d7f-4e50-431e-b5af-fa9d9b0596e7/image.png", validationURL:"https://www.credly.com/badges/bf55747f-98ff-4d1b-8f40-d594e01e6dc6" },
    { id:"21d35690-704b-4009-a4a4-8c0caec152fc", description:"AWS Certified Developer – Associate", imgPath:"https://images.credly.com/images/b9feab85-1a43-4f6c-99a5-631b88d5461b/image.png", validationURL:"https://www.credly.com/badges/21d35690-704b-4009-a4a4-8c0caec152fc" },
    { id:"e1efd964-11a2-40aa-ab30-fa63c6a03504", description:"AWS Certified Machine Learning Engineer – Associate", imgPath:"https://images.credly.com/images/1a634b4e-3d6b-4a74-b118-c0dcb429e8d2/image.png", validationURL:"https://www.credly.com/badges/e1efd964-11a2-40aa-ab30-fa63c6a03504" },
    { id:"02a64182-a32a-452b-b3aa-33a372185356", description:"AWS Certified Solutions Architect – Associate", imgPath:"https://images.credly.com/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png", validationURL:"https://www.credly.com/badges/02a64182-a32a-452b-b3aa-33a372185356" },
    { id:"04722a50-518d-4eae-84a0-b146f24ddb7b", description:"AWS Certified SysOps Administrator – Associate", imgPath:"https://images.credly.com/images/f0d3fbb9-bfa7-4017-9989-7bde8eaf42b1/image.png", validationURL:"https://www.credly.com/badges/04722a50-518d-4eae-84a0-b146f24ddb7b" },
    { id:"565a1ccd-fe65-4c1d-b97c-ce1b703f82c5", description:"AWS Certified AI Practitioner", imgPath:"https://images.credly.com/images/4d4693bb-530e-4bca-9327-de07f3aa2348/image.png", validationURL:"https://www.credly.com/badges/565a1ccd-fe65-4c1d-b97c-ce1b703f82c5" },
    { id:"cd2092c4-9a2c-4725-8c22-59f044489b1f", description:"AWS Certified Cloud Practitioner", imgPath:"https://images.credly.com/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png", validationURL:"https://www.credly.com/badges/cd2092c4-9a2c-4725-8c22-59f044489b1f" },
    { id:"c9569226-e8b6-4b45-b33a-e5f23cf4de44", description:"AWS Agentic AI Demonstrated", imgPath:"https://images.credly.com/images/6f40bf38-1725-40d8-99a2-f6bb1bafec0e/blob", validationURL:"https://www.credly.com/badges/c9569226-e8b6-4b45-b33a-e5f23cf4de44" },
    { id:"fc4b11db-dfaa-4d2a-89d9-5236f00072ec", description:"AWS Data Streaming Demonstrated", imgPath:"https://images.credly.com/images/6c76e6fe-d95c-46b1-a824-1effb29d2ae9/blob", validationURL:"https://www.credly.com/badges/fc4b11db-dfaa-4d2a-89d9-5236f00072ec" },
    { id:"c2bb9131-9ae4-420c-894e-6d91a6026b45", description:"AWS Knowledge: Serverless - Training Badge", imgPath:"https://images.credly.com/images/0c20a5b7-b4e9-4c2f-8b68-342e00a85e05/blob", validationURL:"https://www.credly.com/badges/c2bb9131-9ae4-420c-894e-6d91a6026b45" },
    { id:"6b21ae02-92e4-4151-9ee6-0e2d915d06c4", description:"AWS Securing Agent Identities Demonstrated", imgPath:"https://images.credly.com/images/d5137ca1-d9a1-4afb-b0da-82711fcb16e9/blob", validationURL:"https://www.credly.com/badges/6b21ae02-92e4-4151-9ee6-0e2d915d06c4" },
    { id:"e41fdad5-822e-40bd-82ac-98b438c1b26a", description:"Well-Architected Proficient", imgPath:"https://images.credly.com/images/b870667f-00a3-48d7-b988-9c02b441b883/image.png", validationURL:"https://www.credly.com/badges/e41fdad5-822e-40bd-82ac-98b438c1b26a" },
]

export default [...resumeOnly, ...credly]
