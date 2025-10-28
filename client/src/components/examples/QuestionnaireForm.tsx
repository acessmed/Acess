import QuestionnaireForm from "../QuestionnaireForm";

export default function QuestionnaireFormExample() {
  return (
    <QuestionnaireForm
      onSubmit={(data) => console.log("Form submitted:", data)}
    />
  );
}
