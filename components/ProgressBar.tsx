export function ProgressBar({ step, totalSteps }: { step: number; totalSteps: number }) {
  return (
    <div className="mb-6" aria-label={`Step ${step} of ${totalSteps}`}>
      <div className="flex gap-2">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i < step ? "bg-brand" : "bg-gray-200"
            }`}
          />
        ))}
      </div>
      <p className="mt-2 text-xs text-gray-500">
        Step {step} of {totalSteps}
      </p>
    </div>
  );
}
