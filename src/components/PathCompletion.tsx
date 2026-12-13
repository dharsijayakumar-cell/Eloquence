import { Link, useNavigate } from "@tanstack/react-router";
import { Award, ArrowRight } from "lucide-react";
import { Button, btn } from "./ui-kit";
import { PATHS, type PathId } from "@/lib/paths";
import { isPathComplete, nextProficiency } from "@/lib/path-certificates";
import { actions, useAppState } from "@/lib/store";

export function PathCompletion({ pathId }: { pathId: PathId }) {
  const { paths } = useAppState();
  const navigate = useNavigate();
  const path = PATHS.find((item) => item.id === pathId);
  if (!path || !isPathComplete(paths[pathId])) return null;
  const next = nextProficiency(pathId);
  const nextLabel = PATHS.find((item) => item.id === next)?.label;
  return (
    <div
      className="rise-in border-y border-gold/50 py-7 text-center"
      aria-label={`${path.label} path complete`}
    >
      <Award className="mx-auto h-9 w-9 text-gold" />
      <h2 className="mt-3 text-3xl font-medium">CONGRATULATIONS!</h2>
      <p className="mt-3">
        You've successfully completed all 15 levels of the {path.label} English Learning Path!
      </p>
      <p className="mt-2 text-muted-foreground">
        You've completed your {path.label} journey. What's next?
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/certificates" search={{ path: pathId }} className={btn("primary")}>
          <Award className="h-4 w-4" />
          Get your {path.label} Certificate
        </Link>
        {next && nextLabel ? (
          <Button
            variant="outline"
            onClick={() => {
              const destination = actions.continuePath(pathId);
              if (destination)
                void navigate({
                  to: "/paths/$pathId/$levelId",
                  params: { pathId: destination, levelId: "1" },
                });
            }}
          >
            Continue to {nextLabel}
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Link to="/dashboard" className={btn("outline")}>
            Review achievements
          </Link>
        )}
      </div>
    </div>
  );
}
