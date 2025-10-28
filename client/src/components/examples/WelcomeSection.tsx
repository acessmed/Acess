import WelcomeSection from "../WelcomeSection";

export default function WelcomeSectionExample() {
  return <WelcomeSection onStart={() => console.log("Start questionnaire clicked")} />;
}
