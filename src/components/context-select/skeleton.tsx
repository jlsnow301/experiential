import { Skeleton } from "../ui/skeleton";
import { ContextWrapper } from "./text-labels";

type Props = {
  title: string;
};

export function SelectorSkeleton(props: Props) {
  const { title } = props;

  return (
    <ContextWrapper title={title}>
      <Skeleton className="h-9 w-[300px]" />
    </ContextWrapper>
  );
}
