import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  MessageSquareText,
  Play,
  Send,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const example = [
  {
    icon: MessageSquareText,
    label: "Enquiry captured",
    message: "Can I try a class before joining?",
    detail:
      "You’re coaching a session when a new enquiry comes through your website. The system logs the question and contact details in one place, ready for follow-up.",
  },
  {
    icon: Send,
    label: "Follow-up sent",
    message: "Yes! Here’s where you can pick a trial class.",
    detail:
      "A reply uses the trial information and booking link you’ve approved. A follow-up can go out if the person hasn’t booked. Questions that need your judgement go to your team.",
  },
  {
    icon: CalendarCheck,
    label: "Trial booked",
    message: "Your Saturday trial is confirmed.",
    detail:
      "The new client chooses a slot. Where your booking system supports it, the booking updates their record and stops the reminders. Your team can see who’s coming in.",
  },
];

export function EnquiryDemo() {
  const [step, setStep] = useState(0);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const { icon: Icon, label, message, detail } = example[step];
  function start(button: HTMLButtonElement, index: number) {
    trigger.current = button;
    setStep(index);
  }
  return (
    <Dialog.Root>
      <Dialog.Trigger
        className="group inline-flex min-h-12 items-center gap-3 text-[0.96rem] font-medium"
        onClick={(event) => start(event.currentTarget, 0)}
      >
        <span className="grid size-10 place-items-center rounded-full border border-line-strong bg-white/3 transition-colors group-hover:border-pine group-hover:text-pine">
          <Play size={15} className="ml-0.5" fill="currentColor" />
        </span>
        See how it works
      </Dialog.Trigger>
      <div className="sprint-art">
        <img
          src="/media/sprint.webp"
          srcSet="/media/sprint-small.webp 996w, /media/sprint.webp 2025w"
          sizes="(max-width: 800px) 115vw, (max-width: 1400px) 65vw, 920px"
          width={2025}
          height={1388}
          alt=""
          fetchPriority="high"
        />
        {example.map(({ icon: Status, label }, i) => (
          <Dialog.Trigger
            key={label}
            className={`signal signal-${i}`}
            onClick={(event) => start(event.currentTarget, i)}
            aria-label={`See example: ${label}`}
          >
            <Status size={17} />
            {label}
            <span aria-hidden="true" />
          </Dialog.Trigger>
        ))}
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
        <Dialog.Content
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
          className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[min(92%,32rem)] -translate-1/2 overflow-y-auto rounded-xl border border-line-strong bg-paper p-6 shadow-2xl sm:p-9"
        >
          <Dialog.Close
            className="absolute top-3 right-3 grid size-11 place-items-center rounded-full hover:bg-ink-3"
            aria-label="Close example"
          >
            <X size={20} />
          </Dialog.Close>
          <Dialog.Title className="eyebrow pr-6">Example enquiry</Dialog.Title>
          <Dialog.Description className="mt-5 text-3xl font-semibold tracking-tight">
            From question to trial
          </Dialog.Description>
          <div aria-live="polite" aria-atomic="true">
            <div className="mt-6 flex items-center gap-3 text-pine">
              <Icon size={21} />
              {step + 1} / {example.length} · {label}
            </div>
            <p className="my-5 rounded-xl rounded-bl-xs border border-line bg-ink-3 p-5 text-lg">
              “{message}”
            </p>
            <p className="min-h-32 text-base text-muted">{detail}</p>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="outline"
              disabled={step === 0}
              aria-label="Previous step"
              onClick={() => setStep(step - 1)}
            >
              <ArrowLeft />
            </Button>
            {step < example.length - 1 ? (
              <Button onClick={() => setStep(step + 1)}>
                Next step <ArrowRight />
              </Button>
            ) : (
              <Button asChild>
                <Link to="/contact" search={{ intent: "check" }}>
                  Get a free check <ArrowRight />
                </Link>
              </Button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
