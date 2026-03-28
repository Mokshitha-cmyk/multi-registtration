import { useState } from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import Success from "./Success";
import History from "./History";
import ProgressBar from "../components/Progressbar";

function EventWizard() {
  const [step, setStep] = useState(1);

  const [data, setData] = useState({
    event: "",
    date: "",
    time: "",
    location: "",
    cost: ""
  });

  const next = () => setStep(step + 1);
  const back = () => setStep(step - 1);

  return (
    <>
      {step <= 4 && <ProgressBar step={step} />}

      {step === 1 && <Step1 data={data} setData={setData} next={next} />}
      {step === 2 && <Step2 data={data} setData={setData} next={next} back={back} />}
      {step === 3 && <Step3 data={data} setData={setData} next={next} back={back} />}
      {step === 4 && <Step4 data={data} next={next} back={back} />}

      {step === 5 && <Success data={data} goToHistory={() => setStep(6)} />}
      {step === 6 && <History />}
    </>
  );
}

export default EventWizard;