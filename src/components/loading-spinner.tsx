import { Loader2Icon } from "lucide-react";

export function LoadingSpinner() {
  return (
    <Loader2Icon
      className="animate-spin text-muted-foreground opacity-30 duration-2000"
      size={40}
    />
  );
}
