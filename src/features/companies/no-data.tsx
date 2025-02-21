import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

type Props = {
  symbol: string;
};

export function NoDataAvailable(props: Props) {
  const { symbol } = props;

  return (
    <div className="flex h-[500px] w-full items-center justify-center">
      <Alert className="w-1/3">
        <AlertTitle className="flex items-center gap-2">
          <InfoIcon className="h-4 w-4 text-muted-foreground" /> No data
          available
        </AlertTitle>
        <AlertDescription>
          Currently no data available for {symbol}. Please try again later.
        </AlertDescription>
      </Alert>
    </div>
  );
}
