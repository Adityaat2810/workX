import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  const someting = true

  return (
    <div className={cn(
      "text-red-500 font-bold",
      someting===true && "text-green-500"
    )}>

      hey there !
      <div>

      </div>

      <Button>
        Hey
      </Button>
    </div>
  );
}
