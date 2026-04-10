import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Navigation from '../components/Navigation';
import FooterCTASection from '../components/FooterCTASection';
import ScheduleCallSection from '../components/ScheduleCallSection';

const projectImages = [
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79bc3a19f69.56808371_AbdulRashedPortfolio.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d53597fa6.98880360_FitBodyLandingPage.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d4db95294.03231914_FitBodyLandingPage2.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d464b3f93.02434261_FitBodyLandingPage1.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d36b912e8.91952942_EmilMSLMFT.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d30d6cff8.68437981_EmilHarker.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d2bb6e633.46867832_ElitSwingTrainer.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d2717e714.31331815_CrmConsultant.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d1ea48319.12090098_CrmConsultant2.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d1555f5e9.95755904_CreditRepairLandingPage.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d1a4460a2.70461453_CrmConsultant1.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d0ef03870.67147965_CleanYourHome.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d09d61ae0.95877539_ChildLearning.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d040b39d0.86501156_BusinessLandingPage.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79bc3a19f69.56808371_AbdulRashedPortfolio.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79cf52d2ab3.64270002_BodySculptingBusiness.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79cddec2382.00543616_Alabamacomfortcontrol.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79db5e95ba0.23075662_ProfessionalDogTraining2.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79db15b3ac0.55551915_ProfessionalDogTraining1.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79dad7018f2.44225885_PrePlanningArragemnets.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79da44719c1.27977503_PostureCorrectionalProgram.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d9d92a3f6.94993884_PeakPatchRoofingLandingPage.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d97e6efd2.77688063_knifeshopify.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d9329bc21.66550584_Kanosports.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d8e048ee5.36494428_IntimacyTherapy.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d89415348.53849445_IncreaseYourIncome.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79d5dbc5ea0.44426639_HaydnServices.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79cddec2382.00543616_Alabamacomfortcontrol.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79de0658dc0.58146787_SlingshotRental.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79de432dae0.29972082_SolarisSolarSolution.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79dd95d1775.12347950_QuantumLeap.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79dd4526773.05587529_ProfessionalDogTraining.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79dd06197a4.09740893_ProfessionalDogTraining4.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d79dcc86fe94.06302763_ProfessionalDogTraining3.png"
];

const WorkImage = ({ url }: { url: string }) => {
  return (
    <div className="relative w-full aspect-square overflow-hidden rounded-[24px] border border-[#EEEEEE] bg-[#f9f9f9] group shadow-sm hover:shadow-xl transition-all duration-500">
      <img
        src={url}
        alt="Work project"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navigation />

      {/* Hero Section */}
      <section className="w-full flex flex-col items-center pt-36 pb-16 px-6">
        <div className="w-full max-w-[1080px] px-0 md:px-11 flex flex-col gap-8 items-center">
          {/* Back button */}
          <a
            href="/"
            className="self-start flex items-center gap-2 text-black/40 hover:text-black/70 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back home
          </a>

          {/* Heading */}
          <div className="w-full self-center text-center flex flex-col gap-6">
            <h1
              className="font-medium leading-[0.95] tracking-[-0.03em] whitespace-nowrap"
              style={{ fontSize: 'clamp(32px, 6vw, 72px)', color: 'rgb(0,0,0)' }}
            >
              My most recent work
            </h1>

            <p
              className="text-center font-medium tracking-[-0.02em] leading-[140%] text-black/50"
              style={{ fontSize: 'clamp(15px, 2.5vw, 18px)' }}
            >
              No fluff, just hard-hitting design projects.
            </p>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="w-full border-t border-[#DEDEDE]" />

      {/* Projects Grid */}
      <section className="w-full max-w-[1120px] mx-auto px-6 md:px-11 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projectImages.map((url, i) => (
            <WorkImage key={`${url}-${i}`} url={url} />
          ))}
        </div>
      </section>

      {/* Section Divider */}
      <div className="w-full border-t border-[#DEDEDE]" />

      <ScheduleCallSection />

      <FooterCTASection />
    </div>
  );
};

export default Portfolio;
