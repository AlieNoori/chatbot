export function LoadingAnswerMessage() {
  return (
    <div className={"flex justify-end"}>
      <div className="w-fit rounded-2xl px-4 py-3">
        <div className="flex items-center justify-center space-x-2">
          <div className="h-3 w-3 animate-bounce rounded-full bg-neutral-300 [animation-delay:-0.3s]"></div>
          <div className="h-3 w-3 animate-bounce rounded-full bg-neutral-300 [animation-delay:-0.15s]"></div>
          <div className="h-3 w-3 animate-bounce rounded-full bg-neutral-300"></div>
        </div>
      </div>
    </div>
  );
}
